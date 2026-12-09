import { Fragment, type CSSProperties } from 'react';
import { Fit, Ley, Pic } from '@/components/Site';
import { Sheet } from '@/components/home/Sheet';
import { useFlood } from '@/hooks/useFlood';
import { HEADLINERS, HERO, LIVE_EVENTS, SECTIONS, type ActId, type BillRow, type Paste } from '@/content/lineup';

const ANCHORS: Record<ActId, string> = {
  ...Object.fromEntries(HEADLINERS.map(h => [h.act, h.anchor])) as Record<ActId, string>,
  live: LIVE_EVENTS.anchor,
};
const PASTES: [ActId, Paste][] = [...HEADLINERS.map(h => [h.act, h.paste] as [ActId, Paste]), ['live', LIVE_EVENTS.paste]];
/** How far each paste-up is turned, in order. */
const PASTE_TILT = [2.2, -2, 1.6, -1.8];

/** Items on one line of the bill, with a dot between. */
const Dotted = ({ items }: { items: string[] }) => (
  <>{items.map((item, i) => <Fragment key={item}>{i > 0 && <i className="sep" />}{item}</Fragment>)}</>
);

type ActProps = ReturnType<typeof useFlood<ActId>>['actProps'];

/** One hand-set row of the bill. See BillRow in content/lineup.ts. */
function BillRowLine({ row, actProps, className }: { row: BillRow; actProps: ActProps; className?: string }) {
  if (row.length > 1) {
    // Several acts sharing one fitted line.
    return (
      <Fit as="div" className={['fit', className].filter(Boolean).join(' ')}>
        {row.map((link, i) => (
          <Fragment key={link.act}>
            {i > 0 && <i className="sep" />}
            <a href={`#${ANCHORS[link.act]}`} {...actProps(link.act)}><Dotted items={link.lines[0]} /></a>
          </Fragment>
        ))}
      </Fit>
    );
  }
  const [link] = row;
  if (link.lines.length === 1) {
    // One act, one fitted line: the link is the line.
    return (
      <Fit as="a" className={['fit', className].filter(Boolean).join(' ')} href={`#${ANCHORS[link.act]}`} {...actProps(link.act)}>
        <Dotted items={link.lines[0]} />
      </Fit>
    );
  }
  // One act set over several lines, each fitted on its own.
  return (
    <a className={className} href={`#${ANCHORS[link.act]}`} {...actProps(link.act)}>
      {link.lines.map(line => <Fit key={line.join()} className="fit"><Dotted items={line} /></Fit>)}
    </a>
  );
}

/** The bill: the first sheet on the wall. Clients are the headliners; hovering, focusing or
    tapping an act floods the poster in that act's inks and pastes its screenshot over the top. */
export function Hero() {
  const { act, billProps, actProps } = useFlood<ActId>();
  const { bill } = HERO;

  return (
    <Sheet id={SECTIONS.top} className="hero" label="The line-up" tapes={false} flood={act}>
      <div className="art" aria-hidden="true"><div className="sun" /><div className="rise" /></div>

      <Fit as="h1" className="mast fit" maxVh={.362}><span className="off" aria-hidden="true">{HERO.masthead}</span>{HERO.masthead}</Fit>
      <div className="burst" aria-hidden="true"><div><span>{HERO.burst.above}</span><b>{HERO.burst.big}</b><span>{HERO.burst.below}</span></div></div>

      <p className="strap">
        <b>{HERO.strap[0]} <br className="only-m" />{HERO.strap[1]}</b>
        <span className="route">{HERO.cities[0]}<Ley />{HERO.cities[1]}</span>
      </p>

      <nav className="bill" id="bill" aria-label="The bill: who we have built for" {...billProps}>
        <div className="tier r1"><span className="lbl">{bill.websites.label}</span><div>
          <div className="t1 d">{bill.websites.wide.map((row, i) => <BillRowLine key={i} row={row} actProps={actProps} />)}</div>
          <div className="t1 m">{bill.websites.phone.map((row, i) => <BillRowLine key={i} row={row} actProps={actProps} />)}</div>
        </div></div>
        <div className="tier r2"><span className="lbl">{bill.operations.label}</span><div className="t2">
          {bill.operations.wide.map((row, i) => <BillRowLine key={`d${i}`} row={row} actProps={actProps} className="d" />)}
          {bill.operations.phone.map((row, i) => <BillRowLine key={`m${i}`} row={row} actProps={actProps} className="m" />)}
        </div></div>
        <div className="tier r3"><span className="lbl">{bill.make.label}</span><div className="t3">
          <span className="wide"><Dotted items={bill.make.items} /></span>
          <span className="mono"><span className="only-d">{bill.make.prices.wide}</span><span className="only-m">{bill.make.prices.phone}</span></span>
        </div></div>
      </nav>

      <div className="band">
        <p className="tag">{HERO.tagline.plain} <em>{HERO.tagline.strong}</em></p>
        <div className="btns">
          <a className="btn" href={`#${SECTIONS.book}`}>Book us →</a>
          <a className="btn ghost" href={`#${HEADLINERS[0].anchor}`}>See the work ↓</a>
        </div>
      </div>

      {/* The paste-ups: one per act, shown while the poster is flooded in its inks. */}
      <div className="paste" aria-hidden="true">
        {PASTES.map(([id, paste], i) => (
          <figure key={id} data-for={id} style={{ '--r': `${PASTE_TILT[i % PASTE_TILT.length]}deg` } as CSSProperties}>
            <i className="tape" />
            {'picture' in paste ? (
              <div className="pp">
                <Pic picture={paste.picture} alt="" lazy={false} />
                <figcaption><b>{paste.title}</b><span>{paste.caption}</span></figcaption>
              </div>
            ) : (
              <div className="slab">
                <Fit className="fit">{paste.title}</Fit>
                <p>{paste.text}</p>
                <div className="chev" />
              </div>
            )}
          </figure>
        ))}
      </div>
    </Sheet>
  );
}
