import { useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'

export default function AppNotFound() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
  return (
    <section className="wrap block notice">
      <h1>404</h1>
      <h2>Nie znaleziono strony</h2>
      <p>Strona, której szukasz, nie istnieje lub została przeniesiona.</p>
      <Link to="/" className="button">Wróć na stronę główną</Link>
    </section>
  )
}
