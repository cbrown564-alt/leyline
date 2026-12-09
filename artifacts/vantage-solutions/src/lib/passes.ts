// The page's measuring loop. Fitted headlines, the paste-up of the sheets and the torn-edge
// comparators are all pure functions of the layout and the scroll position, so they are
// recomputed in "passes" rather than animated:
//
//   layout passes run when the layout may have changed: when a pass is added (on mount),
//                 on resize, when fonts arrive, and when the window finishes loading;
//   scroll passes run after every layout run, and once per frame while the page scrolls.
//
// Passes run in `order`, lowest first, because later ones measure what earlier ones set
// (a headline is fitted before its sheet is measured, a sheet is placed before its tear sweeps).
// One set of window listeners serves every pass, and is removed with the last of them.

export const ORDER = { fit: 0, tiles: 1, stick: 2, paste: 3, tear: 4 } as const;

type Pass = { run: () => void; order: number };

const layoutPasses: Pass[] = [];
const scrollPasses: Pass[] = [];
let frame = 0;
let resizeTimer = 0;
let queued = false;
let stopListening: (() => void) | null = null;

function runScroll() {
  cancelAnimationFrame(frame);
  frame = 0;
  for (const pass of [...scrollPasses]) pass.run();
}

/** Run every layout pass, then every scroll pass, now. */
export function runLayout() {
  queued = false;
  for (const pass of [...layoutPasses]) pass.run();
  runScroll();
}

/** Run the passes once before the next paint, however many callers ask. */
export function requestLayout() {
  if (queued) return;
  queued = true;
  queueMicrotask(() => { if (queued) runLayout(); });
}

function listen() {
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(runScroll); };
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = window.setTimeout(runLayout, 60); };
  let live = true;
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('load', runLayout);
  document.fonts?.addEventListener('loadingdone', runLayout);
  document.fonts?.ready.then(() => { if (live) runLayout(); });
  return () => {
    live = false;
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('load', runLayout);
    document.fonts?.removeEventListener('loadingdone', runLayout);
    cancelAnimationFrame(frame);
    clearTimeout(resizeTimer);
    frame = 0;
  };
}

function add(list: Pass[], run: () => void, order: number) {
  const pass = { run, order };
  list.push(pass);
  list.sort((a, b) => a.order - b.order);
  stopListening ??= listen();
  requestLayout();
  return () => {
    list.splice(list.indexOf(pass), 1);
    if (!layoutPasses.length && !scrollPasses.length) { stopListening?.(); stopListening = null; }
  };
}

/** Add a layout pass. Returns the function that removes it. */
export const addLayoutPass = (run: () => void, order: number) => add(layoutPasses, run, order);
/** Add a scroll pass. Returns the function that removes it. */
export const addScrollPass = (run: () => void, order: number) => add(scrollPasses, run, order);
