import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Kick, Sheet } from '@/components/home/Sheet';
import { Print } from '@/components/Zoom';
import { LIVE_EVENTS, type LiveDrawing } from '@/content/lineup';
import { addLayoutPass, ORDER } from '@/lib/passes';

// Line drawings, in the colour of their row. The rink is one drawing; the others are one tile
// (110 units high) repeated along the row.
const TILES: Record<Exclude<LiveDrawing, 'rink'>, { width: number; shapes: ReactNode }> = {
  stalls: { width: 112, shapes: <path d="M8 46l12-34h66l12 34M8 46h90M16 46v60M90 46v60M8 46c0 11 15 11 15 0s15 11 15 0 15 11 15 0 15 11 15 0 15 11 15 0 15 11 15 0M30 76h46M33 12l-6 34M53 12v34M73 12l6 34" /> },
  fencing: { width: 96, shapes: <path d="M6 12h84v80H6zM6 12l84 80M90 12L6 92M48 12v80M6 52h84M-8 100h28M76 100h28" /> },
  crew: { width: 62, shapes: <><circle cx="31" cy="26" r="12" /><path d="M9 104V66c0-13 9-20 22-20s22 7 22 20v38M21 48l10 20 10-20M9 82h44" /></> },
};

function Drawing({ name, id }: { name: LiveDrawing; id: string }) {
  if (name === 'rink') {
    return (
      <svg viewBox="0 0 470 110" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
        <rect x="4" y="4" width="462" height="102" rx="46" /><path d="M235 4v102M160 4v102M310 4v102M40 14v82M430 14v82" />
        <circle cx="235" cy="55" r="22" /><circle cx="92" cy="30" r="11" /><circle cx="92" cy="80" r="11" /><circle cx="378" cy="30" r="11" /><circle cx="378" cy="80" r="11" />
        <path d="M28 43h12v24H28M442 43h-12v24h12" />
      </svg>
    );
  }
  const tile = TILES[name];
  return (
    <svg data-tile={tile.width} aria-hidden="true">
      <defs>
        <pattern id={id} width={tile.width} height="110" patternUnits="userSpaceOnUse" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{tile.shapes}</pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} stroke="none" />
    </svg>
  );
}

/** Live events: hi-vis on black, type and drawing only until there are screenshots. */
export function LiveEventsSheet() {
  const bands = useRef<HTMLDivElement>(null);

  // Drawings made of repeated tiles show whole tiles only, scaled to the height of the row.
  useLayoutEffect(() => addLayoutPass(() => {
    bands.current?.querySelectorAll<SVGSVGElement>('svg[data-tile]').forEach(svg => {
      const tile = Number(svg.dataset.tile);
      svg.style.display = ''; svg.style.flex = '1 1 0'; svg.style.width = ''; svg.removeAttribute('viewBox');
      const box = svg.getBoundingClientRect(), k = box.height / 110, n = Math.floor(box.width / (tile * k));
      svg.style.display = n ? '' : 'none';
      if (!n) return;
      svg.setAttribute('viewBox', `0 0 ${n * tile} 110`);
      svg.style.flex = '0 0 auto'; svg.style.width = `${(n * tile * k).toFixed(1)}px`; svg.style.marginLeft = 'auto';
    });
  }, ORDER.tiles), []);

  return (
    <Sheet id={LIVE_EVENTS.anchor} className="act live" labelledBy="live-h">
      <Kick><span id="live-h">{LIVE_EVENTS.kicker}</span>{LIVE_EVENTS.status && <span>{LIVE_EVENTS.status}</span>}</Kick>
      <p className="quote">{LIVE_EVENTS.quote.plain} <em>{LIVE_EVENTS.quote.strong}</em></p>
      <div className="bands" ref={bands}>
        {LIVE_EVENTS.rows.map((row, i) => (
          <div className="bandrow" key={row.title}>
            <h3>{row.title}</h3>
            <p>{row.text}</p>
            {row.shot ? <Print print={row.shot} /> : <Drawing name={row.drawing} id={`live-drawing-${i}`} />}
          </div>
        ))}
      </div>
      <div className="chev" aria-hidden="true" />
    </Sheet>
  );
}
