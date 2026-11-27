import { useEffect, useState } from 'react';

const STORAGE_KEY = 'bp_v3_reduced_motion';

export function useReducedMotionPreference() {
  const [osPrefersReduced, setOsPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [manualOverride, setManualOverride] = useState<boolean | null>(() => {
    if (typeof window === 'undefined') return null;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
    return null;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setOsPrefersReduced(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const reducedMotion = manualOverride !== null ? manualOverride : osPrefersReduced;

  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.classList.add('bp-reduced-motion');
    } else {
      root.classList.remove('bp-reduced-motion');
    }
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    const next = !reducedMotion;
    setManualOverride(next);
    window.localStorage.setItem(STORAGE_KEY, String(next));
  };

  return {
    reducedMotion,
    osPrefersReduced,
    toggleReducedMotion,
  };
}
