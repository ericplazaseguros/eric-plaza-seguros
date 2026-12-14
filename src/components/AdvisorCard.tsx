import { BUSINESS, waUrl } from '../data/business';
import { Icon, Logo } from './Icon';
import s from './AdvisorCard.module.css';

const POINTS = [
  { icon: 'person', title: 'Atención personalizada', text: 'Hablás siempre con Eric, sin bots ni call centers.' },
  { icon: 'scale', title: 'Asesoramiento profesional', text: 'Comparamos opciones reales entre varias compañías y te explicamos las diferencias.' },
  { icon: 'check', title: 'Gestión de siniestros', text: 'Denuncias, inspecciones, reclamos y renovaciones, de principio a fin.' },
] as const;

export function AdvisorCard() {
  return (
    <section id="productor" className={`section ${s.section}`} aria-labelledby="productor-title">
      <div className="wrap">
        <article className={s.card}>
          <div className={s.id}>
            <Logo size={88} />
            <div>
              <span className={s.kicker}>Tu productor asesor</span>
              <h2 id="productor-title" className={s.name}>{BUSINESS.name}</h2>
              <p className={s.role}>{BUSINESS.role} · Matrícula N° {BUSINESS.license}</p>
            </div>
          </div>
          <ul className={s.points}>
            {POINTS.map(p => (
              <li key={p.title}>
                <Icon name={p.icon} />
                <p><b>{p.title}</b>{p.text}</p>
              </li>
            ))}
          </ul>
          <div className={s.contact}>
            <a className="btn btn-wa" href={waUrl()} target="_blank" rel="noopener">
              <Icon name="wa" />{BUSINESS.phoneDisplay}
            </a>
            <span className={s.place}><Icon name="pin" size={20} />{BUSINESS.location}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
