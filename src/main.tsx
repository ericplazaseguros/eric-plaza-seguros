import { lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import './styles/global.css';

// The quote wizard loads on demand, so the home page downloads less code.
const QuotePage = lazy(() => import('./pages/QuotePage').then(m => ({ default: m.QuotePage })));

// HashRouter: GitHub Pages has no server-side rewrites, so routes live after the # (…/#/cotizar/auto).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cotizar/:productId" element={<QuotePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);

registerSW({ immediate: true });
