import { useState } from 'react'
import SliderControls from './SliderControls'

const testimonials = [
  {
    id: 1,
    name: 'Katarzyna i Michał Z.',
    stars: 5,
    text: 'Projekt naszego domu przekroczył nasze najśmielsze oczekiwania. Zespół zadbał o każdy detal, od minimalistycznej bryły budynku po ciepłe oświetlenie wnętrza. Całość idealnie wpisuje się w otoczenie.'
  },
  {
    id: 2,
    name: 'Tomasz Kowalski',
    stars: 5,
    text: 'Pełen profesjonalizm i niesamowite wyczucie przestrzeni. Połączenie betonu i naturalnego drewna w naszym nowym biurze robi ogromne wrażenie na wszystkich klientach. Polecam z całego serca!'
  },
  {
    id: 3,
    name: 'Marta Lewandowska',
    stars: 5,
    text: 'Współpraca to czysta przyjemność. Architekci potrafili uważnie wysłuchać naszych potrzeb i przełożyć je na piękny, funkcjonalny projekt. Przestrzeń jest jasna i pełna powietrza.'
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  return (
    <section id="testimonials" className="wrap block" tabIndex={-1}>
      <div>
        <h2>Opinie <em>Klientów</em></h2>
        <p>Zaufali nam w kwestii swojej przestrzeni.</p>
      </div>
      <div className="quotes" aria-live="polite">
        {testimonials.map((review, i) => (
          <figure key={review.id} aria-hidden={i !== index}>
            <div className="stars" role="img" aria-label={review.stars + ' na 5 gwiazdek'}>{'★'.repeat(review.stars)}</div>
            <blockquote>„{review.text}”</blockquote>
            <figcaption>{review.name}</figcaption>
          </figure>
        ))}
      </div>
      <SliderControls labels={['Poprzednia opinia', 'Następna opinia']} index={index} length={testimonials.length} onChange={setIndex} />
    </section>
  )
}
