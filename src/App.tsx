import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Events } from './components/sections/Events'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'
import { Projects } from './components/sections/Projects'
import { DotField } from './components/ui/DotField'
import { OpeningIntro } from './components/ui/OpeningIntro'
import { SiteCursor } from './components/ui/SiteCursor'
import { StoryReader } from './components/story/StoryReader'
import { useOpeningIntro } from './hooks/useOpeningIntro'
import { useReveal } from './hooks/useReveal'
import { useImageDepth } from './hooks/useImageDepth'

function App() {
  useReveal()
  useImageDepth()
  const { playing, finish } = useOpeningIntro()

  return (
    <>
      <div
        id="top"
        className="relative min-h-svh"
        inert={playing || undefined}
        aria-hidden={playing || undefined}
      >
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10001] focus:bg-espresso focus:px-4 focus:py-2.5 focus:font-mono focus:text-[11px] focus:tracking-[0.14em] focus:text-cream focus:uppercase"
        >
          Skip to projects
        </a>

        <DotField />
        <SiteCursor />
        <Header />

        <main>
          <Hero />
          <Marquee />
          <Projects />
          <Experience />
          <Events />
          <About />
        </main>

        <Contact />
        <StoryReader />
      </div>

      {playing ? <OpeningIntro onFinish={finish} /> : null}
    </>
  )
}

export default App
