import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { useInstallPrompt } from '../lib/useInstallPrompt';
import { CompanyStrip } from './CompanyStrip';
import { Icon } from './Icon';
import s from './Hero.module.css';

export function Hero() {
  const install = useInstallPrompt();
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className="wrap">
        <p className={s.tag}><Icon name="check" size={18} />{BUSINESS.role} · Mat. N° {BUSINESS.license}</p>
        <h1 id="hero-title" className={s.title}>Cotizá tu seguro fácil, rápido y 100% online</h1>
        <p className={s.lead}>con el acompañamiento de tu productor de confianza.</p>
        <p className={s.slogan}>{BUSINESS.slogan}</p>
        <div className={s.ctas}>
          <Link className="btn btn-light" to="/" state={{ scrollTo: 'productos' }}>Elegí qué asegurar</Link>
          {install && <button type="button" className={`btn ${s.install}`} onClick={install}>Instalar la app</button>}
        </div>
        <div className={s.companies}>
          <CompanyStrip tone="light" label="Trabajamos con" />
        </div>
      </div>
    </section>
  );
}
