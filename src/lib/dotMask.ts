/**
 * Content-avoidance mask for the decorative dot field.
 *
 * The page is scanned for visible content boxes (text, media, controls, painted
 * surfaces, borders) and rasterised into a small off-screen alpha mask:
 * 0 = inside content or its clear buffer, 1 = open background. A short blur
 * creates a soft fade between the two. The dot field composites against this
 * mask every frame and samples it for pointer eligibility.
 */

const MASK_SCALE = 3

// Three box-blur passes spread about 9px past the expanded blocker box, so a
// 20px fade expands by 10px and still leaves the full clear buffer before the
// soft edge begins (desktop ~29px clear / ~18px fade, compact ~25px clear).
const DESKTOP_BUFFER = 28
const DESKTOP_FADE = 20
const COMPACT_BUFFER = 24
const COMPACT_FADE = 20

const IGNORE_SUBTREE =
  '.site-dots, .site-cursor, .intro, .sr-only, .marquee-track, script, style, noscript, template, link, meta'

const ATOM_TAGS = new Set([
  'IMG',
  'SVG',
  'VIDEO',
  'CANVAS',
  'IFRAME',
  'OBJECT',
  'EMBED',
  'HR',
  'BUTTON',
  'INPUT',
  'SELECT',
  'TEXTAREA',
  'SUMMARY',
])

const ATOM_ROLES = new Set([
  'img',
  'button',
  'checkbox',
  'radio',
  'switch',
  'tab',
  'slider',
  'spinbutton',
  'textbox',
  'combobox',
  'dialog',
  'alertdialog',
])

const BORDER_SIDES = ['Top', 'Right', 'Bottom', 'Left'] as const

type StoredBox = {
  left: number
  top: number
  right: number
  bottom: number
  fixed: boolean
  /** Outermost fixed/sticky subtree this box belongs to, for cheap refreshes. */
  owner: Element | null
}

type CheckVisibility = (options?: {
  checkOpacity?: boolean
  checkVisibilityCSS?: boolean
  contentVisibilityAuto?: boolean
}) => boolean

export type DotMask = {
  /** Resize the mask surface for a CSS-pixel viewport. */
  configure: (width: number, height: number, compact: boolean) => void
  /** Re-scan page content and redraw the mask. */
  refreshLayout: () => void
  /** Re-scan one fixed overlay subtree (e.g. a pointer-following preview). */
  refreshElement: (root: Element) => void
  /** Redraw the mask from cached content boxes (e.g. while scrolling). */
  render: () => void
  /** Allowed alpha (0..1) at a CSS-pixel viewport coordinate. */
  sample: (x: number, y: number) => number
  /** Clip the main dot canvas to the allowed mask. */
  composite: (ctx: CanvasRenderingContext2D) => void
  /** Fraction of the viewport that is fully open background. */
  readonly freeRatio: number
  readonly ready: boolean
}

function colorAlpha(value: string): number {
  if (!value) return 0
  const input = value.trim().toLowerCase()
  if (!input || input === 'transparent') return 0

  const slash = input.match(/\/\s*([0-9.]+)(%?)\s*\)$/)
  if (slash) {
    const number = Number.parseFloat(slash[1])
    if (!Number.isFinite(number)) return 1
    return slash[2] === '%' ? number / 100 : number
  }

  const match = input.match(/^rgba?\(([^)]+)\)$/)
  if (match) {
    const parts = match[1].split(/[\s,/]+/).filter(Boolean)
    if (parts.length >= 4) {
      const number = Number.parseFloat(parts[3])
      if (!Number.isFinite(number)) return 1
      return parts[3].endsWith('%') ? number / 100 : number
    }
    return 1
  }

  return 1
}

function isRevealPreview(el: Element) {
  return Boolean(el.closest('[data-reveal]'))
}

function isVisible(el: Element, styles: CSSStyleDeclaration): boolean {
  if (
    styles.display === 'none' ||
    styles.visibility === 'hidden' ||
    styles.visibility === 'collapse'
  ) {
    return false
  }

  const anyEl = el as Element & { checkVisibility?: CheckVisibility }
  if (typeof anyEl.checkVisibility === 'function') {
    if (
      anyEl.checkVisibility({
        checkOpacity: true,
        checkVisibilityCSS: true,
        contentVisibilityAuto: true,
      })
    ) {
      return true
    }
    // Reveal elements start at opacity 0 and animate in. Reserve their area
    // early so dots never sit behind the text while it fades in.
    return (
      isRevealPreview(el) &&
      anyEl.checkVisibility({
        checkOpacity: false,
        checkVisibilityCSS: true,
        contentVisibilityAuto: true,
      })
    )
  }

  let node: Element | null = el
  while (node && node !== document.documentElement) {
    const nodeStyles = getComputedStyle(node)
    if (nodeStyles.display === 'none') return false
    if (nodeStyles.visibility === 'hidden' || nodeStyles.visibility === 'collapse') return false
    const opacity = Number.parseFloat(nodeStyles.opacity)
    if (opacity <= 0.001 && !isRevealPreview(node)) return false
    node = node.parentElement
  }
  return true
}

