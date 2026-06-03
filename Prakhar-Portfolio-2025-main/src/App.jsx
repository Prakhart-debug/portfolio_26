import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Header from './components/Header/Header'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import IconReferences from "./components/Footer/IconReferences"
import CursorTrail from "./components/UX/CursorTrail"
import { ThemeProvider, useTheme } from './context/ThemeContext'

const SiteShell = () => {
  const { theme } = useTheme()

  return (
    <div className="App min-h-screen bg-skin-bg text-skin-base">
      <Navbar />
      <Header />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <CursorTrail
        color={
          theme === 'dark'
            ? 'rgba(248, 180, 86, 0.65)'
            : 'rgba(194, 65, 12, 0.35)'
        }
      />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<SiteShell />} />
          <Route path="/icons" element={<IconReferences />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
