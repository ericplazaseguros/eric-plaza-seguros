import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { HERO_PHOTOS } from '../data/photos';
import { useInstallPrompt } from '../lib/useInstallPrompt';
import { CompanyStrip } from './CompanyStrip';
import { Icon } from './Icon';
import s from './Hero.module.css';

export function Hero() {
  const install = useInstallPrompt();
  const [main, second] = HERO_PHOTOS;
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className="wrap">
        <div className={s.top}>
          <div className={s.copy}>
            <p className={s.tag}><Icon name="check" size={18} />{BUSINESS.role} · Mat. N° {BUSINESS.license}</p>
            <h1 id="hero-title" className={s.title}>Cotizá tu seguro fácil, rápido y 100% online</h1>
            <p className={s.lead}>con el acompañamiento de tu productor de confianza.</p>
            <p className={s.slogan}>{BUSINESS.slogan}</p>
            <div className={s.ctas}>
              <Link className="btn btn-light" to="/" state={{ scrollTo: 'productos' }}>Elegí qué asegurar</Link>
              {install && <button type="button" className={`btn ${s.install}`} onClick={install}>Instalar la app</button>}
            </div>
          </div>
          <div className={s.photos}>
            <img className={s.main} src={main.src} alt={main.alt} width={main.width} height={main.height}
              fetchPriority="high" decoding="async" />
            <img className={s.second} src={second.src} alt={second.alt} width={second.width} height={second.height}
              loading="lazy" decoding="async" />
          </div>
        </div>
        <div className={s.companies}>
          <CompanyStrip tone="light" label="Trabajamos con" />
        </div>
      </div>
    </section>
  );
}
