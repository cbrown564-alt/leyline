import { Fragment, type CSSProperties } from 'react';
import { ContactForm } from '@/components/ContactForm';
import { Fit, Lines, Pic, Rich } from '@/components/Site';
import { Kick, Sheet } from '@/components/home/Sheet';
import { BOOKING, CREDITS, HEADLINERS, HERO, OLD_ANCHORS, RUNNING_ORDER, SECTIONS, TICKETS, type Person } from '@/content/lineup';
import { CONTACT_EMAIL } from '@/lib/mailto';

// The sheets after the acts: how we work, what it costs, who we are, and how to book us.

const aliasesOf = (anchor: string) => Object.keys(OLD_ANCHORS).filter(old => OLD_ANCHORS[old] === anchor);
const two = (n: number) => String(n).padStart(2, '0');

/** Running order: five overprinted blocks stepping down the sheet. */
export function RunningOrderSheet() {
  return (
    <Sheet id={SECTIONS.order} aliases={aliasesOf(SECTIONS.order)} className="order" labelledBy="order-h">
      <div className="sunr" aria-hidden="true" />
      <Kick><span>{RUNNING_ORDER.kicker}</span></Kick>
      <h2 className="title" id="order-h">{RUNNING_ORDER.title.map(line => <Fit key={line} className="fit">{line}</Fit>)}</h2>
      <ol className="steps">
        {RUNNING_ORDER.steps.map((step, i) => (
          <li className="step" key={step.name} data-flag={step.flag}>
            <h3>{step.name}<i>{two(i + 1)}{step.ongoing && ' →'}</i></h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="note">{RUNNING_ORDER.note}</p>
    </Sheet>
  );
}

/** Tickets: the three project sizes, as tear-off tickets. */
export function TicketsSheet() {
  return (
    <Sheet id={SECTIONS.tickets} className="tix" labelledBy="tix-h">
      <div className="sunp" aria-hidden="true" />
      <div className="head">
        <Fit as="h2" className="fit" id="tix-h">{TICKETS.title}</Fit>
        <p className="blurb">{TICKETS.blurb}</p>
      </div>
      <div className="tickets">
        {TICKETS.sizes.map(size => {
          const example = size.example && HEADLINERS.find(h => h.act === size.example?.act);
          return (
            <article className="tkt" key={size.name}>
              <div className="main">
                <div className="admit mono"><span>Admit one project</span><span>{size.code}</span></div>
                <h3>{size.name}</h3>
                <div className="price"><small>From</small>{size.from}</div>
                <div className="time">{size.time}</div>
                <p>{size.text}</p>
                {size.example && example && <p className="eg">For example: <a href={`#${example.anchor}`}>{size.example.text}</a></p>}
              </div>
              <div className="stub" aria-hidden="true"><span>{size.name} · {size.from}</span><i /></div>
            </article>
          );
        })}
      </div>
    </Sheet>
  );
}

/** A portrait: the photo printed as a one-ink halftone, or the person's initial until there is one. */
function Portrait({ person }: { person: Person }) {
  const { photo } = person;
  if (!photo) return <div className="pic letter"><div className="halo" /><b aria-hidden="true">{person.name.charAt(0)}</b></div>;
  const tune = { '--br': photo.brightness, '--c': photo.contrast } as CSSProperties;
  return (
    <div className="pic">
      <div className="htw" style={tune}><div className="ht"><Pic picture={photo} /></div><div className="tint" /></div>
    </div>
  );
}

/** Credits: the two of us, and a film-poster billing block. */
export function CreditsSheet() {
  return (
    <Sheet id={SECTIONS.credits} aliases={aliasesOf(SECTIONS.credits)} className="credits" labelledBy="credits-h">
      <Kick><h2 id="credits-h" className="mono">{CREDITS.kicker}</h2><span>{HERO.cities.join(' + ')}</span></Kick>
      <div className="people">
        {CREDITS.people.map(person => (
          <div className="person" key={person.name}>
            <Portrait person={person} />
            <div className="bio">
              <p className="city">{person.city}</p>
              <p><Rich text={person.bio} /></p>
              <div className="links mono">
                {person.links.map(link => link.href ? <a key={link.label} href={link.href}>{link.label}</a> : <span key={link.label}>{link.label}</span>)}
              </div>
            </div>
            <Fit as="h3" className="fit name">{person.name}</Fit>
          </div>
        ))}
      </div>
      <p className="block">
        {CREDITS.billing.map((run, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            {run.as === 'name' ? <b>{run.text}</b> : run.as === 'small' ? <small>{run.text}</small> : run.text}
          </Fragment>
        ))}
      </p>
    </Sheet>
  );
}

/** The strip of tear-off tabs along the foot of the booking sheet; a few have already gone. */
const TABS = 14, TABS_GONE = [2, 6, 11];

/** Book us: the booking form, and the address in plain text for those who would rather write. */
export function BookSheet() {
  return (
    <Sheet id={SECTIONS.book} aliases={aliasesOf(SECTIONS.book)} className="book" labelledBy="book-h">
      <div className="sunk" aria-hidden="true" />
      <div className="cols">
        <div className="lcol">
          <Fit as="h2" className="fit big" id="book-h">
            <span className="off" aria-hidden="true"><Lines of={BOOKING.title} /></span><span className="on"><Lines of={BOOKING.title} /></span>
          </Fit>
          <div className="say">
            <p className="lede">{BOOKING.lede}</p>
            <p className="blurb">{BOOKING.blurb}</p>
            <a className="mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
        <ContactForm />
      </div>
      <div className="tabs" aria-hidden="true">
        {Array.from({ length: TABS }, (_, i) => TABS_GONE.includes(i) ? <span key={i} className="gone" /> : <span key={i}><i>{CONTACT_EMAIL}</i></span>)}
      </div>
    </Sheet>
  );
}
