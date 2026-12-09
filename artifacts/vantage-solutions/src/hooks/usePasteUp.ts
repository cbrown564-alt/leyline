import { useLayoutEffect, type RefObject } from 'react';
import { addLayoutPass, addScrollPass, requestLayout, ORDER } from '@/lib/passes';
import { tornSheetEdge } from '@/lib/print';
import { CALM, NARROW } from '@/hooks/useMediaQuery';

const SLUG = 38;   // height of the fixed top bar, --slug in the stylesheet
/** Where the wall is wider than the sheets, each is pasted a little off the last. */
const OFFSETS = [0, -.55, .5, -.35, .6, -.5, .4, -.6, .1];

/** The paste-up of the homepage: every .sheet inside `wall` sticks under the top bar and the next
    one is pasted over it as the page scrolls. All of it is a pure function of the layout and the
    scroll position, written to the sheets as custom properties and two classes:

      --torn   the sheet's rough-cut edges (seeded by its place on the wall)
      --stick  where it sticks; a sheet taller than the screen sticks when its foot reaches the foot
      --dx     its sideways offset on a wide wall
      .loose   on a narrow screen, a sheet longer than the screen is not held at all
      --in     how far it has still to travel (1 → 0); it arrives askew and squares up
      --cov    how far the next sheet has covered it (0 → 1); it falls into shadow
      .under   buried two deep, so not painted */
export function usePasteUp(wall: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = wall.current;
    if (!el) return;
    const sheets = () => Array.from(el.querySelectorAll<HTMLElement>('.sheet'));
    const narrow = window.matchMedia(NARROW), calm = window.matchMedia(CALM);

    sheets().forEach((s, i) => s.querySelector<HTMLElement>('.paper')?.style.setProperty('--torn', tornSheetEdge(i)));

    const stick = () => {
      const vh = window.innerHeight, all = sheets();
      all.forEach(s => {
        const over = s.offsetHeight - (vh - SLUG);
        s.classList.toggle('loose', narrow.matches && over > 2);
        s.style.setProperty('--stick', `${Math.min(SLUG, vh - s.offsetHeight)}px`);
      });
      const width = el.clientWidth;
      all.forEach((s, i) => s.style.setProperty('--dx', `${(Math.max(0, (width - s.offsetWidth) / 2 - 10) * (OFFSETS[i] || 0)).toFixed(1)}px`));
    };

    const paste = () => {
      const all = sheets(), span = Math.max(1, window.innerHeight - SLUG), tops = all.map(s => s.getBoundingClientRect().top);
      const travel = (top: number) => Math.max(0, Math.min(1, (top - SLUG) / span));
      all.forEach((s, i) => {
        s.style.setProperty('--in', calm.matches ? '0' : travel(tops[i]).toFixed(3));
        s.style.setProperty('--cov', i < all.length - 1 && !s.classList.contains('loose') ? (1 - travel(tops[i + 1])).toFixed(3) : '0');
        s.classList.toggle('under', i + 2 < all.length && tops[i + 2] <= SLUG + 1);
      });
    };

    const removeStick = addLayoutPass(stick, ORDER.stick);
    const removePaste = addScrollPass(paste, ORDER.paste);
    calm.addEventListener('change', requestLayout);
    return () => { removeStick(); removePaste(); calm.removeEventListener('change', requestLayout); };
  }, [wall]);
}
