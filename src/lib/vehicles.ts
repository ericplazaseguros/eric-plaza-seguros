import data from '../data/vehicles.json';

/**
 * Brand → Year → Model → Version lookups over the local JSON.
 * To switch to an API later, keep these four signatures and load the data elsewhere.
 */
export type VehicleType = 'auto' | 'moto';

interface Model { modelo: string; desde: number; hasta: number | null; versiones: string[] }
interface Brand { marca: string; modelos: Model[] }

const CURRENT_YEAR = new Date().getFullYear();
const catalog = data as unknown as Record<VehicleType, Brand[]>;

const brand = (t: VehicleType, name: string) => catalog[t].find(b => b.marca === name);
const inYear = (m: Model, y: number) => y >= m.desde && y <= (m.hasta ?? CURRENT_YEAR);

export const brands = (t: VehicleType) => catalog[t].map(b => b.marca).sort((a, b) => a.localeCompare(b, 'es'));

export function years(t: VehicleType, marca: string): string[] {
  const b = brand(t, marca);
  // Brand typed by hand (not in the list): offer the last 35 years.
  if (!b) return marca ? Array.from({ length: 36 }, (_, i) => String(CURRENT_YEAR - i)) : [];
  const set = new Set<number>();
  for (const m of b.modelos) for (let y = m.desde; y <= (m.hasta ?? CURRENT_YEAR); y++) set.add(y);
  return [...set].sort((a, b) => b - a).map(String);
}

export function models(t: VehicleType, marca: string, anio: string): string[] {
  const b = brand(t, marca);
  if (!b) return [];
  const y = Number(anio);
  return b.modelos.filter(m => !y || inYear(m, y)).map(m => m.modelo);
}

export function versions(t: VehicleType, marca: string, modelo: string): string[] {
  return brand(t, marca)?.modelos.find(m => m.modelo === modelo)?.versiones ?? [];
}
