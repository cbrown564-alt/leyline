import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import { drawPlates } from '@/lib/print';
import { runLayout } from '@/lib/passes';

export function usePageTitle(title: string) {
  useEffect(() => { document.title = title; }, [title]);
}

/** Put a class on <html> while the page is mounted, for the few rules that live above the page
    root: the wall colour behind everything, smooth scrolling, the offset for the fixed top bar. */
export function useDocumentClass(name: string) {
  useLayoutEffect(() => {
    document.documentElement.classList.add(name);
    return () => document.documentElement.classList.remove(name);
  }, [name]);
}

/** Draw the print plates and hand them to the stylesheet as --ht-sun, --ht-lin and --burst on the
    page root. See drawPlates for `sunCore`. */
export function usePlates(root: RefObject<HTMLElement | null>, sunCore: number) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const plates = drawPlates(sunCore);
    el.style.setProperty('--ht-sun', plates.sun);
    el.style.setProperty('--ht-lin', plates.ramp);
    el.style.setProperty('--burst', plates.burst);
  }, [root, sunCore]);
}

const DISPLAY_FACES = ['400 1em Anton', '900 1em Archivo'];
const facesReady = () => { try { return DISPLAY_FACES.every(f => document.fonts.check(f)); } catch { return true; } };

/** True until the display faces are in, or 1.2 s have passed, whichever is first. The page root
    takes the class `hold` meanwhile, which keeps the opening animation waiting so the name never
    prints in a fallback face. `sample` is the text the faces are wanted for. */
export function useFontHold(sample: string): boolean {
  const [hold, setHold] = useState(() => !facesReady());
  useEffect(() => {
    if (!hold) return;
    let live = true;
    const go = () => {
      if (!live) return;
      live = false;
      runLayout();          // refit the headlines in the real faces before they show
      setHold(false);
    };
    const timer = window.setTimeout(go, 1200);
    try { Promise.all(DISPLAY_FACES.map(f => document.fonts.load(f, sample))).then(go, go); } catch { go(); }
    return () => { live = false; clearTimeout(timer); };
  }, [hold, sample]);
  return hold;
}
