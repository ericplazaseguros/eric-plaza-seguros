import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Icon } from './Icon';
import s from './SearchSelect.module.css';

const norm = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

interface Props {
  id: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  /** Accept a typed value that is not in the list. */
  allowCustom?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
  autoComplete?: string;
}

/**
 * Searchable select following the ARIA combobox pattern:
 * type to filter (accents ignored), ↑/↓ to move, Enter to choose, Esc to close.
 */
export function SearchSelect({ id, value, options, onChange, placeholder, allowCustom, disabled, invalid, describedBy, autoComplete = 'off' }: Props) {
  const listId = useId();
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(false);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => { if (!open) setQuery(value); }, [value, open]);

  const matches = useMemo(() => {
    const q = norm(query);
    if (!typed || !q) return options;
    const starts = options.filter(o => norm(o).startsWith(q));
    const contains = options.filter(o => !norm(o).startsWith(q) && norm(o).includes(q));
    return [...starts, ...contains];
  }, [options, query, typed]);

  const exact = options.find(o => norm(o) === norm(query));
  const custom = allowCustom && typed && query.trim() && !exact ? query.trim() : '';
  const items = custom ? [...matches, custom] : matches;

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const openList = () => {
    if (disabled) return;
    setOpen(true);
    setActive(Math.max(0, items.indexOf(value)));
  };

  const choose = (v: string) => {
    onChange(v);
    setQuery(v);
    setTyped(false);
    setOpen(false);
  };

  /** On blur: keep an exact match, a custom value, or go back to the last valid value. */
  const commit = () => {
    setOpen(false);
    setTyped(false);
    if (!query.trim()) { if (value) onChange(''); return; }
    if (exact) { if (exact !== value) onChange(exact); setQuery(exact); return; }
    if (allowCustom) { if (query.trim() !== value) onChange(query.trim()); return; }
    setQuery(value);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) openList(); else setActive(a => Math.min(a + 1, items.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!open) openList(); else setActive(a => Math.max(a - 1, 0));
        break;
      case 'Home': if (open) { e.preventDefault(); setActive(0); } break;
      case 'End': if (open) { e.preventDefault(); setActive(items.length - 1); } break;
      case 'Enter':
        if (open && items[active]) { e.preventDefault(); choose(items[active]); }
        break;
      case 'Escape':
        if (open) { e.preventDefault(); setOpen(false); setTyped(false); setQuery(value); }
        break;
    }
  };

  return (
    <div className={s.box}>
      <input
        id={id}
        className="input"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && items[active] ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        autoComplete={autoComplete}
        maxLength={120}
        placeholder={placeholder}
        disabled={disabled}
        value={query}
        onChange={e => { setQuery(e.target.value); setTyped(true); setOpen(true); setActive(0); }}
        onFocus={e => { e.target.select(); }}
        onClick={() => (open ? setOpen(false) : openList())}
        onBlur={commit}
        onKeyDown={onKeyDown}
      />
      <button type="button" className={s.toggle} tabIndex={-1} aria-hidden="true" disabled={disabled}
        onMouseDown={e => e.preventDefault()}
        onClick={() => { if (open) setOpen(false); else { document.getElementById(id)?.focus(); openList(); } }}>
        <Icon name="chevron" size={20} />
      </button>
      <ul id={listId} ref={listRef} role="listbox" className={s.list} hidden={!open} onMouseDown={e => e.preventDefault()}>
        {items.map((o, i) => {
          const isCustom = custom && i === items.length - 1;
          return (
            <li key={`${o}-${i}`} id={`${listId}-${i}`} data-i={i} role="option"
              aria-selected={o === value}
              className={`${s.option} ${i === active ? s.active : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(o)}>
              {isCustom ? <>Usar «<b>{o}</b>»</> : o}
              {o === value && <Icon name="tick" size={18} />}
            </li>
          );
        })}
        {!items.length && <li className={s.empty} role="presentation">Sin resultados</li>}
      </ul>
    </div>
  );
}