function collectContentBoxes(
  scrollX: number,
  scrollY: number,
  refreshRoot?: Element,
): StoredBox[] {
  const boxes: StoredBox[] = []
  const range = document.createRange()

  // Elements that reveal on scroll start translated down 16px and animate to
  // their final position; the document does not resize, so reserve the union
  // of the current and final boxes for the whole transition.
  const revealLifts = new Map<Element, number>()
  if (!refreshRoot) {
    const revealElements = document.querySelectorAll('[data-reveal]')
    for (let i = 0; i < revealElements.length; i += 1) {
      const el = revealElements[i]
      const transform = getComputedStyle(el).transform
      if (!transform || transform === 'none') continue
      const match = transform.match(/^matrix\(([^)]+)\)$/)
      if (!match) continue
      const parts = match[1].split(',').map(Number)
      const translateY = Number.isFinite(parts[5]) ? parts[5] : 0
      if (translateY > 0) revealLifts.set(el, translateY)
    }
  }

  const addViewportRect = (
    left: number,
    top: number,
    right: number,
    bottom: number,
    fixed: boolean,
    owner: Element | null,
    lift = 0,
  ) => {
    const shiftedTop = top - lift
    if (right - left <= 0.25 || bottom - shiftedTop <= 0.25) return
    if (fixed) {
      boxes.push({ left, top: shiftedTop, right, bottom, fixed: true, owner })
    } else {
      boxes.push({
        left: left + scrollX,
        top: shiftedTop + scrollY,
        right: right + scrollX,
        bottom: bottom + scrollY,
        fixed: false,
        owner,
      })
    }
  }

  const addRect = (
    rect: DOMRect,
    fixed: boolean,
    owner: Element | null,
    lift = 0,
  ) => {
    addViewportRect(
      rect.left,
      rect.top,
      rect.right,
      rect.bottom,
      fixed,
      owner,
      lift,
    )
  }

  const addTextNode = (
    node: Text,
    fixed: boolean,
    owner: Element | null,
    lift: number,
  ) => {
    if (!node.nodeValue || !node.nodeValue.trim()) return
    range.selectNodeContents(node)
    const rects = range.getClientRects()
    for (let i = 0; i < rects.length; i += 1) {
      const rect = rects[i]
      addViewportRect(
        rect.left,
        rect.top,
        rect.right,
        rect.bottom,
        fixed,
        owner,
        lift,
      )
    }
  }

  const walk = (
    el: Element,
    fixedAncestor: boolean,
    revealEl: Element | null,
    fixedOwner: Element | null,
  ) => {
    if (el.matches(IGNORE_SUBTREE)) return

    const styles = getComputedStyle(el)
    if (styles.display === 'none') return
    if (!isVisible(el, styles)) return

    const positionedFixed =
      styles.position === 'fixed' || styles.position === 'sticky'
    const fixed = fixedAncestor || positionedFixed
    const owner = fixedOwner ?? (positionedFixed ? el : null)
    const tag = el.tagName
    const role = (el.getAttribute('role') ?? '').toLowerCase()
    const rect = el.getBoundingClientRect()
    const hasSize = rect.width > 0.25 && rect.height > 0.25
    const activeReveal = el.hasAttribute('data-reveal') ? el : revealEl
    const lift = activeReveal ? (revealLifts.get(activeReveal) ?? 0) : 0

    // Media, icons, controls and explicit content roles are avoided as whole
    // boxes; their children do not need separate handling.
    if (hasSize && (ATOM_TAGS.has(tag) || ATOM_ROLES.has(role))) {
      addRect(rect, fixed, owner, lift)
      return
    }

    if (hasSize) {
      const background = styles.backgroundColor
      const hasBackground = colorAlpha(background) > 0.01
      const hasBackgroundImage =
        Boolean(styles.backgroundImage) && styles.backgroundImage !== 'none'
      const hasShadow = Boolean(styles.boxShadow) && styles.boxShadow !== 'none'

      if (hasBackground || hasBackgroundImage || hasShadow) {
        addRect(rect, fixed, owner, lift)
      } else {
        for (const side of BORDER_SIDES) {
          const width = Number.parseFloat(
            styles[`border${side}Width` as keyof CSSStyleDeclaration] as string,
          )
          const borderStyle = styles[
            `border${side}Style` as keyof CSSStyleDeclaration
          ] as string
          const color = styles[
            `border${side}Color` as keyof CSSStyleDeclaration
          ] as string
          if (!(width > 0) || borderStyle === 'none' || borderStyle === 'hidden') continue
          if (colorAlpha(color) <= 0.01) continue

          if (side === 'Top') {
            addViewportRect(
              rect.left,
              rect.top,
              rect.right,
              rect.top + width,
              fixed,
              owner,
              lift,
            )
          } else if (side === 'Right') {
            addViewportRect(
              rect.right - width,
              rect.top,
              rect.right,
              rect.bottom,
              fixed,
              owner,
              lift,
            )
          } else if (side === 'Bottom') {
            addViewportRect(
              rect.left,
              rect.bottom - width,
              rect.right,
              rect.bottom,
              fixed,
              owner,
              lift,
            )
          } else {
            addViewportRect(
              rect.left,
              rect.top,
              rect.left + width,
              rect.bottom,
              fixed,
              owner,
              lift,
            )
          }
        }
      }
    }

    for (let node = el.firstChild; node; node = node.nextSibling) {
      if (node.nodeType === Node.TEXT_NODE) {
        addTextNode(node as Text, fixed, owner, lift)
      }
    }

    for (let child = el.firstElementChild; child; child = child.nextElementSibling) {
      walk(child, fixed, activeReveal, owner)
    }
  }

  if (refreshRoot) {
    walk(refreshRoot, true, null, refreshRoot)
  } else if (document.body) {
    for (let child = document.body.firstElementChild; child; child = child.nextElementSibling) {
      walk(child, false, null, null)
    }
  }

  return boxes
}

