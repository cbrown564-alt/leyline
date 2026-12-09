import { useCallback, useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from 'react';

/** The hero's flood: hover, focus or tap an act on the bill and its inks take over the poster.

    The bill is set so tight that neighbouring acts' boxes overlap, so the flood must never depend
    on leaving one act. It holds while the pointer moves between acts and changes once, straight
    from one act's inks to the next; it lets go only a moment after the pointer has left the whole
    bill, and entering another act cancels that. (The stylesheet does the other half: every act
    always has its own paint layer, so dimming never changes which of two overlapping acts is on top.)

    On touch the first tap floods the poster and pins it; the second follows the link. */
export function useFlood<Act extends string>() {
  const [act, setAct] = useState<Act | null>(null);
  const pinned = useRef<Act | null>(null);
  const touch = useRef(false);
  const timer = useRef(0);

  const set = useCallback((next: Act | null) => { clearTimeout(timer.current); setAct(next); }, []);
  const release = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(pinned.current), 180);
  }, [set]);

  useEffect(() => {
    // A tap anywhere off the bill lets a pinned flood go.
    const onDown = (e: Event) => {
      if (pinned.current && !(e.target as Element).closest?.('.bill a[data-act]')) { pinned.current = null; set(null); }
    };
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('pointerdown', onDown); clearTimeout(timer.current); };
  }, [set]);

  /** Props for the element that holds every act: the flood lets go when the pointer leaves it. */
  const billProps = {
    onPointerLeave: (e: PointerEvent) => { if (e.pointerType === 'mouse') release(); },
  };

  /** Props for one act's link. */
  const actProps = (id: Act) => ({
    'data-act': id,
    onPointerEnter: (e: PointerEvent) => { if (e.pointerType === 'mouse') set(id); },
    onFocus: (_: FocusEvent) => set(id),
    onBlur: (_: FocusEvent) => release(),
    onPointerDown: (e: PointerEvent) => { touch.current = e.pointerType !== 'mouse'; },
    onClick: (e: MouseEvent) => {
      if (touch.current && pinned.current !== id) { e.preventDefault(); pinned.current = id; set(id); }
      else pinned.current = null;
    },
  });

  return { act, billProps, actProps };
}
