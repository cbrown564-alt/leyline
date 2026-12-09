import { useCallback, useSyncExternalStore } from 'react';

/** Media queries the layout scripts share with the stylesheets. Keep the widths in step with the CSS. */
export const NARROW = '(max-width:820px)';   // the poster turns portrait
export const PHONE = '(max-width:600px)';    // comparators show phone screenshots
export const CALM = '(prefers-reduced-motion:reduce)';

/** Whether a media query matches, kept up to date. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback((onChange: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
