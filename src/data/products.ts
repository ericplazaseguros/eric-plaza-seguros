/**
 * Every product the site can quote. Adding a ramo = adding an entry here:
 * the home grid, the route /cotizar/<id>, the stepper, validation, summary
 * and the WhatsApp message are all built from this list.
 *
 * The wizard appends two steps to every product: "Tus datos" and "Resumen".
 */
import type { FieldDef, Product, StepDef, Values } from './types';
import { brands, models, versions, years, type VehicleType } from '../lib/vehicles';

const str = (v: Values[string] | undefined) => (typeof v === 'string' ? v : '');
const YES_NO = ['No', 'Sí'];
/** Today as YYYY-MM-DD in local time (date inputs use local dates). */
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

const digits = (min: number, max: number, label: string) => (v: string | string[]) => {
  const n = str(v).replace(/\D/g, '').length;
  return n && (n < min || n > max) ? `Revisá ${label}.` : undefined;
};

const cuit = (v: string | string[]) => {
  const d = str(v).replace(/\D/g, '');
  if (!d) return undefined;
  if (d.length !== 11) return 'El CUIT tiene 11 números.';
  // Check digit (módulo 11), so a mistyped CUIT is caught before Eric gets it.
  const sum = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2].reduce((acc, w, i) => acc + w * Number(d[i]), 0);
  const check = 11 - (sum % 11);
  const expected = check === 11 ? 0 : check === 10 ? 9 : check;
  return expected === Number(d[10]) ? undefined : 'Revisá el CUIT: el último número no coincide.';
};

/** Marca → Año → Modelo → Versión, searchable and dependent on each other. */
const vehicleFields = (t: VehicleType): FieldDef[] => [
  { kind: 'select', name: 'marca', label: 'Marca', required: true, allowCustom: true,
    options: () => brands(t), placeholder: 'Buscá la marca' },
  { kind: 'select', name: 'anio', label: 'Año', required: true, dependsOn: ['marca'],
    options: v => years(t, str(v.marca)), placeholder: 'Elegí el año' },
  { kind: 'select', name: 'modelo', label: 'Modelo', required: true, allowCustom: true, dependsOn: ['marca', 'anio'],
    options: v => models(t, str(v.marca), str(v.anio)), placeholder: 'Buscá el modelo' },
  { kind: 'select', name: 'version', label: 'Versión', required: true, allowCustom: true, dependsOn: ['modelo'],
    options: v => versions(t, str(v.marca), str(v.modelo)), placeholder: 'Buscá la versión' },
];

const VEHICLE_PLANS = [
  { value: 'Responsabilidad Civil', description: 'Lo obligatorio por ley: daños a terceros, al menor costo.' },
  { value: 'Terceros completos', description: 'Suma robo, incendio, destrucción total y, según compañía, granizo y cristales.' },
  { value: 'Todo riesgo con franquicia', description: 'Cobertura integral, también daños parciales propios, con franquicia.' },
];

/** label: how the choice is named in the summary and the WhatsApp message. */
const plansStep = (title: string, options: { value: string; description: string }[], short = 'Plan', label = 'Planes a cotizar'): StepDef => ({
  id: 'plan', title, short, summaryTitle: short === 'Plan' ? 'Plan elegido' : short,
  fields: [{ kind: 'plans', name: 'planes', label, required: true, full: true, options }],
});

const postal: FieldDef = { kind: 'postal', name: 'cp', label: 'Código postal', required: true };

