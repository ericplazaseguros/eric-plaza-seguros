import { waUrl } from '../data/business';
import { Icon } from './Icon';
import s from './WhatsAppFab.module.css';

export function WhatsAppFab() {
  return (
    <a className={`btn btn-wa ${s.fab}`} href={waUrl()} target="_blank" rel="noopener" aria-label="Escribir a Eric por WhatsApp">
      <Icon name="wa" size={26} />
      <span className={s.label}>WhatsApp</span>
    </a>
  );
}
