import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BUSINESS, waUrl } from '../data/business';
import { contactStep } from '../data/products';
import type { FieldDef, Product, StepDef, Values } from '../data/types';
import { type Errors, initialValues, postalKeys, sanitizeValues, str, validateStep } from '../lib/fields';
import { buildMessage } from '../lib/message';
import { useSessionState } from '../lib/useSessionState';
import { CompanyStrip } from './CompanyStrip';
import { Field, fieldDomId } from './Field';
import { Icon } from './Icon';
import { Stepper } from './Stepper';
import { SummaryCard } from './SummaryCard';
import s from './QuoteWizard.module.css';

interface WizardState { step: number; reached: number; values: Values }

const SUMMARY: StepDef = { id: 'resumen', title: 'Resumen y envío', short: 'Resumen', fields: [] };

/** Keys whose value must be cleared when `key` changes (cascading selects, transitively). */
function dependents(fields: FieldDef[], key: string): string[] {
  const direct = fields.filter(f => f.kind === 'select' && f.dependsOn?.includes(key)).map(f => f.name);
  return direct.flatMap(d => [d, ...dependents(fields, d)]);
}

export function QuoteWizard({ product }: { product: Product }) {
  const navigate = useNavigate();
  const formSteps = useMemo(() => [...product.steps, contactStep()], [product]);
  const steps = useMemo(() => [...formSteps, SUMMARY], [formSteps]);
  const allFields = useMemo(() => formSteps.flatMap(st => st.fields), [formSteps]);
  const contactIndex = formSteps.length - 1;
  const summaryIndex = steps.length - 1;

  const [state, setState] = useSessionState<WizardState>(
    `ep-cotizacion-${product.id}`,
    () => ({ step: 0, reached: 0, values: initialValues(formSteps) }),
    raw => {
      const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Record<keyof WizardState, unknown>>;
      const int = (x: unknown) => (typeof x === 'number' && Number.isInteger(x) ? x : 0);
      const reached = Math.min(Math.max(int(r.reached), 0), summaryIndex);
      return { step: Math.min(Math.max(int(r.step), 0), reached), reached, values: sanitizeValues(formSteps, r.values) };
    },
  );
  const { values } = state;
  const step = Math.min(state.step, summaryIndex);
  const current = steps[step];

  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Move focus to the step title on every step change (not on first load).
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    topRef.current?.scrollIntoView({ block: 'start' });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const set = (key: string, value: string | string[]) => {
    setState(prev => {
      const next = { ...prev.values, [key]: value };
      for (const d of dependents(allFields, key)) next[d] = '';
      return { ...prev, values: next };
    });
    setErrors(prev => {
      if (!(key in prev)) return prev;
      const { [key]: _removed, ...rest } = prev;
      return rest;
    });
    setNotice('');
  };

  const goTo = (target: number) => {
    setErrors({});
    setNotice('');
    setState(prev => {
      const v = { ...prev.values };
      // Prefill "Localidad" in Tus datos with the one chosen in the first step.
      if (target === contactIndex && !str(v.localidad)) {
        const cp = allFields.find(f => f.kind === 'postal');
        const loc = cp && str(v[postalKeys(cp.name).locality]);
        if (loc) v.localidad = loc;
      }
      return { step: target, reached: Math.max(prev.reached, target), values: v };
    });
  };

  /** Validates steps [from, to); on failure shows errors on the first bad step and returns false. */
  const validateRange = (from: number, to: number) => {
    for (let i = from; i < to; i++) {
      const errs = validateStep(steps[i], values);
      const keys = Object.keys(errs);
      if (keys.length) {
        if (i !== step) setState(prev => ({ ...prev, step: i }));
        setErrors(errs);
        setNotice(keys.length === 1 ? 'Revisá el campo marcado en rojo.' : `Revisá los ${keys.length} campos marcados en rojo.`);
        // Focus the first invalid control, in the order fields appear.
        requestAnimationFrame(() => {
          const el = document.getElementById(fieldDomId(keys[0]));
          el?.focus();
          el?.scrollIntoView({ block: 'center' });
        });
        return false;
      }
    }
    return true;
  };

  const next = () => { if (validateRange(step, step + 1)) goTo(step + 1); };
  const back = () => (step === 0 ? navigate('/', { state: { scrollTo: 'productos' } }) : goTo(step - 1));
  const select = (i: number) => {
    if (i === step) return;
    if (i < step || validateRange(step, i)) goTo(i);
  };

  const message = useMemo(() => buildMessage(product, formSteps, values), [product, formSteps, values]);
  const [copied, setCopied] = useState<'' | 'ok' | 'fail'>('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied('ok'); }
    catch { setCopied('fail'); }
    setTimeout(() => setCopied(''), 2500);
  };
  const [sent, setSent] = useState(false);
  const restart = () => {
    setState({ step: 0, reached: 0, values: initialValues(formSteps) });
    setErrors({});
    setSent(false);
  };

  const title = product.id === 'art' ? 'Cotizá tu ART' : `Cotizá tu seguro de ${product.noun}`;

  return (
    <div className={s.page}>
      <div className="wrap" ref={topRef}>
        <button type="button" className={`btn btn-ghost btn-sm ${s.back}`} onClick={back}>
          <Icon name="back" size={20} />Atrás
        </button>

        <div className={s.head}>
          <span className={s.bigIcon}><Icon name={product.icon} size={40} /></span>
          <div>
            <p className={s.product}>{title}</p>
            <h1 ref={headingRef} tabIndex={-1} className={s.stepTitle}>
              <span className="sr-only">Paso {step + 1} de {steps.length}: </span>{current.title}
            </h1>
          </div>
        </div>

        <div className={s.stepper}>
          <Stepper steps={steps} current={step} reachable={Math.min(state.reached, summaryIndex)} onSelect={select} />
        </div>

        <form className={s.card} noValidate onSubmit={e => { e.preventDefault(); if (step < summaryIndex) next(); }}>
          {notice && <p className={s.alert} role="alert">{notice}</p>}

          {step < summaryIndex ? (
            <>
              <p className={s.legend}>
                <Icon name="info" size={20} />
                {current.fields.some(f => f.required) ? (
                  <span>Solo son obligatorios los campos con <span className={s.req} aria-hidden="true">*</span><span className="sr-only">asterisco</span>: <b>nombre, apellido y celular</b>. Todos los demás datos son opcionales.</span>
                ) : (
                  <span><b>Todos los datos de este paso son opcionales.</b> Completá los que tengas a mano: cuantos más datos, más precisa la cotización.</span>
                )}
              </p>
              <div className={s.grid}>
                {current.fields.map(f => <Field key={f.name} field={f} values={values} errors={errors} set={set} />)}
              </div>
              {step === contactIndex && (
                <p className={s.privacy}>Tus datos se usan solo para preparar tu cotización. No se guardan en este sitio: viajan únicamente en el mensaje de WhatsApp que vos enviás.</p>
              )}
              <div className={s.nav}>
                <button type="button" className="btn btn-ghost" onClick={back}>
                  <Icon name="back" size={20} />{step === 0 ? 'Volver' : 'Anterior'}
                </button>
                <button type="submit" className="btn btn-primary">
                  {step === summaryIndex - 1 ? 'Ver resumen' : 'Continuar'}<Icon name="next" size={20} />
                </button>
              </div>
            </>
          ) : (
            <>
              <p className={s.lead}>Revisá que todo esté bien. Eric te responde por WhatsApp con la cotización real de cada compañía.</p>
              <SummaryCard steps={formSteps} values={values} onEdit={i => goTo(i)} />
              <div className={s.send}>
                <a className={`btn btn-wa ${s.wa}`} href={waUrl(message)} target="_blank" rel="noopener"
                  onClick={e => {
                    if (!validateRange(0, summaryIndex)) { e.preventDefault(); return; }
                    setSent(true);
                  }}>
                  <Icon name="wa" size={24} />Enviar cotización por WhatsApp
                </a>
                <button type="button" className="btn btn-soft" onClick={copy}>
                  <Icon name="copy" size={20} />{copied === 'ok' ? '¡Copiado!' : copied === 'fail' ? 'No se pudo copiar' : 'Copiar pedido'}
                </button>
              </div>
              <p className="sr-only" aria-live="polite">{copied === 'ok' ? 'Pedido copiado al portapapeles.' : ''}</p>
              {sent && (
                <div className={s.ok} role="status">
                  Se abrió WhatsApp con tu pedido. Tocá <b>enviar</b> en el chat para que le llegue a Eric.
                  Si no se abrió, escribí al {BUSINESS.phoneDisplay} o usá «Copiar pedido».
                  <button type="button" className={s.link} onClick={restart}>Empezar otra cotización</button>
                </div>
              )}
            </>
          )}
        </form>

        <div className={s.companies}>
          <CompanyStrip tone="dark" label="Estás cotizando con estas compañías" />
        </div>
      </div>
    </div>
  );
}
