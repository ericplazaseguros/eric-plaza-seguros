import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { QuotePage } from './pages/QuotePage';
import './styles/global.css';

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
