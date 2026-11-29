import './QuantidadeInput.css'

export function QuantidadeInput({ valor, onChange, min = 1 }) {
  return (
    <div className="quantidade">
        <button type="button" onClick={() => onChange(valor - 1)} disabled={valor <= min}>-</button>
        <span>{valor}</span>
        <button type="button" onClick={() => onChange(valor + 1)}>+</button>
     </div>
  )
}