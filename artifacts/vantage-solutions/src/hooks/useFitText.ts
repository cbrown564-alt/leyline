import { useLayoutEffect, type RefObject } from 'react';
import { addLayoutPass, ORDER } from '@/lib/passes';

/** Fit each line marked [data-fit] to the width of its column, like a hand-set festival bill.
    The line's first child is measured at 100px and the font size scaled to suit, up to an optional
    ceiling: data-max in px, or data-maxvh as a share of the window height. Use <Fit> to mark a line. */
export function useFitText(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => addLayoutPass(() => {
    root.current?.querySelectorAll<HTMLElement>('[data-fit]').forEach(el => {
      const inner = el.firstElementChild as HTMLElement | null;
      if (!inner || !el.clientWidth) return;          // hidden at this width
      el.style.fontSize = '100px';
      const w = inner.offsetWidth;
      if (!w) return;
      let size = 100 * el.clientWidth / w;
      if (el.dataset.maxvh) size = Math.min(size, window.innerHeight * parseFloat(el.dataset.maxvh) / .80);
      if (el.dataset.max) size = Math.min(size, parseFloat(el.dataset.max));
      el.style.fontSize = `${size.toFixed(2)}px`;
    });
  }, ORDER.fit), [root]);
}
