import { Icon } from './Icon';
import s from './PlanCard.module.css';

interface Props {
  name: string;
  value: string;
  description: string;
  checked: boolean;
  onToggle: (checked: boolean) => void;
  describedBy?: string;
}

/** Selectable plan (a styled checkbox: several can be chosen). */
export function PlanCard({ name, value, description, checked, onToggle, describedBy }: Props) {
  return (
    <label className={`${s.card} ${checked ? s.checked : ''}`}>
      <input type="checkbox" className={s.input} name={name} value={value} checked={checked}
        aria-describedby={describedBy} onChange={e => onToggle(e.target.checked)} />
      <span className={s.box} aria-hidden="true">{checked && <Icon name="tick" size={16} strokeWidth={3} />}</span>
      <span className={s.text}>
        <b>{value}</b>
        <small>{description}</small>
      </span>
    </label>
  );
}
