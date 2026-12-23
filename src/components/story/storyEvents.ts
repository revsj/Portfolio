export const STORY_OPEN_EVENT = 'portfolio:story-open'

export type StoryOpenDetail = {
  slug: string
  trigger: HTMLElement | null
}

/** Ask the global StoryReader to open a story (and push its `#story/<slug>` URL). */
export function openStory(slug: string, trigger?: HTMLElement | null) {
  window.dispatchEvent(
    new CustomEvent<StoryOpenDetail>(STORY_OPEN_EVENT, {
      detail: { slug, trigger: trigger ?? null },
    }),
  )
}
