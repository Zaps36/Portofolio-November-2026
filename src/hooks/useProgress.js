import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'iso-portfolio:progress:v1';

const DEFAULT_STATE = {
  inspected: [], // object ids the visitor has opened
  unlocked: [0], // room indexes the visitor may enter
  currentRoom: 0,
  unlockAll: false, // free-exploration toggle
  sound: false, // muted by default
  seenIntro: false,
};

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      inspected: Array.isArray(parsed.inspected) ? parsed.inspected : [],
      unlocked: Array.isArray(parsed.unlocked) && parsed.unlocked.length ? parsed.unlocked : [0],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

/** Persistent progress state backed by localStorage. */
export function useProgress() {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or disabled: progress simply won't persist */
    }
  }, [state]);

  const reset = useCallback(() => setState({ ...DEFAULT_STATE, seenIntro: true }), []);

  return [state, setState, reset];
}
