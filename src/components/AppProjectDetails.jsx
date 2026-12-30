import { useCallback, useLayoutEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { fetchProject } from '../sanity'
import { portfolioUrl } from '../portfolio'
import useSanity from '../useSanity'
import AppNotFound from './AppNotFound'
import ProjectImage from './ProjectImage'
import Arrow from './Arrow'

export default function AppProjectDetails() {
  const { id } = useParams()
  return <ProjectDetails key={id} id={id} />
}

function ProjectDetails({ id }) {
  const { state } = useLocation()
  const load = useCallback(signal => fetchProject(id, signal), [id])
  const { data: project, error, loading, retry } = useSanity(load)
  const back = portfolioUrl(state?.category, state?.page)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main').focus({ preventScroll: true })
  }, [])

  if (!loading && !error && !project) return <AppNotFound />
  return (
    <section className="wrap block detail">
      <Link to={back} className="back"><Arrow direction="left" /> Wróć do portfolio</Link>
      {loading ? <p className="notice" role="status">Ładowanie projektu…</p> : error ? (
        <div className="notice" role="alert">
          <p>Nie udało się pobrać projektu.</p>
          <button className="button" onClick={retry}>Spróbuj ponownie</button>
        </div>
      ) : (
        <article>
          <title>{project.title + ' – Santhome Studio'}</title>
          <ProjectImage project={project} />
          <div>
            <div className="eyebrow">{project.category}</div>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
          </div>
        </article>
      )}
    </section>
  )
}
