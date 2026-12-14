import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { RAMOS } from '../data/products';
import { Icon } from './Icon';
import s from './Ramos.module.css';

export function Ramos() {
  return (
    <section id="ramos" className={`section ${s.section}`} aria-labelledby="ramos-title">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Coberturas</span>
          <h2 id="ramos-title">{BUSINESS.slogan}</h2>
          <p>Asesoramiento para personas, familias y empresas en todos estos ramos.</p>
        </div>
        <ul className={s.grid}>
          {RAMOS.map(r => (
            <li key={r.title} className={s.card}>
              <span className={s.icon}><Icon name={r.icon} /></span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <Link to={`/cotizar/${r.to}`} aria-label={`Cotizar ${r.title}`}>Cotizar →</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
