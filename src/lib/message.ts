import type { Product, StepDef, Values } from '../data/types';
import { displayLabel, displayValue } from './fields';

/** The contact step's free-text field, sent at the end under its own heading. */
const COMMENTS = 'comentarios';

/** The quote request as plain text, formatted for WhatsApp (*bold*). No prices: Eric replies with the real quote. */
export function buildMessage(product: Product, steps: StepDef[], values: Values): string {
  const lines = [`Hola Eric, quiero cotizar un seguro de *${product.noun}*.`];
  for (const step of steps) {
    const rows = step.fields
      .filter(f => f.name !== COMMENTS)
      .map(f => [displayLabel(f, values), displayValue(f, values)] as const)
      .filter(([, v]) => v)
      .map(([l, v]) => `• ${l}: ${v}`);
    if (rows.length) lines.push('', `*${step.summaryTitle ?? step.title}*`, ...rows);
  }
  const comments = steps.flatMap(s => s.fields).filter(f => f.name === COMMENTS).map(f => displayValue(f, values)).filter(Boolean);
  if (comments.length) lines.push('', '*Comentarios*', ...comments);
  lines.push('', 'Enviado desde el cotizador web.');
  return lines.join('\n');
}
