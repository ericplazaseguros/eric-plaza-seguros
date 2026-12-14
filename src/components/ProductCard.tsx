import { Link } from 'react-router-dom';
import type { Product } from '../data/types';
import { Icon } from './Icon';
import s from './ProductGrid.module.css';

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className={s.item}>
      <Link className={s.card} to={`/cotizar/${product.id}`}>
        <span className={s.icon}><Icon name={product.icon} size={24} /></span>
        <span className={s.name}>{product.name}</span>
      </Link>
    </li>
  );
}
