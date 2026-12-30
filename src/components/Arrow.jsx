export default function Arrow({ direction = 'right' }) {
  return (
    <svg className={'arrow ' + direction} aria-hidden="true" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  )
}
