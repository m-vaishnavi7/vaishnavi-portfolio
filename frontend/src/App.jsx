// src/App.jsx
import Navbar       from './components/Navbar'
import Home         from './pages/Home'
import About        from './pages/About'
import Experience   from './pages/Experience'
import Education    from './pages/Education'
import Projects     from './pages/Projects'
import Certifications from './pages/Certifications'
import Contact      from './pages/Contact'
import Hero       from './components/Hero'

export default function App() {
  return (
    <>


      <Navbar />

      <main>
        <Home />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Certifications />
        <Contact />
      </main>

    </>
  )
}
