export const BUSINESS = {
  name: 'Eric Plaza',
  role: 'Productor Asesor de Seguros',
  license: '109053',
  location: 'Tucumán, Argentina',
  slogan: 'La mejor cobertura, al mejor respaldo.',
  phone: '5493816276811',
  phoneDisplay: '+54 9 381 627-6811',
} as const;

/** Names only: no official logos until their use is authorized. */
export const COMPANIES = [
  'San Cristóbal',
  'Sancor',
  'Zurich',
  'Rivadavia',
  'Mercantil Andina',
  'Federación Patronal',
] as const;

export const waUrl = (text?: string) =>
  `https://wa.me/${BUSINESS.phone}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
