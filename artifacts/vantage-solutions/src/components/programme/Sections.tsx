import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Ley, Pic } from '@/components/Site';
import { Dot } from '@/components/programme/Booklet';
import { Tear } from '@/components/Tear';
import type { Figure } from '@/content/types';
import type { DidSection, NumbersSection, OutcomeSection, PagesSection, ProblemsSection, ProgrammeSection, WasNowSection } from '@/content/work';

// The numbered sections of a programme page. Each kind of section in content/work.ts has its
// layout here; ProgrammeSections lays them out in order and numbers them.

const two = (n: number) => String(n).padStart(2, '0');

/** A figure in poster numerals: '2 min', or '145 → 41' read out as "145 down to 41". */
const Numerals = ({ of }: { of: Figure }) => (
  <b>
    {of.was && <>{of.was}<i className="to" role="img" aria-label="down to" /></>}
    {of.value}
    {of.unit && <small>{of.unit}</small>}
  </b>
);

/** A small-caps eyebrow over a heavy sub-heading. */
const Sub = ({ eyebrow, children }: { eyebrow: string; children: ReactNode }) => (
  <h3 className="sub"><span className="mono">{eyebrow}</span>{children}</h3>
);

function Problems({ s }: { s: ProblemsSection }) {
  return (
    <div className="body">
      <h2 className="h" id={`${s.id}-h`}>{s.title}</h2>
      <p className="intro read">{s.intro}</p>
      <ul className="probs">
        {s.items.map(item => <li key={item.title}><h3 className="cond">{item.title}</h3><p>{item.text}</p></li>)}
      </ul>
    </div>
  );
}

function Numbers({ s }: { s: NumbersSection }) {
  return (
    <div className="body">
      <h2 className="h" id={`${s.id}-h`}>{s.title}</h2>
      <p className="lead"><Numerals of={s.lead} /><span><strong>{s.lead.label}</strong> {s.lead.note}</span></p>
      <ul className="support">
        {s.support.map(stat => <li key={stat.label}><Numerals of={stat} /><span><strong>{stat.label}</strong> {stat.note}</span></li>)}
      </ul>
      <ul className="minor">
        {s.minor.map(m => <li key={m.value}><b>{m.value}</b><span>{m.text}</span></li>)}
      </ul>
      {s.footnote && <p className="mono foot">{s.footnote}</p>}
    </div>
  );
}

function Did({ s }: { s: DidSection }) {
  const { list, panels } = s;
  return (
    <div className="body">
      <h2 className="h" id={`${s.id}-h`}>{s.title}</h2>
      <div className="two">
        <div className="read">
          <Sub eyebrow={list.eyebrow}>{list.title}</Sub>
          <ol className="steps">{list.items.map(item => <li key={item}>{item}</li>)}</ol>
        </div>
        {list.detail && (
          <figure className="detail" style={{ '--lift': list.detail.lift } as CSSProperties}>
            <i className="tape" />
            <div className="crop"><Pic picture={list.detail.picture} /></div>
            <figcaption className="mono">{list.detail.caption[0]} <Dot /> {list.detail.caption[1]}</figcaption>
          </figure>
        )}
      </div>
      <div className="edit">
        <Sub eyebrow={panels.eyebrow}>{panels.title}</Sub>
        <ul className="panels">
          {panels.items.map(item => (
            <li key={item.title}>{item.stamp && <span className="stamp">{item.stamp}</span>}<h4 className="cond">{item.title}</h4><p>{item.text}</p></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function WasNow({ s }: { s: WasNowSection }) {
  return (
    <div className="body">
      <h2 className="h" id={`${s.id}-h`}>{s.title}</h2>
      <p className="rowhd mono" aria-hidden="true"><span>Was</span><span /><span>Now</span></p>
      <ul className="rows">
        {s.rows.map(row => (
          <li key={row.was}>
            <span className="was"><span className="vh">Was: </span>{row.was}</span>
            <i className="to" aria-hidden="true" />
            <b className="now"><span className="vh">Now: </span>{row.now}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** `edge` is the number of the section's first comparator; see Tear. */
function Pages({ s, edge }: { s: PagesSection; edge: number }) {
  return (
    <>
      <div className="body">
        <h2 className="h" id={`${s.id}-h`}>{s.title}</h2>
        <p className="intro read">{s.intro}</p>
      </div>
      <div className="full"><Tear comparator={s.comparator} shape="big" edge={edge} /></div>
      {s.phones && (
        <div className="body hand">
          <div className="read">
            <Sub eyebrow={s.phones.eyebrow}>{s.phones.title}</Sub>
            {s.phones.text.map(p => <p key={p}>{p}</p>)}
          </div>
          <div className="phones">
            {s.phones.comparators.map((c, i) => <Tear key={c.sliderLabel} comparator={c} shape="phone" edge={edge + 1 + i} />)}
          </div>
        </div>
      )}
    </>
  );
}

function Outcome({ s }: { s: OutcomeSection }) {
  return (
    <div className="body">
      <h2 className="h" id={`${s.id}-h`}>{s.title}</h2>
      <ul className="out">{s.items.map(item => <li key={item}>{item}</li>)}</ul>
      {s.link && <p className="go"><a className="btn" href={s.link.url}>{s.link.label} <span aria-hidden="true">↗</span></a><span className="mono">{s.link.text}</span></p>}
    </div>
  );
}

/** How each kind of section sits on the page: `plate` is the one colour plate, `tint` a wash,
    `wide` lets pictures run the full width. */
const FRAME: Record<ProgrammeSection['kind'], string> = { problems: 'sec', numbers: 'sec plate', did: 'sec', wasNow: 'sec tint', pages: 'sec wide', outcome: 'sec' };

/** The programme's numbered sections, in order. `firstEdge` is the number of the first comparator
    in them (the page's frontispiece has number 0). */
export function ProgrammeSections({ sections, firstEdge }: { sections: ProgrammeSection[]; firstEdge: number }) {
  return (
    <>
      {sections.map((s, i) => (
        <Fragment key={s.id}>
          <span className="anchor" id={s.id} />
          <section className={FRAME[s.kind]} aria-labelledby={`${s.id}-h`}>
            {s.kind === 'numbers' && <div className="ramp" aria-hidden="true" />}
            <p className="tag" aria-hidden="true"><b>{two(i + 1)}</b><Ley /></p>
            {s.kind === 'problems' && <Problems s={s} />}
            {s.kind === 'numbers' && <Numbers s={s} />}
            {s.kind === 'did' && <Did s={s} />}
            {s.kind === 'wasNow' && <WasNow s={s} />}
            {s.kind === 'pages' && <Pages s={s} edge={firstEdge} />}
            {s.kind === 'outcome' && <Outcome s={s} />}
          </section>
        </Fragment>
      ))}
    </>
  );
}
