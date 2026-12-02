import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { SettingsProvider } from '@/context/SettingsContext'

export default function App() {
  return (
    <SettingsProvider>
      <div className="mx-2.5 my-2.5 max-w-[1180px] border-3 border-line bg-paper bg-grid shadow-hard-lg md:mx-auto md:my-5">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </SettingsProvider>
  )
}
