import css from './LetterInput.module.css'

export default function LetterInput({id, onChange}) {
  return (
    <div className={css.inputbox}>
      <label>{id}</label>
      <input onChange={e => onChange(id, e.target.value)}/>
    </div>
  )
}
