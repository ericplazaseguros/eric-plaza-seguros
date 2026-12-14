import { useEffect } from 'react';
import { AdvisorCard } from '../components/AdvisorCard';
import { Hero } from '../components/Hero';
import { ProductGrid } from '../components/ProductGrid';
import { Ramos } from '../components/Ramos';

export const HOME_TITLE = 'Eric Plaza Seguros · Cotizá tu seguro fácil, rápido y 100% online';

export function Home() {
  useEffect(() => { document.title = HOME_TITLE; }, []);
  return (
    <>
      <Hero />
      <ProductGrid />
      <Ramos />
      <AdvisorCard />
    </>
  );
}
