import { useRef } from 'react';
import { Endline, SlugBar } from '@/components/Site';
import { ZoomProvider } from '@/components/Zoom';
import { BookSheet, CreditsSheet, RunningOrderSheet, TicketsSheet } from '@/components/home/Closing';
import { HeadlinerSheets } from '@/components/home/Headliners';
import { Hero } from '@/components/home/Hero';
import { LiveEventsSheet } from '@/components/home/LiveEvents';
import { HEADLINERS, HERO, SECTIONS } from '@/content/lineup';
import { useFitText } from '@/hooks/useFitText';
import { useDocumentClass, useFontHold, usePageTitle, usePlates } from '@/hooks/usePage';
import { usePasteUp } from '@/hooks/usePasteUp';

/** The homepage: the line-up, a wall of fly-posters. Every section is one printed sheet, pasted
    over the last as the page scrolls. The words are in content/lineup.ts, the sheets in
    components/home/, the look in styles/poster.css. */
export function Home() {
  const root = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLElement>(null);
  usePageTitle('Leyline — software studio, London and Belfast');
  useDocumentClass('lu-doc');
  usePlates(root, .5);
  useFitText(root);
  usePasteUp(wall);
  const hold = useFontHold(HERO.masthead.toUpperCase());

  return (
    <div ref={root} className={hold ? 'lu lu-poster hold' : 'lu lu-poster'}>
      <a className="skip" href="#bill">Skip to the bill</a>
      <SlugBar
        home={{ href: `#${SECTIONS.top}`, label: 'Leyline, top of page' }}
        label="The line-up · 3 inks on newsprint"
        links={[
          { label: 'Work', href: `#${HEADLINERS[0].anchor}` },
          { label: 'Running order', href: `#${SECTIONS.order}`, optional: true },
          { label: 'Tickets', href: `#${SECTIONS.tickets}`, optional: true },
          { label: 'Credits', href: `#${SECTIONS.credits}`, optional: true },
          { label: 'Book us', href: `#${SECTIONS.book}`, cta: true },
        ]}
      />
      <ZoomProvider>
        <main className="wall" ref={wall}>
          <Hero />
          <HeadlinerSheets />
          <LiveEventsSheet />
          <RunningOrderSheet />
          <TicketsSheet />
          <CreditsSheet />
          <BookSheet />
        </main>
      </ZoomProvider>
      <Endline><a href={`#${SECTIONS.top}`}>Back to the bill ↑</a></Endline>
    </div>
  );
}
