import { useRef } from 'react';
import { Icon } from './Icon';
import s from './Stepper.module.css';

interface Props {
  steps: { id: string; title: string; short?: string }[];
  current: number;
  /** Highest step the user may jump to (steps already validated + the current one). */
  reachable: number;
  onSelect: (index: number) => void;
}

/**
 * Numbered steps. Reached steps are buttons; ←/→ move focus between them (roving tabindex), Enter/Space opens one.
 */
export function Stepper({ steps, current, reachable, onSelect }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: reachable };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = Math.max(0, Math.min(reachable, keys[e.key]));
    refs.current[next]?.focus();
  };

  return (
    <nav aria-label="Pasos de la cotización">
      <ol className={s.list}>
        {steps.map((step, i) => {
          const state = i < current ? 'done' : i === current ? 'current' : 'todo';
          const enabled = i <= reachable;
          return (
            <li key={step.id} className={`${s.item} ${s[state] ?? ''}`}>
              <button
                ref={el => { refs.current[i] = el; }}
                type="button"
                className={s.step}
                disabled={!enabled}
                tabIndex={i === current ? 0 : -1}
                aria-current={i === current ? 'step' : undefined}
                onClick={() => onSelect(i)}
                onKeyDown={e => onKeyDown(e, i)}
              >
                <span className={s.num} aria-hidden="true">{state === 'done' ? <Icon name="tick" size={16} strokeWidth={3} /> : i + 1}</span>
                <span className={s.label}>
                  <span className="sr-only">Paso {i + 1}: </span>
                  <span className={s.long}>{step.title}</span>
                  <span className={s.short} aria-hidden="true">{step.short ?? step.title}</span>
                  {state === 'done' && <span className="sr-only"> (completo)</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