function clamp(value: number, min: number, max: number) {
  return value < min ? min : value > max ? max : value
}

function boxBlurHorizontal(src: Float32Array, dst: Float32Array, width: number, height: number) {
  const lastX = width - 1
  for (let y = 0; y < height; y += 1) {
    const row = y * width
    const first = src[row]
    const second = src[row + Math.min(1, lastX)]
    let sum = first * 2 + second
    for (let x = 0; x < width; x += 1) {
      dst[row + x] = sum / 3
      const outX = x === 0 ? 0 : x - 1
      const inX = x + 2 > lastX ? lastX : x + 2
      sum += src[row + inX] - src[row + outX]
    }
  }
}

function boxBlurVertical(src: Float32Array, dst: Float32Array, width: number, height: number) {
  const lastY = height - 1
  for (let x = 0; x < width; x += 1) {
    const first = src[x]
    const second = src[Math.min(1, lastY) * width + x]
    let sum = first * 2 + second
    for (let y = 0; y < height; y += 1) {
      dst[y * width + x] = sum / 3
      const outY = y === 0 ? 0 : y - 1
      const inY = y + 2 > lastY ? lastY : y + 2
      sum += src[inY * width + x] - src[outY * width + x]
    }
  }
}

export function createDotMask(): DotMask {
  let cssWidth = 0
  let cssHeight = 0
  let compactMode = false
  let maskWidth = 0
  let maskHeight = 0
  let maskReady = false
  let freeRatio = 1

  let maskCanvas: HTMLCanvasElement | null = null
  let maskContext: CanvasRenderingContext2D | null = null
  let imageData: ImageData | null = null
  let maskAlpha = new Uint8ClampedArray(0)
  let diff = new Int32Array(0)
  let blurA = new Float32Array(0)
  let blurB = new Float32Array(0)
  let boxes: StoredBox[] = []

  const configure = (width: number, height: number, compact: boolean) => {
    if (!(width > 0) || !(height > 0)) return
    const nextMaskWidth = Math.ceil(width / MASK_SCALE)
    const nextMaskHeight = Math.ceil(height / MASK_SCALE)

    cssWidth = width
    cssHeight = height
    compactMode = compact

    if (!maskCanvas) {
      maskCanvas = document.createElement('canvas')
      maskContext = maskCanvas.getContext('2d')
    }

    if (nextMaskWidth !== maskWidth || nextMaskHeight !== maskHeight) {
      maskWidth = nextMaskWidth
      maskHeight = nextMaskHeight
      if (maskCanvas) {
        maskCanvas.width = maskWidth
        maskCanvas.height = maskHeight
      }
      if (maskContext) {
        imageData = maskContext.createImageData(maskWidth, maskHeight)
      }
      maskAlpha = new Uint8ClampedArray(maskWidth * maskHeight)
      diff = new Int32Array((maskWidth + 1) * (maskHeight + 1))
      blurA = new Float32Array(maskWidth * maskHeight)
      blurB = new Float32Array(maskWidth * maskHeight)
      maskReady = false
    }
  }

  const render = () => {
    if (!maskCanvas || !maskContext || !imageData) return
    if (maskWidth <= 0 || maskHeight <= 0) return

    const stride = maskWidth + 1
    diff.fill(0)

    const buffer = compactMode ? COMPACT_BUFFER : DESKTOP_BUFFER
    const fade = compactMode ? COMPACT_FADE : DESKTOP_FADE
    const expand = buffer + fade / 2
    const scrollX = window.scrollX || 0
    const scrollY = window.scrollY || 0
    const lastX = maskWidth - 1
    const lastY = maskHeight - 1

    for (let i = 0; i < boxes.length; i += 1) {
      const box = boxes[i]
      const shiftX = box.fixed ? 0 : scrollX
      const shiftY = box.fixed ? 0 : scrollY
      const left = box.left - shiftX - expand
      const top = box.top - shiftY - expand
      const right = box.right - shiftX + expand
      const bottom = box.bottom - shiftY + expand

      if (right <= 0 || bottom <= 0 || left >= cssWidth || top >= cssHeight) continue

      const x0 = clamp(Math.floor(left / MASK_SCALE), 0, lastX)
      const x1 = clamp(Math.ceil(right / MASK_SCALE) - 1, 0, lastX)
      const y0 = clamp(Math.floor(top / MASK_SCALE), 0, lastY)
      const y1 = clamp(Math.ceil(bottom / MASK_SCALE) - 1, 0, lastY)
      if (x0 > x1 || y0 > y1) continue

      diff[y0 * stride + x0] += 1
      diff[y0 * stride + (x1 + 1)] -= 1
      diff[(y1 + 1) * stride + x0] -= 1
      diff[(y1 + 1) * stride + (x1 + 1)] += 1
    }

    // 2D prefix sum turns the difference array into blocker coverage.
    for (let y = 0; y < maskHeight; y += 1) {
      let rowSum = 0
      const diffRow = y * stride
      const prevRow = (y - 1) * stride
      for (let x = 0; x < maskWidth; x += 1) {
        rowSum += diff[diffRow + x]
        const value = rowSum + (y > 0 ? diff[prevRow + x] : 0)
        diff[diffRow + x] = value
        blurA[y * maskWidth + x] = value > 0 ? 1 : 0
      }
    }

    // Three small box-blur passes approximate the soft fade edge.
    for (let pass = 0; pass < 3; pass += 1) {
      boxBlurHorizontal(blurA, blurB, maskWidth, maskHeight)
      boxBlurVertical(blurB, blurA, maskWidth, maskHeight)
    }

    const pixels = imageData.data
    let usable = 0
    const total = maskWidth * maskHeight
    for (let i = 0; i < total; i += 1) {
      const blocked = clamp(blurA[i], 0, 1)
      const allowed = 1 - blocked
      const byte = Math.round(allowed * 255)
      maskAlpha[i] = byte
      if (byte >= 230) usable += 1
      const p = i * 4
      pixels[p] = 255
      pixels[p + 1] = 255
      pixels[p + 2] = 255
      pixels[p + 3] = byte
    }
    maskContext.putImageData(imageData, 0, 0)
    freeRatio = total > 0 ? usable / total : 0
    maskReady = true
  }

  const refreshLayout = () => {
    const scrollX = window.scrollX || 0
    const scrollY = window.scrollY || 0
    boxes = collectContentBoxes(scrollX, scrollY)
    render()
  }

  const refreshElement = (root: Element) => {
    boxes = boxes.filter((box) => box.owner !== root)
    if (root.isConnected) {
      const scrollX = window.scrollX || 0
      const scrollY = window.scrollY || 0
      const refreshed = collectContentBoxes(scrollX, scrollY, root)
      for (let i = 0; i < refreshed.length; i += 1) boxes.push(refreshed[i])
    }
    render()
  }

  const sample = (x: number, y: number) => {
    if (!maskReady || maskWidth <= 0 || maskHeight <= 0) return 1
    const px = clamp(Math.floor(x / MASK_SCALE), 0, maskWidth - 1)
    const py = clamp(Math.floor(y / MASK_SCALE), 0, maskHeight - 1)
    return maskAlpha[py * maskWidth + px] / 255
  }

  const composite = (ctx: CanvasRenderingContext2D) => {
    if (!maskCanvas || !maskReady) return
    const { width, height } = ctx.canvas
    if (width <= 0 || height <= 0) return
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'destination-in'
    ctx.imageSmoothingEnabled = true
    ctx.drawImage(maskCanvas, 0, 0, width, height)
    ctx.restore()
  }

  return {
    configure,
    refreshLayout,
    refreshElement,
    render,
    sample,
    composite,
    get freeRatio() {
      return freeRatio
    },
    get ready() {
      return maskReady
    },
  }
}

