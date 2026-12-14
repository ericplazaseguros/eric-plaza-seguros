import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import s from './ProductGrid.module.css';

export function ProductGrid() {
  return (
    <section id="productos" className={s.section} aria-labelledby="productos-title">
      <div className="wrap">
        <div className={s.panel}>
          <h2 id="productos-title" className={s.title}>Productos para cotizar</h2>
          <p className={s.sub}>Elegí qué querés asegurar y completá tus datos en pocos pasos.</p>
          <ul className={s.grid}>
            {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
