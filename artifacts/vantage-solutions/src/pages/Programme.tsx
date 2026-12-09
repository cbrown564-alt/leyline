import type { CSSProperties } from 'react';
import { Link, useParams } from 'wouter';
import { Fit, Lines } from '@/components/Site';
import { Booklet, bookLink, Dot, lineUpLink } from '@/components/programme/Booklet';
import { ProgrammeSections } from '@/components/programme/Sections';
import { Tear } from '@/components/Tear';
import { HEADLINERS, SECTIONS } from '@/content/lineup';
import { findProgramme, otherHeadliners, type Programme as ProgrammeContent } from '@/content/work';
import { CONTACT_EMAIL } from '@/lib/mailto';
import { NotFound } from '@/pages/NotFound';

const two = (n: number) => String(n).padStart(2, '0');

/** /work/:slug. The programme to the line-up poster: one case study, set for reading.
    All of it comes from content/work.ts. */
export function Programme() {
  const { slug = '' } = useParams<{ slug: string }>();
  const programme = findProgramme(slug);
  return programme ? <ProgrammePage key={programme.slug} p={programme} /> : <NotFound />;
}

function ProgrammePage({ p }: { p: ProgrammeContent }) {
  const headliner = HEADLINERS.find(h => h.act === p.act);
  const inks = { '--act': p.inks.act, '--act2': p.inks.deep, '--lime': p.inks.bright } as CSSProperties;

  return (
    <Booklet
      title={`${p.client} — Leyline`}
      label={`The programme · ${p.client}`}
      ink={p.inks.act}
      fontSample={p.name[0].toUpperCase()}
      skipTo="Skip to the programme"
      style={inks}
      links={[
        lineUpLink(headliner?.anchor),
        ...p.sections.flatMap(s => s.navLabel ? [{ label: s.navLabel, href: `#${s.id}`, optional: true }] : []),
        bookLink('#book'),
      ]}
    >
      <header className="cover">
        <div className="sun" aria-hidden="true" />
        <p className="mono kick"><span>Programme<span className="xs"> <Dot /> {p.kind}</span></span><span className="stamp">{p.stamp}</span></p>
        {/* Both lines sit in the measured span, so the name is fitted to whichever line is wider. */}
        <h1 className="name" data-fit="" data-max={118}><span className="fi">{p.name[0]}<br /><span className="l2">{p.name[1]}</span></span></h1>
        <div className="cgrid">
          <div className="pitch">
            <p className="bigline"><Lines of={p.headline} /></p>
            <p className="lede">{p.lede}</p>
          </div>
          <dl className="facts">
            {p.facts.map(f => (
              <div key={f.term}><dt>{f.term}</dt><dd>{f.href ? <a href={f.href}>{f.value} <span aria-hidden="true">↗</span></a> : f.value}</dd></div>
            ))}
          </dl>
        </div>
        <nav className="toc mono" aria-label="In this programme">
          <span>Running order</span>
          {p.sections.map((s, i) => <a key={s.id} href={`#${s.id}`}><b>{two(i + 1)}</b>{s.title}</a>)}
        </nav>
      </header>

      {/* The frontispiece: the homepage, as large as the page allows. */}
      <section className="spread" aria-labelledby="first-h">
        <Tear comparator={p.frontispiece.comparator} shape="big" edge={0} />
        <div className="cap2">
          <h2 className="cond" id="first-h"><Lines of={p.frontispiece.heading} /></h2>
          <p>{p.frontispiece.text}</p>
        </div>
      </section>

      <ProgrammeSections sections={p.sections} firstEdge={1} />

      {/* Next on the bill: the volume comes back up on the way out. */}
      <nav className="next" aria-labelledby="next-h">
        <p className="mono top"><span id="next-h">Next on the bill</span><Link href="/"><span aria-hidden="true">← </span>Back to the line-up</Link></p>
        <div className="acts">
          {otherHeadliners(p.act).map(h => (
            <Link key={h.act} className="act" href={`/#${h.anchor}`} style={{ '--hb': h.card.background, '--hc': h.card.ink } as CSSProperties}>
              <Fit className="fit" max={150}>{h.name}</Fit>
              <span className="mono">{h.kind} <i className="to" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </nav>

      <span className="anchor" id="book" />
      <section className="book" aria-labelledby="book-h">
        <h2 className="fit" id="book-h">Book us</h2>
        <div className="say">
          <p className="bigline"><Lines of={p.pitch} /></p>
          <p className="mail"><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          <p className="mono"><Link href={`/#${SECTIONS.book}`}>Or use the booking form on the line-up <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>
    </Booklet>
  );
}
