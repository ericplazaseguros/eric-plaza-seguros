import type { FieldDef, StepDef, Values } from '../data/types';

export type Errors = Record<string, string>;

export const str = (v: Values[string] | undefined) => (typeof v === 'string' ? v.trim() : '');
const isEmpty = (v: Values[string] | undefined) => (Array.isArray(v) ? v.length === 0 : !str(v));

/** Keys a composite field stores besides its own name. */
export const postalKeys = (name: string) => ({ unknown: `${name}Desconoce`, province: `${name}Provincia`, locality: `${name}Localidad` });
export const phonePrefixKey = (name: string) => `${name}Prefijo`;

export const selectOptions = (f: Extract<FieldDef, { kind: 'select' }>, values: Values) =>
  typeof f.options === 'function' ? f.options(values) : f.options;

const CP_RE = /^(\d{4}|[A-Za-z]\d{4}[A-Za-z]{3})$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Errors for one field, keyed by the state key that should be marked red. */
export function validateField(f: FieldDef, values: Values): Errors {
  const v = values[f.name];
  const err = (msg: string, key = f.name): Errors => ({ [key]: msg });

  if (f.kind === 'postal') {
    const k = postalKeys(f.name);
    if (values[k.unknown] === '1') {
      const out: Errors = {};
      if (isEmpty(values[k.province])) out[k.province] = 'Elegí tu provincia.';
      if (isEmpty(values[k.locality])) out[k.locality] = 'Completá tu localidad.';
      return out;
    }
    if (isEmpty(v)) return f.required ? err('Completá tu código postal o tocá «No sé mi código».') : {};
    return CP_RE.test(str(v)) ? {} : err('Ingresá 4 números (ej.: 4000) o el CPA completo (ej.: T4000ABC).');
  }

  if (isEmpty(v)) {
    if (!f.required) return {};
    if (f.kind === 'plans') return err('Elegí al menos una opción.');
    if (f.kind === 'select' || f.kind === 'toggle') return err(`Elegí ${f.label.toLowerCase()}.`);
    return err(`Completá ${f.label.toLowerCase()}.`);
  }

  const s = str(v);
  switch (f.kind) {
    case 'number': {
      const n = Number(s.replace(',', '.'));
      if (!Number.isFinite(n)) return err('Ingresá un número.');
      if (f.min != null && n < f.min) return err(`El mínimo es ${f.min}.`);
      if (f.max != null && n > f.max) return err(`El máximo es ${f.max}.`);
      break;
    }
    case 'email':
      if (!EMAIL_RE.test(s)) return err('Revisá el email (ej.: nombre@gmail.com).');
      break;
    case 'select':
      if (!f.allowCustom && !selectOptions(f, values).includes(s)) return err('Elegí una opción de la lista.');
      break;
    case 'phone':
      if (!/^\+?\d{1,4}$/.test(str(values[phonePrefixKey(f.name)]) || '+54')) return err('Revisá el prefijo del país.');
      break;
  }
  const custom = f.validate?.(v as string | string[], values);
  return custom ? err(custom) : {};
}

export const validateStep = (step: StepDef, values: Values): Errors =>
  Object.assign({}, ...step.fields.map(f => validateField(f, values)));

/** Default values: segmented toggles start on their first option, phones on +54. */
export function initialValues(steps: StepDef[]): Values {
  const out: Values = {};
  for (const s of steps) for (const f of s.fields) {
    if (f.kind === 'toggle') out[f.name] = f.options[0];
    if (f.kind === 'plans') out[f.name] = [];
    if (f.kind === 'phone') out[phonePrefixKey(f.name)] = '+54';
  }
  return out;
}

const fmtDate = (iso: string) => iso.split('-').reverse().join('/');

/** Human-readable value of a field, '' when empty. Used by the summary and the WhatsApp message. */
export function displayValue(f: FieldDef, values: Values): string {
  const v = values[f.name];
  switch (f.kind) {
    case 'plans': return Array.isArray(v) ? v.join(', ') : '';
    case 'date': return str(v) ? fmtDate(str(v)) : '';
    case 'phone': return str(v) ? `${str(values[phonePrefixKey(f.name)]) || '+54'} ${str(v)}` : '';
    case 'postal': {
      const k = postalKeys(f.name);
      if (values[k.unknown] === '1') return [str(values[k.locality]), str(values[k.province])].filter(Boolean).join(', ');
      return str(v).toUpperCase();
    }
    default: return str(v);
  }
}

/** Label used in the summary and message ("Código postal" becomes "Ubicación" when the CP is unknown). */
export function displayLabel(f: FieldDef, values: Values) {
  if (f.kind === 'postal' && values[postalKeys(f.name).unknown] === '1') return 'Ubicación';
  return f.label;
}
