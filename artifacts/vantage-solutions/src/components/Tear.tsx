import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { Comparator, ComparePair } from '@/content/types';
import { asset, Pic } from '@/components/Site';
import { CALM, PHONE, useMediaQuery } from '@/hooks/useMediaQuery';
import { addScrollPass, requestLayout, ORDER } from '@/lib/passes';
import { tornComparatorEdge } from '@/lib/print';

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** The torn-poster comparator: last season's sun-bleached page, ripped away to show the new one.

    - It sweeps in as it rises up the screen and rests part torn: a pure function of scroll.
    - A drag, a touch or the arrow keys take over until it has left the foot of the screen again.
      With a mouse the edge jumps to the pointer. On touch it follows only once the finger has
      moved sideways, so a vertical swipe still scrolls the page.
    - The control underneath is a real range input, so it works from the keyboard and is announced.
    - With several pairs there is a tab for each. On a phone a pair shows its phone screenshots,
      or failing that an upright slice of the wide ones.

    `shape` picks the frame: the default taped print, 'big' (as wide as the page allows) or
    'phone' (a handset bezel, for phone screenshots). `edge` picks the tear: comparators with
    different numbers tear differently, the same number always tears the same way. */
export function Tear({ comparator, shape, edge = 0 }: { comparator: Comparator; shape?: 'big' | 'phone'; edge?: number }) {
  const { pairs, nowLabel, sliderLabel, caption } = comparator;
  const isPhone = useMediaQuery(PHONE);
  const [chosen, setChosen] = useState(0);
  const [used, setUsed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  // Where the tear is. `user` is where the visitor left it (null: follow the scroll); `pos` and
  // `width` are what was last drawn; `drag` is a pointer that is down on the stage.
  const state = useRef({ user: null as number | null, pos: -1, width: 0, drag: null as { id: number; x: number; live: boolean } | null, warm: false });

  // The pair on show: the chosen tab if this screen offers it, otherwise the first that it does.
  const offered = pairs.filter(p => !p.only || (p.only === 'phone') === isPhone);
  const pair: ComparePair = offered.includes(pairs[chosen]) ? pairs[chosen] : offered[0] ?? pairs[0];
  const shots = (p: ComparePair) => (isPhone && p.phone) || p;
  const { before, after } = shots(pair);
  const crop = isPhone && shape !== 'phone' && !pair.phone ? pair.phoneCrop ?? '0 0' : '50% 0';
  const torn = useMemo(() => tornComparatorEdge(edge), [edge]);
  const others = useRef<string[]>([]);
  others.current = offered.flatMap(p => [shots(p).before.src, shots(p).after.src]);

  const draw = (p: number) => {
    const el = stage.current, input = range.current, s = state.current;
    if (!el || !input) return;
    const width = el.clientWidth;
    if (p === s.pos && width === s.width) return;
    s.pos = p; s.width = width;
    el.style.setProperty('--x', `${(p * width - 17).toFixed(1)}px`);
    const value = Math.round(p * 100);
    if (+input.value !== value) input.value = String(value);
    input.setAttribute('aria-valuetext', `${value} percent new`);
  };

  const sweep = () => {
    const el = stage.current, s = state.current;
    if (!el) return;
    const vh = window.innerHeight, g = clamp((vh * .96 - el.getBoundingClientRect().top) / (vh * .62), 0, 1);
    if (g <= 0 && !s.drag) s.user = null;
    if (g > 0 && !s.warm) { s.warm = true; others.current.forEach(src => { new Image().src = asset(src); }); }   // have the other tabs' pictures ready
    draw(s.user ?? (window.matchMedia(CALM).matches ? .5 : .06 + .5 * g * g * (3 - 2 * g)));
  };
  const latestSweep = useRef(sweep);
  latestSweep.current = sweep;

  useLayoutEffect(() => {
    const calm = window.matchMedia(CALM);
    const remove = addScrollPass(() => latestSweep.current(), ORDER.tear);
    calm.addEventListener('change', requestLayout);
    return () => { remove(); calm.removeEventListener('change', requestLayout); };
  }, []);

  // A new pair can change the frame's shape, so draw it afresh.
  useLayoutEffect(() => { state.current.pos = -1; latestSweep.current(); }, [pair, isPhone]);

  const at = (e: PointerEvent) => {
    const el = stage.current!;
    return (e.clientX - el.getBoundingClientRect().left - el.clientLeft) / el.clientWidth;
  };
  const take = (p: number) => {
    state.current.user = clamp(p, .03, .97);
    setUsed(true);
    draw(state.current.user);
  };
  const capture = (e: PointerEvent) => { try { stage.current?.setPointerCapture(e.pointerId); } catch { /* the pointer has already gone */ } };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button) return;
    const drag = state.current.drag = { id: e.pointerId, x: e.clientX, live: e.pointerType === 'mouse' };
    if (drag.live) { capture(e); take(at(e)); range.current?.focus({ preventScroll: true }); e.preventDefault(); }
  };
  const onPointerMove = (e: PointerEvent) => {
    const drag = state.current.drag;
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.live) {
      if (Math.abs(e.clientX - drag.x) < 8) return;
      drag.live = true;
      capture(e);
    }
    take(at(e));
  };
  const onPointerEnd = () => { state.current.drag = null; };

  const tabbed = pairs.length > 1;
  const note = pair.note ?? caption;
  const className = ['tear', shape === 'big' && 'big', shape === 'big' && tabbed && 'tabs', shape === 'phone' && 'ph', used && 'used'].filter(Boolean).join(' ');

  return (
    <figure className={className}>
      <i className="tape" />
      <div
        ref={stage}
        className="stage"
        style={{ '--jo': torn.sheet, '--jl': torn.lip, '--op': crop, '--ar': pair.aspect } as CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <Pic className="now" picture={after} draggable={false} />
        <span className="lab n" aria-hidden="true">{nowLabel}</span>
        <input ref={range} type="range" min={0} max={100} defaultValue={50} aria-label={sliderLabel} onChange={e => take(+e.currentTarget.value / 100)} />
        <div className="rip">
          <i className="shade" /><i className="lip" />
          <div className="old"><div className="oldin"><Pic picture={before} draggable={false} /><span className="lab w" aria-hidden="true">Was</span></div></div>
          <span className="grab" aria-hidden="true">↔</span><span className="hint" aria-hidden="true">Drag to tear</span>
        </div>
      </div>
      <figcaption className="pg">
        {tabbed && <span className="vh">Pages to compare: </span>}
        {tabbed && pairs.map((p, i) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={p === pair}
            className={p.only === 'wide' ? 'tab-d' : p.only === 'phone' ? 'tab-m' : undefined}
            onClick={() => setChosen(i)}
          >{p.label}</button>
        ))}
        {note && <span className="how">{note}</span>}
      </figcaption>
    </figure>
  );
}
