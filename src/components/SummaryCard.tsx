import type { StepDef, Values } from '../data/types';
import { displayLabel, displayValue } from '../lib/fields';
import { Icon } from './Icon';
import s from './SummaryCard.module.css';

/** Everything the user entered, grouped by step, each block with an "Editar" button. */
export function SummaryCard({ steps, values, onEdit }: { steps: StepDef[]; values: Values; onEdit: (stepIndex: number) => void }) {
  return (
    <div className={s.card}>
      {steps.map((step, i) => {
        const rows = step.fields
          .map(f => ({ key: f.name, label: displayLabel(f, values), value: displayValue(f, values) }))
          .filter(r => r.value);
        return (
          <section key={step.id} className={s.block} aria-labelledby={`sum-${step.id}`}>
            <header className={s.head}>
              <h3 id={`sum-${step.id}`}>{step.summaryTitle ?? step.title}</h3>
              <button type="button" className={`btn btn-ghost btn-sm ${s.edit}`} onClick={() => onEdit(i)} aria-label={`Editar ${(step.summaryTitle ?? step.title).toLowerCase()}`}>
                <Icon name="edit" size={18} />Editar
              </button>
            </header>
            {rows.length ? (
              <dl className={s.rows}>
                {rows.map(r => (
                  <div key={r.key}><dt>{r.label}</dt><dd>{r.value}</dd></div>
                ))}
              </dl>
            ) : <p className={s.empty}>Sin completar (es opcional).</p>}
          </section>
        );
      })}
    </div>
  );
}
