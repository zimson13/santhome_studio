import { useEffect, useState } from 'react'
import { useHref } from 'react-router-dom'
import Arrow from './Arrow'

const teamContacts = [
  { id: 1, name: 'Jan Kowalski', role: 'Główny Architekt', phone: '+48 111 222 333' },
  { id: 2, name: 'Anna Nowak', role: 'Architekt Wnętrz', phone: '+48 444 555 666' },
];

export default function Contact() {
  const returnUrl = new URL(useHref('/#contact'), window.location.href).href
  const [sending, setSending] = useState(false)
  const [showMap, setShowMap] = useState(false)

  useEffect(() => {
    const reset = () => setSending(false)
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  function submit(event) {
    const form = event.currentTarget
    const message = form.elements.namedItem('message')
    if (!message.value.trim()) {
      message.setCustomValidity('Wpisz treść wiadomości.')
      message.reportValidity()
      event.preventDefault()
      return
    }
    if (sending || form.elements.namedItem('_honey').value) {
      event.preventDefault()
      return
    }
    setSending(true)
  }

  return (
    <section id="contact" className="block" tabIndex={-1}>
      <div className="wrap contact-grid">
        <div>
          <h2>Kontakt</h2>
          <p>Porozmawiajmy o Twoim projekcie.</p>
          <div className="contact-data">
            <h3>Napisz do nas</h3>
            <a href="mailto:biuro@santhomestudio.pl">biuro@santhomestudio.pl</a>
            <h3>Zadzwoń</h3>
            {teamContacts.map(person => (
              <div key={person.id}>{person.name} <a href={'tel:' + person.phone.replace(/\s/g, '')}>{person.phone}</a></div>
            ))}
          </div>
          {showMap ? (
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1269.829591729662!2d21.74490841910884!3d49.63467422709972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1spl!2spl!4v1783538002561!5m2!1spl!2spl"
              allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" title="Lokalizacja biura" />
          ) : (
            <button type="button" className="map-button" onClick={() => setShowMap(true)}>
              <svg width="20" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" />
              </svg>
              Pokaż lokalizację w Google Maps
            </button>
          )}
        </div>
        <form action="https://formsubmit.co/matiq2006.zapasowe@gmail.com" method="POST" onSubmit={submit}>
          <h3>Wyślij wiadomość</h3>
          <input type="hidden" name="_subject" value="Nowa wiadomość ze strony Santhome Studio!" />
          <input type="hidden" name="_captcha" value="true" />
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="_next" value={returnUrl} />
          <label>Imię i nazwisko
            <input name="name" autoComplete="name" placeholder="Jan Kowalski" required pattern=".*\S.*" maxLength={100} />
          </label>
          <label>Adres e-mail
            <input type="email" name="email" autoComplete="email" placeholder="jan@example.com" required maxLength={254} />
          </label>
          <label>Treść wiadomości
            <textarea name="message" rows={4} placeholder="Opisz krótko swój projekt..." required maxLength={4000}
              onInput={e => e.currentTarget.setCustomValidity('')} />
          </label>
          <p className="form-info">Wiadomość i dane kontaktowe zostaną przekazane do FormSubmit.</p>
          <button className="button" type="submit" disabled={sending}>
            {sending ? 'Wysyłanie…' : 'Wyślij wiadomość'} <Arrow direction="diagonal" />
          </button>
        </form>
      </div>
    </section>
  )
}
