import { useLayoutEffect, useRef } from 'react'
import { BrowserRouter, HashRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import AppHeader from './components/AppHeader'
import AppHero from './components/AppHero'
import AppProjects from './components/AppProjects'
import AppTeam from './components/AppTeam'
import AppTestimonials from './components/AppTestimonials'
import AppContact from './components/AppContact'
import AppFooter from './components/AppFooter'
import AppProjectDetails from './components/AppProjectDetails'
import AppNotFound from './components/AppNotFound'
import useSanity from './useSanity'
import { fetchProjects } from './sanity'

function HomePage() {
  const projects = useSanity(fetchProjects)
  const location = useLocation()
  const navigation = useNavigationType()

  const id = location.hash.slice(1) || 'home'
  const belowGallery = ['team', 'testimonials', 'contact'].includes(id)
  const layoutReady = !belowGallery || !projects.loading
  const lastLocation = useRef(null)

  useLayoutEffect(() => {
    const target = document.getElementById(belowGallery || id === 'portfolio' ? id : 'home')
    // Przy wolnym połączeniu pozwól od razu przejść do kontaktu.
    // Skoryguj położenie tylko wtedy, gdy użytkownik pozostał w sekcji.
    if (lastLocation.current === location) {
      if (layoutReady && document.activeElement === target) {
        target.scrollIntoView({ behavior: 'instant' })
      }
      return
    }
    lastLocation.current = location
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: navigation === 'POP' ? 'instant' : 'auto' })
  }, [location, navigation, id, belowGallery, layoutReady])

  return (
    <>
      <AppHero />
      <AppProjects projects={projects} />
      <AppTeam />
      <AppTestimonials />
      <AppContact />
    </>
  )
}

// GitHub Pages obsługuje statyczne pliki, więc trasę projektu zapisujemy po #.
const Router = import.meta.env.MODE === 'github' ? HashRouter : BrowserRouter

function App() {
  return (
    <Router>
      <button className="skip" onClick={() => document.getElementById('main').focus()}>Przejdź do treści</button>
      <AppHeader />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<AppProjectDetails />} />
          <Route path="*" element={<AppNotFound />} />
        </Routes>
      </main>
      <AppFooter />
    </Router>
  )
}

export default App
