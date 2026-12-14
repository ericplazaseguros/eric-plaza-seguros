import { useEffect, useState } from 'react';

/**
 * useState that survives navigation and reloads within the tab (sessionStorage).
 * `revive` turns whatever was stored (possibly stale, edited or corrupt) into a valid state.
 */
export function useSessionState<T>(key: string, initial: () => T, revive: (raw: unknown) => T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) return revive(JSON.parse(raw));
    } catch { /* storage blocked or corrupt JSON: start fresh */ }
    return initial();
  });
  useEffect(() => {
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch { /* storage full or blocked: keep working in memory */ }
  }, [key, state]);
  return [state, setState] as const;
}
