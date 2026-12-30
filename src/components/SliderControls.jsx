import Arrow from './Arrow'

export default function SliderControls({ labels, index, length, onChange }) {
  return (
    <div className="slider-controls">
      <div className="counter" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
        <div className="track">{Array.from({ length }, (_, n) => <span key={n} className={n === index ? 'current' : ''} />)}</div>
        {String(length).padStart(2, '0')}
      </div>
      <div className="slider-buttons">
        <button aria-label={labels[0]} onClick={() => onChange((index + length - 1) % length)}><Arrow direction="left" /></button>
        <button aria-label={labels[1]} onClick={() => onChange((index + 1) % length)}><Arrow /></button>
      </div>
    </div>
  )
}
