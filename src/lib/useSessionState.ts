import { useEffect, useState } from 'react';

/** useState that survives navigation and reloads within the tab (sessionStorage). */
export function useSessionState<T>(key: string, initial: () => T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) return JSON.parse(raw) as T;
    } catch { /* storage blocked or corrupt: start fresh */ }
    return initial();
  });
  useEffect(() => {
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch { /* ignore */ }
  }, [key, state]);
  return [state, setState] as const;
}
