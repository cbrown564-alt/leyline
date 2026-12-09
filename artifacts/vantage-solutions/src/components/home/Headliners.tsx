import type { ComponentType } from 'react';
import { Link } from 'wouter';
import { Fit, Lines } from '@/components/Site';
import { Kick, Sheet } from '@/components/home/Sheet';
import { Tear } from '@/components/Tear';
import { Print } from '@/components/Zoom';
import { HEADLINERS, OLD_ANCHORS, type Headliner, type HeadlinerId } from '@/content/lineup';
import { programmeFor } from '@/content/work';

// The headliners' sheets. Each client has its own poster design: the words, figures and
// screenshots come from content/lineup.ts, and the layout and inks are here and in poster.css
// (under .eni, .lp and .ha). A new headliner needs a layout here as well as an entry there.

type SheetProps = { h: Headliner; edge: number; aliases: string[] };

const kicker = (h: Headliner) => ['Headliner', h.kind, h.detail].filter(Boolean).join(' · ');

/** Results in poster numerals, each with a line of explanation. */
function Score({ figures }: { figures: NonNullable<Headliner['figures']> }) {
  return (
    <div className="score">
      {figures.map(f => (
        <div key={f.text}>
          <b className={f.wordy ? 'wd' : undefined}>
            {f.was && <>{f.was}<i className="to" role="img" aria-label="down to" /></>}
            {f.value}
            {f.unit && <small>{f.unit}</small>}
          </b>
          <span>{f.text}</span>
        </div>
      ))}
    </div>
  );
}

/** The ways on from a sheet: its programme page, if it has one, and the client's own site. */
function More({ h }: { h: Headliner }) {
  const programme = programmeFor(h.act);
  if (!programme && !h.site) return null;
  return (
    <p className="mono more">
      {programme && <Link className="prog" href={`/work/${programme.slug}`}>Read the programme <span aria-hidden="true">→</span></Link>}
      {h.site && <a href={h.site.url}>{h.site.label} ↗</a>}
    </p>
  );
}

/** A title line with its offset shadow plate. */
const Plated = ({ text }: { text: string }) => <><span className="off" aria-hidden="true">{text}</span><span className="on">{text}</span></>;

/** ENI: teal and lime. One enormous name, the figures down the left, the comparator on the right. */
function EniSheet({ h, edge, aliases }: SheetProps) {
  return (
    <Sheet id={h.anchor} aliases={aliases} className={`act ${h.act}`} labelledBy={`${h.act}-h`}>
      <div className="sune" aria-hidden="true" />
      <Kick><span>{kicker(h)}</span><span className="stamp">{h.stamp}</span></Kick>
      <h2 className="title" id={`${h.act}-h`} aria-label={h.name}>
        {h.title.wide.map(line => <Fit key={line} className="fit only-d"><Plated text={line} /></Fit>)}
        {h.title.phone.map(line => <Fit key={line} className="fit only-m">{line}</Fit>)}
      </h2>
      <div className="grid">
        <div className="left">
          {h.title.rest && <Fit className="intl" aria-hidden="true">{h.title.rest}</Fit>}
          {h.headline && <p className="bigline"><Lines of={h.headline} /></p>}
          {h.note && <p className="mono note">{h.note}</p>}
          {h.figures && <Score figures={h.figures} />}
          <More h={h} />
        </div>
        <Tear comparator={h.comparator} edge={edge} />
      </div>
    </Sheet>
  );
}

/** London Potters: terracotta. The comparator on the left, the other concepts fanned out as prints. */
function LondonPottersSheet({ h, edge, aliases }: SheetProps) {
  return (
    <Sheet id={h.anchor} aliases={aliases} className={`act ${h.act}`} labelledBy={`${h.act}-h`}>
      <div className="pebble" aria-hidden="true" />
      <div className="kick">
        <span className="mono">{kicker(h)}</span>
        {h.facts && <div className="tri">{h.facts.map(f => <b key={f.label}>{f.value}<small>{f.label}</small></b>)}</div>}
        <span className="stamp">{h.stamp}</span>
      </div>
      <Fit as="h2" className="title fit" id={`${h.act}-h`}><Plated text={h.name} /></Fit>
      <div className="row">
        <Tear comparator={h.comparator} edge={edge} />
        <div>
          {h.blurb && <p className="blurb">{h.blurb}</p>}
          {h.prints && <div className="fan">{h.prints.map((p, i) => <Print key={p.caption} print={p} taped={i === 1} />)}</div>}
          <More h={h} />
        </div>
      </div>
    </Sheet>
  );
}

/** Hugh Anthony: stone, gold, deep green. The title sits at the foot, like a playbill. */
function HughAnthonySheet({ h, edge, aliases }: SheetProps) {
  return (
    <Sheet id={h.anchor} aliases={aliases} className={`act ${h.act}`} labelledBy={`${h.act}-h`}>
      <div className="sunb" aria-hidden="true" />
      <Kick><span>{kicker(h)}</span><span className="stamp">{h.stamp}</span></Kick>
      <div className="grid">
        <Tear comparator={h.comparator} edge={edge} />
        <div className="right">
          {h.headline && <p className="bigline"><Lines of={h.headline} /></p>}
          {h.figures && <Score figures={h.figures} />}
          <More h={h} />
        </div>
      </div>
      <h2 className="title" id={`${h.act}-h`} aria-label={h.name}>
        {h.title.wide.map(line => <Fit key={line} className="fit only-d"><Plated text={line} /></Fit>)}
        {h.title.phone.map(line => <Fit key={line} className="fit only-m"><Plated text={line} /></Fit>)}
      </h2>
    </Sheet>
  );
}

const LAYOUTS: Record<HeadlinerId, ComponentType<SheetProps>> = { eni: EniSheet, lp: LondonPottersSheet, ha: HughAnthonySheet };

/** Every headliner's sheet, in the order of HEADLINERS. */
export function HeadlinerSheets() {
  return (
    <>
      {HEADLINERS.map((h, i) => {
        const Layout = LAYOUTS[h.act];
        const aliases = Object.keys(OLD_ANCHORS).filter(old => OLD_ANCHORS[old] === h.anchor);
        return <Layout key={h.act} h={h} edge={i} aliases={aliases} />;
      })}
    </>
  );
}
