export default function ContactCard({ person, officeEmail }) {
  const { name, email, phone } = person
  const recipient = email || officeEmail
  const [mailbox, domain] = recipient.split('@')
  const subject = email ? '' : '?subject=' + encodeURIComponent('Do: ' + name)
  const phoneIcon = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3h3l2 5-2.5 2.5a15 15 0 0 0 6 6L16 14l5 2v3a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  )

  return (
    <article className="contact-card">
      <h3>{name}</h3>
      <a href={'mailto:' + recipient + subject} aria-label={`Napisz do: ${name}, ${recipient}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        <span>{mailbox}<wbr />@{domain}</span>
      </a>
      {phone ? (
        <a href={'tel:' + phone.replace(/\s/g, '')} aria-label={`Zadzwoń do: ${name}, ${phone}`}>
          {phoneIcon}{phone}
        </a>
      ) : (
        <p>{phoneIcon}Telefon do uzupełnienia</p>
      )}
    </article>
  )
}
