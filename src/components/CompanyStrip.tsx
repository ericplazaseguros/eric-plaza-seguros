import { COMPANIES } from '../data/business';
import s from './CompanyStrip.module.css';

/** Insurer names as text (no official logos until their use is authorized). */
export function CompanyStrip({ tone = 'light', label }: { tone?: 'light' | 'dark'; label?: string }) {
  return (
    <div className={`${s.strip} ${tone === 'light' ? s.onDark : s.onLight}`}>
      {label && <p className={s.label}>{label}</p>}
      <ul className={s.list} aria-label="Compañías aseguradoras">
        {COMPANIES.map(c => <li key={c}>{c}</li>)}
      </ul>
    </div>
  );
}
