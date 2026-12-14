import { Component, type ReactNode } from 'react';
import { BUSINESS, waUrl } from '../data/business';
import { Icon } from './Icon';

/** Last line of defense: if a screen crashes, offer WhatsApp and a clean restart instead of a blank page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Error en la página:', error);
  }

  restart = () => {
    try {
      for (const k of Object.keys(sessionStorage)) if (k.startsWith('ep-')) sessionStorage.removeItem(k);
    } catch { /* storage blocked */ }
    window.location.hash = '#/';
    window.location.reload();
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="wrap" role="alert" style={{ padding: '64px 20px 120px', maxWidth: 640, textAlign: 'center' }}>
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>Algo no salió bien</h1>
        <p style={{ color: 'var(--mute)', marginBottom: 24 }}>
          No pudimos mostrar esta página. Podés empezar de nuevo o escribirle directo a {BUSINESS.name} por WhatsApp.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={this.restart}>Empezar de nuevo</button>
          <a className="btn btn-wa" href={waUrl()} target="_blank" rel="noopener"><Icon name="wa" />{BUSINESS.phoneDisplay}</a>
        </div>
      </div>
    );
  }
}
