import type { FieldDef, Values } from '../data/types';
import { PROVINCES, TUCUMAN_LOCALITIES } from '../data/locations';
import { type Errors, maxLength, phonePrefixKey, postalKeys, selectOptions, str } from '../lib/fields';
import { PlanCard } from './PlanCard';
import { SearchSelect } from './SearchSelect';
import s from './Field.module.css';

interface Props {
  field: FieldDef;
  values: Values;
  errors: Errors;
  set: (key: string, value: string | string[]) => void;
}

const fid = (key: string) => `f-${key}`;
const eid = (key: string) => `f-${key}-err`;

function ErrorText({ k, errors }: { k: string; errors: Errors }) {
  return errors[k] ? <p id={eid(k)} className={s.error}>{errors[k]}</p> : null;
}

function Label({ htmlFor, field, id }: { htmlFor?: string; field: FieldDef; id?: string }) {
  return (
    <label className={s.label} htmlFor={htmlFor} id={id}>
      {field.label}
      {field.required && <span className={s.req} aria-hidden="true"> *</span>}
      {field.note && <span className={s.note}> {field.note}</span>}
    </label>
  );
}

/** Renders one configured field with its label, control and error message. */
export function Field({ field: f, values, errors, set }: Props) {
  const v = values[f.name];
  const err = errors[f.name];
  const aria = { 'aria-invalid': err ? true : undefined, 'aria-describedby': err ? eid(f.name) : undefined, 'aria-required': f.required || undefined };
  const wrap = `${s.field} ${f.full || f.kind === 'plans' || f.kind === 'postal' || f.kind === 'textarea' ? s.full : ''}`;

  switch (f.kind) {
    case 'toggle':
      return (
        <fieldset className={wrap} aria-describedby={err ? eid(f.name) : undefined}>
          <legend className={s.label}>{f.label}</legend>
          <div className={s.seg}>
            {f.options.map(o => (
              <label key={o} className={s.segItem}>
                {/* Every toggle is optional: clicking the chosen option again clears it. */}
                <input type="radio" name={fid(f.name)} value={o} checked={v === o} onChange={() => set(f.name, o)}
                  onClick={() => { if (v === o) set(f.name, ''); }} />
                <span>{o}</span>
              </label>
            ))}
          </div>
          <ErrorText k={f.name} errors={errors} />
        </fieldset>
      );

    case 'plans': {
      const selected = Array.isArray(v) ? v : [];
      return (
        <fieldset className={wrap} id={fid(f.name)} tabIndex={-1} aria-describedby={err ? eid(f.name) : undefined}>
          <legend className={s.label}>Podés marcar más de una opción. Si no sabés cuál, dejalo en blanco y Eric te asesora.{f.required && <span className={s.req} aria-hidden="true"> *</span>}</legend>
          <div className={s.plans}>
            {f.options.map(o => (
              <PlanCard key={o.value} name={f.name} value={o.value} description={o.description}
                checked={selected.includes(o.value)}
                describedBy={err ? eid(f.name) : undefined}
                onToggle={on => set(f.name, on ? [...selected, o.value] : selected.filter(x => x !== o.value))} />
            ))}
          </div>
          <ErrorText k={f.name} errors={errors} />
        </fieldset>
      );
    }

    case 'select': {
      const blockedBy = (f.dependsOn ?? []).find(d => !str(values[d]));
      return (
        <div className={wrap}>
          <Label htmlFor={fid(f.name)} field={f} />
          <SearchSelect id={fid(f.name)} value={str(v)} options={selectOptions(f, values)} allowCustom={f.allowCustom}
            placeholder={blockedBy ? 'Completá el campo anterior' : f.placeholder ?? 'Buscá o elegí una opción'}
            disabled={!!blockedBy} invalid={!!err} describedBy={aria['aria-describedby']}
            onChange={x => set(f.name, x)} />
          <ErrorText k={f.name} errors={errors} />
        </div>
      );
    }

    case 'phone': {
      const pk = phonePrefixKey(f.name);
      return (
        <div className={wrap}>
          <Label htmlFor={fid(f.name)} field={f} />
          <div className={s.phone}>
            <input className={`input ${s.prefix}`} aria-label="Prefijo del país" inputMode="tel" autoComplete="tel-country-code" maxLength={5}
              value={str(values[pk]) || ''} onChange={e => set(pk, e.target.value)} />
            <input id={fid(f.name)} className="input" type="tel" inputMode="tel" autoComplete="tel-national" maxLength={maxLength(f)}
              placeholder={f.placeholder} value={str(v)} onChange={e => set(f.name, e.target.value)} {...aria} />
          </div>
          <p className={s.help}>Código de área sin 0 y número sin 15.</p>
          <ErrorText k={f.name} errors={errors} />
        </div>
      );
    }

    case 'postal': {
      const k = postalKeys(f.name);
      const unknown = values[k.unknown] === '1';
      const province = str(values[k.province]);
      if (!unknown) {
        return (
          <div className={wrap}>
            <Label htmlFor={fid(f.name)} field={f} />
            <div className={s.postal}>
              <input id={fid(f.name)} className={`input ${s.cp}`} inputMode="text" autoComplete="postal-code" placeholder="Ej.: 4000"
                maxLength={8} value={str(v)} onChange={e => set(f.name, e.target.value.toUpperCase())} {...aria} />
              <button type="button" className={s.link} onClick={() => set(k.unknown, '1')}>No sé mi código</button>
              <div className={s.postalError}><ErrorText k={f.name} errors={errors} /></div>
            </div>
          </div>
        );
      }
      const provErr = errors[k.province];
      const locErr = errors[k.locality];
      return (
        <fieldset className={`${wrap} ${s.postalGroup}`}>
          <legend className={s.label}>¿Dónde está?</legend>
          <div className={s.grid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={fid(k.province)}>Provincia{f.required && <span className={s.req} aria-hidden="true"> *</span>}</label>
              <SearchSelect id={fid(k.province)} value={province} options={PROVINCES} placeholder="Buscá tu provincia"
                invalid={!!provErr} describedBy={provErr ? eid(k.province) : undefined}
                onChange={x => { set(k.province, x); if (x !== province) set(k.locality, ''); }} />
              <ErrorText k={k.province} errors={errors} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={fid(k.locality)}>Localidad{f.required && <span className={s.req} aria-hidden="true"> *</span>}</label>
              {province === 'Tucumán' ? (
                <SearchSelect id={fid(k.locality)} value={str(values[k.locality])} options={TUCUMAN_LOCALITIES} allowCustom
                  placeholder="Buscá tu localidad" invalid={!!locErr} describedBy={locErr ? eid(k.locality) : undefined}
                  onChange={x => set(k.locality, x)} />
              ) : (
                <input id={fid(k.locality)} className="input" autoComplete="address-level2" maxLength={120} value={str(values[k.locality])}
                  aria-invalid={locErr ? true : undefined} aria-describedby={locErr ? eid(k.locality) : undefined}
                  onChange={e => set(k.locality, e.target.value)} />
              )}
              <ErrorText k={k.locality} errors={errors} />
            </div>
          </div>
          <button type="button" className={s.link} onClick={() => set(k.unknown, '')}>Prefiero ingresar el código postal</button>
        </fieldset>
      );
    }

    case 'textarea':
      return (
        <div className={wrap}>
          <Label htmlFor={fid(f.name)} field={f} />
          <textarea id={fid(f.name)} className="input" placeholder={f.placeholder} maxLength={maxLength(f)} value={typeof v === 'string' ? v : ''}
            onChange={e => set(f.name, f.uppercase ? e.target.value.toUpperCase() : e.target.value)} {...aria} />
          <ErrorText k={f.name} errors={errors} />
        </div>
      );

    default: {
      const type = f.kind === 'number' ? 'text' : f.kind;
      const inputMode = f.kind === 'number' ? 'numeric' : f.kind === 'email' ? 'email' : f.inputMode;
      return (
        <div className={wrap}>
          <Label htmlFor={fid(f.name)} field={f} />
          <input id={fid(f.name)} className="input" type={type} inputMode={inputMode} autoComplete={f.autoComplete} maxLength={maxLength(f)}
            placeholder={f.placeholder} value={typeof v === 'string' ? v : ''}
            onChange={e => set(f.name, f.kind === 'text' && f.uppercase ? e.target.value.toUpperCase() : e.target.value)} {...aria} />
          <ErrorText k={f.name} errors={errors} />
        </div>
      );
    }
  }
}

/** DOM id of the control for a state key (used to focus the first error). */
export const fieldDomId = fid;
