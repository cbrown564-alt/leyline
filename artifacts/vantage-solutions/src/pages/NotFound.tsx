import { Link } from 'wouter';
import { Booklet, bookLink, lineUpLink } from '@/components/programme/Booklet';

export function NotFound() {
  return (
    <Booklet title="Not found — Leyline" label="Not found" fontSample="THIS PAGE ISN’T HERE." links={[lineUpLink(), bookLink()]}>
      <header className="cover">
        <div className="sun" aria-hidden="true" />
        <p className="mono kick"><span>Not found</span></p>
        <h1 className="name">This page<br /><span className="l2">isn’t here.</span></h1>
        <div className="cgrid">
          <div className="pitch">
            <p className="lede">It may have moved when we rebuilt the site.</p>
            <p className="go"><Link href="/" className="btn">Go to the homepage</Link></p>
          </div>
        </div>
      </header>
    </Booklet>
  );
}
