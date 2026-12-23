import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Creative } from './components/sections/Creative'
import { Events } from './components/sections/Events'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'
import { Projects } from './components/sections/Projects'
import { SiteCursor } from './components/ui/SiteCursor'
import { StoryReader } from './components/story/StoryReader'
import { useReveal } from './hooks/useReveal'

function App() {
  useReveal()

  return (
    <div id="top" className="relative min-h-svh">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10001] focus:bg-espresso focus:px-4 focus:py-2.5 focus:font-mono focus:text-[11px] focus:tracking-[0.14em] focus:text-cream focus:uppercase"
      >
        Skip to projects
      </a>

      <SiteCursor />
      <Header />

      <main>
        <Hero />
        <Marquee />
        <Projects />
        <Experience />
        <Events />
        <Creative />
        <About />
      </main>

      <Contact />
      <StoryReader />
    </div>
  )
}

export default App
