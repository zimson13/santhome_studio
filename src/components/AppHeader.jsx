import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { categories, portfolioUrl } from '../portfolio'
import Arrow from './Arrow'

export default function AppHeader() {
  const { pathname, hash } = useLocation()
  const [menu, setMenu] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const header = useRef(null)
  const menuButton = useRef(null)
  const projectButton = useRef(null)

  function close() {
    setMenu(false)
    setExpanded(false)
  }

  useEffect(() => {
    function outside(event) {
      if (!header.current.contains(event.target)) close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])

  function onKeyDown(event) {
    if (event.key !== 'Escape') return
    if (expanded) {
      setExpanded(false)
      projectButton.current.focus()
    } else if (menu) {
      close()
      menuButton.current.focus()
    }
  }

  const section = pathname === '/' ? hash || '#home' : pathname.startsWith('/project/') ? '#portfolio' : ''
  return (
    <header className="top" ref={header} onKeyDown={onKeyDown}>
      <div className="wrap header-inner">
        <Link to="/" onClick={close} className="brand">
          <img src={import.meta.env.BASE_URL + 'LOGO.png'} width="908" height="275" alt="Santhome Studio – strona główna" />
        </Link>
        <button className="menu-toggle" ref={menuButton} aria-controls="navigation" aria-expanded={menu}
          aria-label={menu ? 'Zamknij menu' : 'Otwórz menu'} onClick={() => menu ? close() : setMenu(true)}>
          <span /><span />
        </button>
        <nav id="navigation" aria-label="Główna" className={menu ? 'open' : ''}>
          <Link to="/" onClick={close} aria-current={section === '#home' ? 'page' : undefined}>Strona główna</Link>
          <div className="project-menu">
            <button ref={projectButton} onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded} aria-controls="categories" className={section === '#portfolio' ? 'active' : ''}>
              Projekty <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" stroke="currentColor" fill="none" strokeWidth="1.4" /></svg>
            </button>
            <div id="categories" hidden={!expanded}>
              <Link to={portfolioUrl()} onClick={close}>Wszystkie projekty</Link>
              {categories.map(category => <Link key={category} to={portfolioUrl(category)} onClick={close}>{category}</Link>)}
            </div>
          </div>
          <Link to="/#team" onClick={close} aria-current={section === '#team' ? 'location' : undefined}>Zespół</Link>
          <Link to="/#testimonials" onClick={close} aria-current={section === '#testimonials' ? 'location' : undefined}>Opinie</Link>
          <Link to="/#contact" onClick={close} className="button">Skontaktuj się <Arrow direction="diagonal" /></Link>
        </nav>
      </div>
    </header>
  )
}