export const PRODUCTS: Product[] = [
  {
    id: 'auto', name: 'Auto', noun: 'auto', icon: 'car', group: 'Flotas, autos y motos',
    steps: [
      { id: 'vehiculo', title: 'Tu vehículo', short: 'Vehículo', fields: [
        ...vehicleFields('auto'),
        { kind: 'toggle', name: 'ceroKm', label: '¿Es 0 km?', options: YES_NO },
        { kind: 'toggle', name: 'gnc', label: '¿Tiene GNC?', options: YES_NO },
        postal,
      ] },
      plansStep('Elegí tu plan', VEHICLE_PLANS),
    ],
  },
  {
    id: 'moto', name: 'Moto', noun: 'moto', icon: 'moto', group: 'Flotas, autos y motos',
    steps: [
      { id: 'vehiculo', title: 'Tu moto', short: 'Moto', fields: [
        ...vehicleFields('moto'),
        { kind: 'toggle', name: 'ceroKm', label: '¿Es 0 km?', options: YES_NO },
        { kind: 'toggle', name: 'uso', label: 'Uso', options: ['Particular', 'Delivery / trabajo'] },
        postal,
      ] },
      plansStep('Elegí tu plan', VEHICLE_PLANS),
    ],
  },
  {
    id: 'flota', name: 'Flota', noun: 'flota', icon: 'truck', group: 'Flotas, autos y motos', birthDate: 'optional',
    steps: [
      { id: 'empresa', title: 'Tu flota', short: 'Flota', fields: [
        { kind: 'text', name: 'empresa', label: 'Empresa o razón social', required: true, autoComplete: 'organization' },
        { kind: 'text', name: 'cuit', label: 'CUIT', placeholder: '30-12345678-9', inputMode: 'numeric', validate: cuit },
        { kind: 'number', name: 'cantidad', label: 'Cantidad de vehículos', required: true, min: 2, max: 5000 },
        { kind: 'select', name: 'tipo', label: 'Tipo principal de vehículos', required: true,
          options: ['Autos', 'Pick-ups / utilitarios', 'Camiones', 'Motos', 'Mixta'] },
        { kind: 'toggle', name: 'uso', label: 'Uso', options: ['Particular', 'Comercial', 'Transporte de carga'], full: true },
        { kind: 'text', name: 'actual', label: '¿Con qué compañía están hoy?', note: '(opcional)' },
        postal,
      ] },
      plansStep('Elegí los planes', VEHICLE_PLANS, 'Planes'),
    ],
  },
  {
    id: 'hogar', name: 'Hogar', noun: 'hogar', icon: 'home', group: 'Hogar y comercio',
    steps: [
      { id: 'vivienda', title: 'Tu vivienda', short: 'Vivienda', fields: [
        { kind: 'toggle', name: 'tipo', label: 'Tipo de vivienda', options: ['Casa', 'Departamento', 'Barrio cerrado'], full: true },
        { kind: 'toggle', name: 'situacion', label: 'Sos', options: ['Propietario', 'Inquilino'] },
        { kind: 'toggle', name: 'usoVivienda', label: 'Uso', options: ['Permanente', 'Temporada'] },
        { kind: 'number', name: 'superficie', label: 'Superficie aproximada (m²)', required: true, min: 10, max: 5000 },
        postal,
      ] },
      plansStep('Elegí tus coberturas', [
        { value: 'Incendio', description: 'Edificio y contenido.' },
        { value: 'Robo', description: 'Contenido general y objetos de la casa.' },
        { value: 'Electrodomésticos y electrónica', description: 'TV, notebook, celular y más.' },
        { value: 'Responsabilidad civil', description: 'Daños a terceros dentro de tu casa.' },
        { value: 'Cristales', description: 'Vidrios, espejos y mamparas.' },
      ], 'Coberturas', 'Coberturas a cotizar'),
    ],
  },
  {
    id: 'comercio', name: 'Comercio', noun: 'comercio', icon: 'shop', group: 'Hogar y comercio', birthDate: 'optional',
    steps: [
      { id: 'comercio', title: 'Tu comercio', short: 'Comercio', fields: [
        { kind: 'text', name: 'rubro', label: 'Rubro o actividad', required: true, placeholder: 'Ej.: almacén, consultorio, ferretería' },
        { kind: 'number', name: 'superficie', label: 'Superficie (m²)', required: true, min: 5, max: 50000 },
        { kind: 'text', name: 'valor', label: 'Valor de mercadería y equipos', note: '(opcional)', placeholder: 'Ej.: $ 15.000.000' },
        { kind: 'number', name: 'empleados', label: 'Cantidad de empleados', note: '(opcional)', min: 0, max: 10000 },
        { kind: 'toggle', name: 'situacion', label: 'El local es', options: ['Propio', 'Alquilado'] },
        postal,
      ] },
      plansStep('Elegí tus coberturas', [
        { value: 'Incendio', description: 'Edificio, mercadería y equipos.' },
        { value: 'Robo', description: 'Mercadería, equipos y valores.' },
        { value: 'Responsabilidad civil', description: 'Daños a clientes y terceros.' },
        { value: 'Cristales y carteles', description: 'Vidrieras y marquesinas.' },
      ], 'Coberturas', 'Coberturas a cotizar'),
    ],
  },
  {
    id: 'vida', name: 'Vida', noun: 'vida', icon: 'heart', group: 'Seguros de retiro y vida',
    steps: [
      { id: 'perfil', title: 'Tu perfil', short: 'Perfil', fields: [
        { kind: 'text', name: 'ocupacion', label: 'Ocupación', required: true },
        { kind: 'toggle', name: 'fumador', label: '¿Fumás?', options: YES_NO },
        { kind: 'number', name: 'cargo', label: 'Personas a cargo', note: '(opcional)', min: 0, max: 20 },
        { kind: 'select', name: 'capital', label: 'Capital que te gustaría asegurar', required: true,
          options: ['No sé, quiero asesoramiento', 'Hasta $ 10 millones', '$ 10 a 30 millones', '$ 30 a 60 millones', 'Más de $ 60 millones'] },
      ] },
    ],
  },
  {
    id: 'retiro', name: 'Retiro', noun: 'retiro', icon: 'piggy', group: 'Seguros de retiro y vida',
    steps: [
      { id: 'plan', title: 'Tu plan de retiro', short: 'Plan', fields: [
        { kind: 'number', name: 'edadRetiro', label: '¿A qué edad te gustaría retirarte?', note: '(opcional)', min: 40, max: 80 },
        { kind: 'text', name: 'ahorro', label: 'Ahorro mensual que podrías destinar', required: true, placeholder: 'Ej.: $ 50.000' },
        { kind: 'toggle', name: 'moneda', label: 'Moneda preferida', options: ['Pesos', 'Dólares'] },
      ] },
    ],
  },
  {
    id: 'prepaga', name: 'Prepaga', noun: 'prepaga', icon: 'med', group: 'Prepagas y ART',
    steps: [
      { id: 'grupo', title: 'Tu grupo familiar', short: 'Grupo', fields: [
        { kind: 'number', name: 'integrantes', label: 'Cantidad de integrantes', required: true, min: 1, max: 12 },
        { kind: 'text', name: 'edades', label: 'Edades de cada integrante', required: true, placeholder: 'Ej.: 38, 36, 8, 5' },
        { kind: 'select', name: 'condicion', label: 'Condición laboral del titular', required: true,
          options: ['Relación de dependencia', 'Monotributo', 'Autónomo / particular'] },
        { kind: 'text', name: 'actual', label: 'Obra social o prepaga actual', note: '(opcional)' },
      ] },
    ],
  },
  {
    id: 'art', name: 'ART', noun: 'ART', icon: 'helmet', group: 'Prepagas y ART', birthDate: 'optional',
    steps: [
      { id: 'empresa', title: 'Tu empresa', short: 'Empresa', fields: [
        { kind: 'text', name: 'empresa', label: 'Empresa o razón social', required: true, autoComplete: 'organization' },
        { kind: 'text', name: 'cuit', label: 'CUIT', required: true, placeholder: '30-12345678-9', inputMode: 'numeric', validate: cuit },
        { kind: 'text', name: 'actividad', label: 'Actividad principal', required: true },
        { kind: 'number', name: 'empleados', label: 'Cantidad de empleados', required: true, min: 1, max: 100000 },
        { kind: 'text', name: 'masa', label: 'Masa salarial mensual aproximada', note: '(opcional)', placeholder: 'Ej.: $ 8.000.000' },
        { kind: 'text', name: 'actual', label: 'ART actual', note: '(opcional)' },
      ] },
    ],
  },
  {
    id: 'viaje', name: 'Asistencia al viajero', noun: 'asistencia al viajero', icon: 'plane', group: 'Seguros de viajes',
    steps: [
      { id: 'viaje', title: 'Tu viaje', short: 'Viaje', fields: [
        { kind: 'text', name: 'destino', label: 'Destino', required: true, placeholder: 'Ej.: Brasil, Europa, EE.UU.' },
        { kind: 'toggle', name: 'motivo', label: 'Motivo', options: ['Vacaciones', 'Trabajo', 'Estudio'] },
        { kind: 'date', name: 'salida', label: 'Fecha de salida', required: true,
          validate: v => (str(v) && str(v) < today() ? 'La salida no puede ser anterior a hoy.' : undefined) },
        { kind: 'date', name: 'regreso', label: 'Fecha de regreso', required: true,
          validate: (v, all) => (str(v) && str(all.salida) && str(v) < str(all.salida) ? 'El regreso tiene que ser después de la salida.' : undefined) },
        { kind: 'number', name: 'pasajeros', label: 'Cantidad de pasajeros', required: true, min: 1, max: 20 },
        { kind: 'text', name: 'edades', label: 'Edades de los pasajeros', required: true, placeholder: 'Ej.: 45, 43, 12' },
      ] },
    ],
  },
];

