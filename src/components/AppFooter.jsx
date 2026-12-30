import { Link } from 'react-router-dom'
import Arrow from './Arrow'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link to="/"><img src={import.meta.env.BASE_URL + 'LOGO.png'} alt="Santhome Studio" width="908" height="275" /></Link>
            <p>Tworzymy nowoczesną architekturę i przestrzenie, które oddychają.
              Minimalizm, światło i harmonia z naturą to nasze główne inspiracje projektowe.</p>
          </div>
          <nav aria-label="Szybkie linki">
            <h3>Szybkie linki</h3>
            <Link to="/#portfolio">Projekty</Link>
            <Link to="/#team">Zespół</Link>
            <Link to="/#testimonials">Opinie</Link>
            <Link to="/#contact">Kontakt</Link>
          </nav>
          <div>
            <h3>Znajdź nas</h3>
            <address>
              Santhome Studio Architektury<br />
              ul. Przykładowa 12/34<br />
              00-000 Warszawa
            </address>
          </div>
        </div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} Santhome Studio. Wszelkie prawa zastrzeżone.</span>
          <Link to="/" aria-label="Wróć na początek strony głównej"><Arrow direction="up" /></Link>
        </div>
      </div>
    </footer>
  )
}
