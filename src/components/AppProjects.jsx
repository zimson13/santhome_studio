import { Link, useLocation } from 'react-router-dom'
import { categories, portfolioPage, portfolioUrl } from '../portfolio'
import ProjectImage from './ProjectImage'
import Arrow from './Arrow'

export default function AppProjects({ projects }) {
  const { search } = useLocation()
  const { category, count, page, items } = portfolioPage(projects.data ?? [], search)
  const returnTo = portfolioUrl(category, page)

  return (
    <section id="portfolio" tabIndex={-1} className="wrap block">
      <div className="portfolio-heading">
        <div>
          <h2>Nasze <em>Prace</em></h2>
          <p>Wybierz kategorię, aby zobaczyć realizacje.</p>
        </div>
        <nav className="filters" aria-label="Kategorie projektów">
          {['', ...categories].map(name => (
            <Link key={name} to={portfolioUrl(name)} aria-current={category === name ? 'true' : undefined}>
              {name || 'Wszystkie'}
            </Link>
          ))}
        </nav>
      </div>
      {projects.loading ? (
        <p role="status" className="notice">Ładowanie projektów…</p>
      ) : projects.error ? (
        <div role="alert" className="notice">
          <p>Nie udało się pobrać projektów.</p>
          <button className="button" onClick={projects.retry}>Spróbuj ponownie</button>
        </div>
      ) : items.length === 0 ? (
        <p role="status" className="notice">Brak projektów w tej kategorii.</p>
      ) : (
        <div className="project-grid" key={returnTo}>
          {items.map(project => (
            <Link className="project" key={project.id} to={'/project/' + encodeURIComponent(project.id)} state={{ category, page }}>
              <div className="photo"><ProjectImage project={project} thumbnail /></div>
              <div className="project-title"><h3>{project.title}</h3><Arrow direction="diagonal" /></div>
              <p>{project.description}</p>
            </Link>
          ))}
        </div>
      )}
      {count > 1 && (
        <nav className="pages" aria-label="Strony portfolio">
          {page > 1 && <Link to={portfolioUrl(category, page - 1)} aria-label="Poprzednia strona"><Arrow direction="left" /></Link>}
          {Array.from({ length: count }, (_, n) => (
            <Link key={n} to={portfolioUrl(category, n + 1)} aria-current={page === n + 1 ? 'page' : undefined}>{n + 1}</Link>
          ))}
          {page < count && <Link to={portfolioUrl(category, page + 1)} aria-label="Następna strona"><Arrow /></Link>}
        </nav>
      )}
    </section>
  )
}