export const findProduct = (id: string | undefined) => PRODUCTS.find(p => p.id === id);

/** The contact step every product ends with (before the summary). */
export function contactStep(p: Product): StepDef {
  return {
    id: 'datos', title: 'Tus datos', short: 'Datos',
    fields: [
      { kind: 'text', name: 'nombre', label: 'Nombre', required: true, autoComplete: 'given-name' },
      { kind: 'text', name: 'apellido', label: 'Apellido', required: true, autoComplete: 'family-name' },
      { kind: 'date', name: 'nacimiento', label: 'Fecha de nacimiento', autoComplete: 'bday',
        required: p.birthDate !== 'optional', note: p.birthDate === 'optional' ? '(opcional)' : '(afecta el precio)',
        validate: v => {
          if (!str(v)) return undefined;
          const age = (Date.now() - new Date(str(v)).getTime()) / 31557600000;
          return age < 16 || age > 100 ? 'Revisá la fecha de nacimiento.' : undefined;
        } },
      { kind: 'phone', name: 'celular', label: 'Celular', required: true, placeholder: '381 555 1234',
        validate: digits(8, 11, 'el número (código de área sin 0 y número sin 15)') },
      { kind: 'email', name: 'email', label: 'Email', required: true, autoComplete: 'email' },
      { kind: 'text', name: 'localidad', label: 'Localidad', required: true, autoComplete: 'address-level2', placeholder: 'San Miguel de Tucumán' },
      { kind: 'textarea', name: 'comentarios', label: 'Comentarios', note: '(opcional)', full: true,
        placeholder: 'Contanos si ya tenés seguro, con qué compañía, o cualquier detalle que sume.' },
    ],
  };
}

/** The five ramos shown on the home page, each linking to its first product. */
export const RAMOS = [
  { title: 'Flotas, autos y motos', text: 'Responsabilidad civil, terceros completos y todo riesgo para particulares y empresas.', icon: 'car', to: 'auto' },
  { title: 'Seguros de retiro y vida', text: 'Protección para tu familia y ahorro planificado para el futuro.', icon: 'heart', to: 'vida' },
  { title: 'Hogar y comercio', text: 'Incendio, robo, cristales, electrodomésticos y responsabilidad civil.', icon: 'home', to: 'hogar' },
  { title: 'Prepagas y ART', text: 'Planes de salud para tu familia y riesgos del trabajo para tu empresa.', icon: 'med', to: 'prepaga' },
  { title: 'Seguros de viajes', text: 'Asistencia médica, equipaje y cancelación, en el país y en el exterior.', icon: 'plane', to: 'viaje' },
] as const;
