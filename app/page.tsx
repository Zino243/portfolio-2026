import Hero from "../components/layout/hero"
import AboutMe from "../components/layout/aboutMe"
import Skills from "../components/layout/skills"
import Experience from "../components/layout/experience"
import Projects from "../components/layout/projects"
import Contact from "../components/layout/contact"

export default function Home() {
  return (
    <main className="bg-neutral-950">
      <Hero />
      <AboutMe />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
  )
}
