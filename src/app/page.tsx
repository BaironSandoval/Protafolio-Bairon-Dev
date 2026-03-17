import Navbar from "./components/layout/Navbar"
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import Projects from "./components/sections/Projects"
import Teaching from "./components/sections/Teaching"
import Contact from "./components/sections/Contact"
import Footer from "./components/layout/Footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Teaching />
      <Contact />
      <Footer />
    </main>
  )
}