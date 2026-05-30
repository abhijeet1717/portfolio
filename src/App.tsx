import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ResumeModal } from './components/ResumeModal'
import { ResumeProvider } from './context/ResumeProvider'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'

function App() {
  return (
    <ResumeProvider>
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
      <ResumeModal />
    </ResumeProvider>
  )
}

export default App
