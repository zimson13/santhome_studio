import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import house from '../assets/dom.webp'
import houseMobile from '../assets/dom-mobile.webp'
import interior from '../assets/salon.webp'
import interiorMobile from '../assets/salon-mobile.webp'
import Arrow from './Arrow'
import SliderControls from './SliderControls'

const slides = [
  {
    image: house, mobile: houseMobile, alt: 'Wizualizacja nowoczesnej willi wśród sosen',
    title: 'Przestrzeń,', emphasis: 'która oddycha.',
    text: 'Tworzymy architekturę w harmonii z naturą. Odkryj nasze najnowsze projekty domów jednorodzinnych.',
    link: '/#portfolio', button: 'Zobacz portfolio',
  },
  {
    image: interior, mobile: interiorMobile, alt: 'Wizualizacja jasnego salonu z widokiem na las',
    title: 'Wnętrza', emphasis: 'pełne światła.',
    text: 'Skandynawski minimalizm spotyka się z funkcjonalnością. Zobacz, jak projektujemy przestrzenie do życia.',
    link: '/#team', button: 'Poznaj nasz zespół',
  },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const current = slides[index]

  function swipe(event) {
    if (!start.current) return
    const { clientX, clientY } = event.changedTouches[0]
    const dx = clientX - start.current.clientX
    const dy = clientY - start.current.clientY
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 2) {
      setIndex((index + slides.length + (dx > 0 ? -1 : 1)) % slides.length)
    }
    start.current = null
  }

  return (
    <section id="home" tabIndex={-1} aria-label="Santhome Studio" className="hero"
      onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null }}
      onTouchEnd={swipe}>
      {slides.map(({ image, mobile, alt }, i) => (
        <picture key={image} className={i === index ? 'visible-slide' : ''} aria-hidden={i !== index}>
          <source media="(max-width: 640px)" srcSet={mobile} />
          <img src={image} fetchPriority={i === 0 ? 'high' : 'low'} alt={alt} />
        </picture>
      ))}
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">Santhome Studio</div>
          <div aria-live="polite" aria-atomic="true">
            <div className="slide-text" key={index}>
              <h1>{current.title} <em>{current.emphasis}</em></h1>
              <p>{current.text}</p>
              <Link className="button light" to={current.link}>{current.button} <Arrow /></Link>
            </div>
          </div>
        </div>
        <SliderControls labels={['Poprzedni slajd', 'Następny slajd']} index={index} length={slides.length} onChange={setIndex} />
      </div>
    </section>
  )
}
