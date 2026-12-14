import { Suspense, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { BUSINESS, waUrl } from '../data/business';
import { Icon, Logo } from './Icon';
import { ErrorBoundary } from './ErrorBoundary';
import { WhatsAppFab } from './WhatsAppFab';
import s from './Layout.module.css';

/** In-page sections can't use #anchors with HashRouter, so links carry the target in router state. */
export type ScrollState = { scrollTo?: string } | null;

const NAV = [
  { id: 'productos', label: 'Cotizar' },
  { id: 'ramos', label: 'Coberturas' },
  { id: 'productor', label: 'Tu productor' },
];

export function Layout() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const target = (state as ScrollState)?.scrollTo;
    if (target) document.getElementById(target)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, state]);

  return (
    <>
      <a className={`${s.skip} btn btn-light btn-sm`} href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Saltar al contenido
      </a>
      <header className={s.header}>
        <div className={`wrap ${s.bar}`}>
          <Link className={s.brand} to="/" aria-label={`${BUSINESS.name}, inicio`}>
            <Logo size={40} />
            <span><b>ERIC PLAZA</b><small>{BUSINESS.role}</small></span>
          </Link>
          <nav className={s.nav} aria-label="Secciones">
            {NAV.map(n => <Link key={n.id} to="/" state={{ scrollTo: n.id }}>{n.label}</Link>)}
          </nav>
          <a className={`btn btn-wa btn-sm ${s.contact}`} href={waUrl()} target="_blank" rel="noopener">
            <Icon name="wa" />Contacto
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={s.main}>
        {/* key: a crash on one screen does not stick when navigating to another */}
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<p className={s.loading} role="status">Cargando…</p>}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <footer className={s.footer}>
        <div className={`wrap ${s.foot}`}>
          <div>
            <b>{BUSINESS.name}</b> · {BUSINESS.role} · Matrícula N° {BUSINESS.license}
            <br />{BUSINESS.location}
          </div>
          <div>WhatsApp: <a href={waUrl()} target="_blank" rel="noopener">{BUSINESS.phoneDisplay}</a></div>
        </div>
      </footer>
      <WhatsAppFab />
    </>
  );
}
