import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { QuoteWizard } from '../components/QuoteWizard';
import { findProduct } from '../data/products';

export function QuotePage() {
  const { productId } = useParams();
  const product = findProduct(productId);
  useEffect(() => {
    if (product) document.title = `Cotizá ${product.name} · Eric Plaza Seguros`;
  }, [product]);
  if (!product) return <Navigate to="/" replace />;
  // key: a fresh wizard (and its own saved state) per product
  return <QuoteWizard key={product.id} product={product} />;
}
