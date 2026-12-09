import { useRef, type CSSProperties, type ReactNode } from 'react';
import { Endline, Ley, SlugBar, type SlugLink } from '@/components/Site';
import { HERO, SECTIONS } from '@/content/lineup';
import { useFitText } from '@/hooks/useFitText';
import { useDocumentClass, useFontHold, usePageTitle, usePlates } from '@/hooks/usePage';
import { Link } from 'wouter';

/** The dot between two parts of a small-caps line. */
export const Dot = () => <i className="sep" />;

/** The shell of every inside page: the top bar, one long sheet of the poster's stock with a
    colophon at its foot, and the last line on the wall. A programme passes its own inks and links;
    plain pages (privacy, not found) take the defaults. */
export function Booklet({ title, label, ink, links = [], fontSample, skipTo = 'Skip to the page', style, children }: {
  /** The browser tab's title. */
  title: string;
  /** Names the page in the top bar, beside the registration mark. */
  label: string;
  /** The top bar's middle swatch: the page's own ink. */
  ink?: string;
  /** Links between "The line-up" and "Book us" in the top bar. */
  links?: SlugLink[];
  /** The cover's headline, in capitals: the opening animation waits for the faces it is set in (see useFontHold). */
  fontSample: string;
  skipTo?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const hold = useFontHold(fontSample);
  usePageTitle(title);
  useDocumentClass('lu-doc');
  usePlates(root, .42);
  useFitText(root);

  return (
    <div ref={root} className={hold ? 'lu lu-prog hold' : 'lu lu-prog'} style={style}>
      <a className="skip" href="#main">{skipTo}</a>
      <SlugBar
        home={{ href: '/', label: 'Leyline, back to the line-up' }}
        label={label}
        ink={ink}
        links={links}
      />
      <main className="prog" id="main">
        {children}
        <footer className="colophon mono">
          <span>Leyline <Dot /> {HERO.strap.join(' ')}</span>
          <span className="route">{HERO.cities[0]} <Ley /> {HERO.cities[1]}</span>
          <span>3 inks on newsprint</span>
        </footer>
      </main>
      <Endline><Link href="/">The line-up</Link></Endline>
    </div>
  );
}

/** The two links every inside page's top bar has: back to the poster, and the booking form. */
export const lineUpLink = (anchor?: string): SlugLink => ({ label: <><span aria-hidden="true">← </span>The line-up</>, href: anchor ? `/#${anchor}` : '/' });
export const bookLink = (href = `/#${SECTIONS.book}`): SlugLink => ({ label: 'Book us', href, cta: true });
