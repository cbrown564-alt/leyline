import { createElement, Fragment, type AnchorHTMLAttributes, type HTMLAttributes, type ImgHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'wouter';
import type { Inline, Picture } from '@/content/types';

/** The site is served under a base path (/leyline/ on GitHub Pages), so every file in public/
    is addressed through this, never from the site root. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

// The Leyline mark: a line between two nodes.
export const Ley = ({ className = '' }: { className?: string }) => (
  <span className={`ley ${className}`.trim()} aria-hidden="true"><i /><b /><i /></span>
);

/** A picture from the content files. Lazy unless told otherwise: nearly everything is below the fold. */
export function Pic({ picture, lazy = true, ...rest }: { picture: Picture; lazy?: boolean } & ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={asset(picture.src)} alt={picture.alt} width={picture.width} height={picture.height} loading={lazy ? 'lazy' : undefined} {...rest} />;
}

/** A link to anywhere. Pages of this site ('/work/eni', '/#book') go through the router;
    places on the current page ('#book') and other sites are plain links. */
export function Go({ href, children, ...rest }: { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return href.startsWith('/') ? <Link href={href} {...rest}>{children}</Link> : <a href={href} {...rest}>{children}</a>;
}

/** Text from the content files that may hold links. */
export const Rich = ({ text }: { text: Inline }) => (
  <>{text.map((part, i) => typeof part === 'string' ? part : <a key={i} href={part.href}>{part.text}</a>)}</>
);

/** Strings set one per line. */
export const Lines = ({ of }: { of: string[] }) => (
  <>{of.map((line, i) => <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>)}</>
);

/** A line fitted to the full width of its column, like a hand-set festival bill. The fitting is
    done by useFitText on the page root; this only marks the line up. `max` caps the size in px,
    `maxVh` as a share of the window height. */
export function Fit({ as = 'span', max, maxVh, children, ...rest }: {
  as?: 'span' | 'div' | 'a' | 'h1' | 'h2' | 'h3';
  max?: number;
  maxVh?: number;
} & HTMLAttributes<HTMLElement> & { href?: string }) {
  return createElement(as, { 'data-fit': '', 'data-max': max, 'data-maxvh': maxVh, ...rest }, <span className="fi">{children}</span>);
}

export type SlugLink = { label: ReactNode; href: string; /** Dropped on narrow screens. */ optional?: boolean; /** The red button. */ cta?: boolean };

/** The slug line: the printer's strip along the top of every page, which doubles as the nav.
    `label` names the page beside the registration mark; `ink` is its middle colour swatch. */
export function SlugBar({ home, label, ink = '#2046CF', links }: {
  home: { href: string; label: string };
  label: string;
  ink?: string;
  links: SlugLink[];
}) {
  return (
    <header className="slug">
      <Go className="word" href={home.href} aria-label={home.label}>leyline<Ley /></Go>
      <div className="marks" aria-hidden="true">
        <i className="reg" /><i style={{ background: '#F2304A' }} /><i style={{ background: ink }} /><i style={{ background: '#EEE6D3' }} />
        <span>&nbsp;{label}</span>
      </div>
      <nav aria-label="Main">
        {links.map(l => (
          <Go key={l.href} href={l.href} className={l.cta ? 'cta' : l.optional ? 'opt' : undefined}>{l.label}</Go>
        ))}
      </nav>
    </header>
  );
}

/** The last line on the wall, under every page. `children` is the page's own way back. */
export function Endline({ children }: { children: ReactNode }) {
  return (
    <footer className="endline">
      <span>© 2026 Leyline Ltd · London and Belfast</span>
      <span><Link href="/privacy">Privacy</Link> · {children}</span>
    </footer>
  );
}
