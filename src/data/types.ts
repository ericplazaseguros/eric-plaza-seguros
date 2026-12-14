import type { IconName } from '../components/Icon';

export type Values = Record<string, string | string[]>;

interface BaseField {
  /** Key in the wizard state. Must be unique inside a product. */
  name: string;
  label: string;
  required?: boolean;
  /** Small grey text next to the label, e.g. "(afecta el precio)". */
  note?: string;
  placeholder?: string;
  /** Span both columns on wide screens. */
  full?: boolean;
  /** Extra rule; return an error message or undefined. */
  validate?: (value: string | string[], values: Values) => string | undefined;
}

export type FieldDef =
  | (BaseField & {
      kind: 'text' | 'number' | 'date' | 'email' | 'textarea';
      min?: number;
      max?: number;
      inputMode?: 'text' | 'numeric' | 'decimal' | 'email' | 'tel';
      autoComplete?: string;
    })
  | (BaseField & {
      /** Searchable select (combobox). */
      kind: 'select';
      options: string[] | ((values: Values) => string[]);
      /** Fields this one depends on: changing them clears this value. */
      dependsOn?: string[];
      /** Let the user keep a typed value that is not in the list. */
      allowCustom?: boolean;
    })
  | (BaseField & { kind: 'toggle'; options: string[] })
  | (BaseField & { kind: 'plans'; options: { value: string; description: string }[] })
  /** Código postal, with a "No sé mi código" fallback to Provincia + Localidad. */
  | (BaseField & { kind: 'postal' })
  /** Mobile number with an editable country prefix (+54 by default). */
  | (BaseField & { kind: 'phone' });

export interface StepDef {
  id: string;
  title: string;
  /** Short title for the stepper on small screens. */
  short?: string;
  /** Heading in the summary and the WhatsApp message (defaults to title). */
  summaryTitle?: string;
  fields: FieldDef[];
}

export interface Product {
  id: string;
  name: string;
  /** Used in "Cotizá tu seguro de …". */
  noun: string;
  icon: IconName;
  /** One of the five ramos. */
  group: string;
  steps: StepDef[];
  /** Whether the contact step asks the birth date as required. Default: required. */
  birthDate?: 'required' | 'optional';
}
