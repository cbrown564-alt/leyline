// The homepage: a festival line-up poster. Everything a visitor reads on it is in this file,
// in the order it appears on the page. To change the words, a figure or a screenshot, edit here.
// The design (the inks, the layout of each sheet) is in src/styles/poster.css and
// src/components/home/.
//
// Pictures live in public/images/. Give every new one its real pixel size and a line of alt text
// that says what it shows.

import { phoneShot, shot, type Comparator, type Figure, type Inline, type Picture, type Print } from './types';

// ─────────────────────────────────────────────────────────────────────────────
// The acts. Each has its own inks in poster.css, under the same id.
// ─────────────────────────────────────────────────────────────────────────────

export type HeadlinerId = 'eni' | 'lp' | 'ha';
export type ActId = HeadlinerId | 'live';

/** What is pasted over the hero when an act on the bill is hovered, focused or tapped:
    a screenshot with a caption, or (with no `picture`) a slab of type. */
export type Paste =
  | { title: string; caption: string; picture: Picture }
  | { title: string; text: string };

export type Headliner = {
  /** Picks the sheet's inks and layout. Each headliner has its own design in components/home/Headliners.tsx. */
  act: HeadlinerId;
  /** The sheet's address on the page: /#eni. Other pages and old links point here, so do not rename lightly. */
  anchor: string;
  /** The client's name in full. */
  name: string;
  /** How the name is set across the sheet. `wide` and `phone` are the lines of the big title;
      `rest` is any part of the name set smaller beneath it. */
  title: { wide: string[]; phone: string[]; rest?: string };
  /** What the job was: 'Website refresh'. Also shown on the programme pages' "Next on the bill". */
  kind: string;
  /** Anything to add after the kind on the sheet's top line. */
  detail?: string;
  /** The rubber stamp at the top right: the state of the work. */
  stamp: string;
  /** The line in heavy capitals, one string per line. */
  headline?: string[];
  /** A small line under the headline. */
  note?: string;
  /** A sentence or two in ordinary type. */
  blurb?: string;
  /** Facts about the client, set beside the top line: 440 members. */
  facts?: { value: string; label: string }[];
  /** The results, in poster numerals with a line of explanation each. */
  figures?: (Figure & { text: string })[];
  /** The before/after comparator. */
  comparator: Comparator;
  /** More screenshots, shown as small prints that open large. */
  prints?: Print[];
  /** The client's own site. */
  site?: { url: string; label: string };
  /** The hero's paste-up for this act. */
  paste: Paste;
  /** The act's colours on a programme page's "Next on the bill" card, on hover. */
  card: { background: string; ink: string };
};

// A headliner's sheet links to its programme page when one exists in work.ts with the same `act`.
// All three headliners have one.

export const HEADLINERS: Headliner[] = [
  {
    act: 'eni',
    anchor: 'eni',
    name: 'Elizabeth Norman International',
    title: { wide: ['Elizabeth Norman'], phone: ['Elizabeth', 'Norman'], rest: 'International' },
    kind: 'Website refresh',
    detail: 'Small project, about 4 weeks',
    stamp: 'Live since October 2026',
    headline: ['Easier to find a job.', 'Easier to run.'],
    note: 'Specialist insight recruiter · Founded 1989',
    figures: [
      { value: '2', unit: 'min', text: 'to change a client logo. It used to need a developer.' },
      { was: '145', value: '41', text: 'pages and articles. Old, duplicate and test pages retired.' },
      { was: '9', value: '5', text: 'menu items. One route for candidates, one for employers.' },
      { value: '1', text: 'form to apply. No account, no password.' },
    ],
    comparator: {
      nowLabel: 'Now',
      sliderLabel: 'Tear the old ENI site away. Higher values show more of the new one.',
      caption: 'Old site → live site',
      pairs: [
        {
          label: 'Home',
          before: shot('eni/home-before', 'ENI homepage before: a job search form on a dark teal banner reading Dedicated talent partners', [1440, 860]),
          after: shot('eni/home-after', 'ENI homepage after the refresh: Worth a closer look, with routes to find a role or find a hire', [1440, 860]),
          phone: {
            before: phoneShot('eni/phone-home-before', 'ENI homepage before: a job search form on a dark teal banner reading Dedicated talent partners'),
            after: phoneShot('eni/phone-home-after', 'ENI homepage after the refresh: Worth a closer look, with routes to find a role or find a hire'),
          },
        },
        {
          label: 'Hire talent',
          only: 'wide',
          before: shot('eni/services-before', 'ENI services page before: Hire the best talent above six grey boxes of small text', [1440, 960]),
          after: shot('eni/services-after', 'ENI hire talent page after: services grouped by what the employer needs', [1440, 960]),
        },
        {
          label: 'Find a role',
          only: 'phone',
          before: phoneShot('eni/phone-browse-before', 'ENI job search on a phone before: a stack of filter menus before any job appears'),
          after: phoneShot('eni/phone-browse-after', 'ENI job search on a phone after: Current opportunities, with roles listed straight away'),
        },
        {
          label: 'Job page',
          before: shot('eni/job-before', 'ENI job page before: details as loose lines of teal text', [1440, 960]),
          after: shot('eni/job-after', 'ENI job page after: salary, location and apply button in one card', [1440, 960]),
          phoneCrop: '18% 0',
        },
      ],
    },
    site: { url: 'https://elizabethnorman.com', label: 'elizabethnorman.com' },
    paste: {
      title: 'Elizabeth Norman International',
      caption: 'Live, October 2026 · 2 min to change a client logo · 145→41 pages',
      picture: shot('eni/home-after', '', [1440, 860]),
    },
    card: { background: '#0B5C66', ink: '#F2EFE2' },
  },
  {
    act: 'lp',
    anchor: 'london-potters',
    name: 'London Potters',
    title: { wide: ['London Potters'], phone: ['London Potters'] },
    kind: 'Website design concepts',
    stamp: 'Concept · active work',
    blurb: "London's potters, together since 1986. Five ideas for their new site, each one made from the craft itself.",
    facts: [
      { value: '440', label: 'members' },
      { value: '1986', label: 'founded' },
      { value: '40th', label: 'year' },
    ],
    comparator: {
      nowLabel: 'Concept',
      sliderLabel: 'Tear the old London Potters site away. Higher values show more of the new one.',
      caption: 'Current site → concept',
      pairs: [
        {
          label: 'Home',
          before: shot('london-potters/home-before', 'London Potters homepage before: a photo collage beside a grey list of reasons to join'),
          after: shot('london-potters/home-concept-pebble', "London Potters homepage concept: the logo's pebble shape grown into the layout, framing a member's porcelain bowl", [1600, 1000]),
        },
        {
          label: 'Gallery',
          before: shot('london-potters/gallery-before', 'London Potters gallery before: a search form above four member photos'),
          after: shot('london-potters/gallery-concept-tiles', 'Concept: the members gallery as a wall of 440 glaze test tiles', [1600, 1000]),
        },
        {
          label: 'Events',
          before: shot('london-potters/events-before', 'London Potters events page before: a plain list with one upcoming event'),
          after: shot('london-potters/events-concept-wheel', 'Concept: the events calendar painted round a banding wheel', [1600, 1000]),
        },
      ],
    },
    prints: [
      { caption: 'Throw a pot', picture: shot('london-potters/home-concept-wheel', 'Concept: clay on a spinning wheel that visitors drag to throw a pot', [1600, 1000]) },
      { caption: 'Glaze test tile wall', picture: shot('london-potters/gallery-concept-tiles', 'Concept: the members gallery as a wall of 440 glaze test tiles', [1600, 1000]) },
      { caption: 'Events on a banding wheel', picture: shot('london-potters/events-concept-wheel', 'Concept: the events calendar painted round a banding wheel', [1600, 1000]) },
      { caption: "440 maker's marks", picture: shot('london-potters/marks-concept', "Concept: 440 stamped maker's marks orbiting the London Potters seal", [1600, 1000]) },
    ],
    paste: {
      title: 'London Potters',
      caption: 'Concept, active work · 440 members · since 1986',
      picture: shot('london-potters/home-concept-pebble', '', [1600, 1000]),
    },
    card: { background: '#DA4712', ink: '#1F1410' },
  },
  {
    act: 'ha',
    anchor: 'hugh-anthony',
    name: 'Hugh Anthony',
    title: { wide: ['Hugh Anthony'], phone: ['Hugh', 'Anthony'] },
    kind: 'Website rebuild',
    detail: 'Painting, decorating and window restoration',
    stamp: 'On staging',
    headline: ["Commercial and heritage decoration for London's finest buildings. Est. 2000."],
    figures: [
      { value: '2.2', unit: 's', text: 'to load the homepage on a phone. The old site took about 4\u00a0s, at nearly three times the weight.' },
      { value: '0', unit: 'px', text: 'sideways scroll on all 16 pages, phone to desktop. The old site ran 213 px over on a tablet.' },
      { value: '6', text: 'trade pages, each with its own address. The old site put every trade on one page.' },
    ],
    comparator: {
      nowLabel: 'Working build',
      sliderLabel: 'Tear the old Hugh Anthony site away. Higher values show more of the new one.',
      caption: 'Old site → working build',
      pairs: [
        {
          label: 'Home',
          before: shot('hugh-anthony/home-before', 'Hugh Anthony homepage before: a stock photo of the City skyline above the line Quality meets excellence'),
          after: shot('hugh-anthony/home-after', "Hugh Anthony homepage rebuild: the Theatre Royal Haymarket lit at night, under the line Commercial and heritage decoration for London's finest buildings"),
          phone: {
            before: phoneShot('hugh-anthony/phone-home-before', 'Hugh Anthony homepage before: a stock photo of the City skyline above the line Quality meets excellence'),
            after: phoneShot('hugh-anthony/phone-home-after', "Hugh Anthony homepage rebuild: the Theatre Royal Haymarket lit at night, under the line Commercial and heritage decoration for London's finest buildings"),
          },
        },
        {
          label: 'Projects',
          before: shot('hugh-anthony/portfolio-before', 'Hugh Anthony portfolio before: small thumbnails with a line of text each'),
          after: shot('hugh-anthony/haymarket-after', 'Theatre Royal Haymarket case study: location, main contractor, dates, trades and the finishes used, with paint swatches'),
          phoneCrop: '20% 0',
        },
        {
          label: 'Gallery',
          before: shot('hugh-anthony/gallery-before', 'Hugh Anthony gallery before: a strip of photos with no captions'),
          after: shot('hugh-anthony/gallery-after', 'Gallery rebuild: before and after photos of a royal crest re-gilded in 23.5 carat gold leaf'),
          phoneCrop: '16% 0',
        },
      ],
    },
    paste: {
      title: 'Hugh Anthony',
      caption: 'On staging · 16 pages · launch planned for January 2027',
      picture: shot('hugh-anthony/home-after', ''),
    },
    card: { background: '#1F3D33', ink: '#E6E0D2' },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Live events: also on the bill, with no screenshots yet.
// ─────────────────────────────────────────────────────────────────────────────

/** The line drawings that stand in for screenshots. They are drawn in components/home/LiveEvents.tsx. */
export type LiveDrawing = 'rink' | 'stalls' | 'fencing' | 'crew';

export const LIVE_EVENTS: {
  anchor: string;
  kicker: string;
  /** Shown at the top right of the sheet. Delete the line once screenshots and outcomes are in. */
  status?: string;
  /** The big line: `plain`, then `strong` in the sheet's hi-vis yellow. */
  quote: { plain: string; strong: string };
  /** One band per line of work. To add an events screenshot, give its row a `shot`: it replaces
      the row's drawing with a taped print that opens large. (To paste a screenshot over the hero
      as well, give `paste` below a `caption` and `picture` in place of its `text`.) */
  rows: { title: string; text: string; drawing: LiveDrawing; shot?: Print }[];
  paste: Paste;
} = {
  anchor: 'live-events',
  kicker: 'Also on the bill · A year in live events',
  status: 'Screenshots and outcomes to follow',
  quote: { plain: 'Everything happens once, in public,', strong: 'on a date that cannot move.' },
  rows: [
    { title: 'Ice rinks', text: 'Seasonal sites that go up, run flat out and come down again.', drawing: 'rink' },
    { title: 'Food markets', text: 'Traders, logistics and the daily running of a market.', drawing: 'stalls' },
    { title: 'Site safety', text: 'Inductions and contractor compliance, recorded.', drawing: 'fencing' },
    { title: 'Crew', text: 'Seasonal crews scheduled and briefed, often at short notice.', drawing: 'crew' },
  ],
  paste: {
    title: 'A year in live events',
    text: 'Operational software for ice rinks, food markets and site safety. Crew, contractors, logistics.',
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// The hero: the masthead and the bill.
// ─────────────────────────────────────────────────────────────────────────────

/** An act's link on the bill, hand-set: one string per fitted line, and within a line one string
    per item (items are separated by a dot). */
export type BillLink = { act: ActId; lines: string[][] };
/** One row of the bill. A row usually holds one link; links that share a row share one fitted
    line, so each of them must be a single line. */
export type BillRow = BillLink[];

export const HERO = {
  masthead: 'Leyline',
  /** The black strap under the masthead. On a phone it breaks between the two parts. */
  strap: ['A two-person', 'software studio'],
  cities: ['London', 'Belfast'],
  /** The starburst sticker. */
  burst: { above: 'Projects', big: 'From £2k', below: 'Quote first' },
  /** The bill is set by hand, like a festival poster: every line is stretched to the full width,
      so a short line prints large and a long one small. It is set twice, for wide screens and
      for phones. */
  bill: {
    websites: {
      label: 'Websites for',
      wide: [
        [{ act: 'eni', lines: [['Elizabeth Norman International']] }],
        [{ act: 'lp', lines: [['London Potters']] }, { act: 'ha', lines: [['Hugh Anthony']] }],
      ] as BillRow[],
      phone: [
        [{ act: 'eni', lines: [['Elizabeth Norman'], ['International']] }],
        [{ act: 'lp', lines: [['London Potters']] }],
        [{ act: 'ha', lines: [['Hugh Anthony']] }],
      ] as BillRow[],
    },
    operations: {
      label: 'Operations software for',
      wide: [[{ act: 'live', lines: [['Ice rinks', 'Food markets', 'Site safety', 'Crew']] }]] as BillRow[],
      phone: [[{ act: 'live', lines: [['Ice rinks', 'Food markets'], ['Site safety', 'Crew']] }]] as BillRow[],
    },
    make: {
      label: 'We make',
      items: ['Websites', 'Tools', 'Systems'],
      /** Keep in step with TICKETS below. */
      prices: { wide: 'Small from £2k · Medium from £5k · Large from £20k', phone: 'Small from £2k · Medium £5k · Large £20k' },
    },
  },
  /** The band along the foot: `plain`, then `strong` in red. */
  tagline: { plain: 'Software that fits', strong: 'how you already work.' },
};

// ─────────────────────────────────────────────────────────────────────────────
// Running order: how we work.
// ─────────────────────────────────────────────────────────────────────────────

export const RUNNING_ORDER: {
  kicker: string;
  title: string[];
  /** The stepped blocks are cut for five steps. `flag` pins a small label to a step;
      `ongoing` marks one that has no end. */
  steps: { name: string; text: string; flag?: string; ongoing?: boolean }[];
  note: string;
} = {
  kicker: 'How we work · Stage times',
  title: ['Running', 'order'],
  steps: [
    { name: 'Talk', text: 'We learn how your business works now.' },
    { name: 'Design', text: 'Scope and price agreed in writing.' },
    { name: 'Prototype', text: 'You try it before we build it.', flag: 'You try it first' },
    { name: 'Build', text: 'Live, with your team shown how to use it.' },
    { name: 'Look after', text: 'Hosting, fixes and changes. This one keeps going.', ongoing: true },
  ],
  note: 'The same five steps, whatever the size of the job.',
};

// ─────────────────────────────────────────────────────────────────────────────
// Tickets: project sizes and typical starting prices.
// ─────────────────────────────────────────────────────────────────────────────

export const TICKETS: {
  title: string;
  blurb: string;
  /** The layout is cut for three tickets. `example` links to a headliner's sheet. */
  sizes: { name: string; code: string; from: string; time: string; text: string; example?: { text: string; act: HeadlinerId } }[];
} = {
  title: 'Tickets',
  blurb: 'Three project sizes. Typical starting prices. A written quote before any work begins.',
  sizes: [
    { name: 'Small', code: 'SML', from: '£2k', time: '2–4 weeks', text: 'A website refresh, or one tool your team uses every day.', example: { text: "ENI's website", act: 'eni' } },
    { name: 'Medium', code: 'MED', from: '£5k', time: '1–2 months', text: 'A system that replaces a spreadsheet or a paper process: bookings, stock, quotes.', example: { text: "Hugh Anthony's website", act: 'ha' } },
    { name: 'Large', code: 'LRG', from: '£20k', time: '3 months or more', text: 'Software that runs a core part of the business, with several kinds of user.' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Credits: the two of us.
// ─────────────────────────────────────────────────────────────────────────────

export type Person = {
  name: string;
  city: string;
  /** One or two sentences. */
  bio: Inline;
  /** A portrait, about 4:5, in public/images/people/. It is printed as a halftone in one ink, so
      any reasonably lit photo works. Without one, the person's initial stands in. If the print
      comes out too dark or too pale, nudge `brightness` (default 1.12) or `contrast` (default 1.25). */
  photo?: Picture & { brightness?: number; contrast?: number };
  /** Shown under the bio. Without an `href` the label is plain text. */
  links: { label: string; href?: string }[];
};

export const CREDITS: { kicker: string; people: Person[]; billing: { text: string; as?: 'name' | 'small' }[] } = {
  kicker: 'Credits · Leyline is two people. You work with both of us.',
  people: [
    {
      // Provisional, and Killian's to replace: this line, and the K block that stands in for his
      // portrait. To use a photo, add it to public/images/people/ and set, for example:
      //   photo: { src: 'images/people/killian.jpg', alt: 'Killian', width: 720, height: 900 },
      name: 'Killian',
      city: 'London',
      bio: ['Live event site management, and the operational apps that run a site.'],
      links: [{ label: 'hello@leylinedigital.co.uk' }],
    },
    {
      name: 'Conor',
      city: 'Belfast',
      bio: [
        "Data scientist with an MSc in AI from Queen's Belfast. Turns spreadsheets and slow processes into tools a team uses every day, like ",
        { text: 'Velocity', href: 'https://researchvelocity.co.uk' },
        '.',
      ],
      photo: { src: 'images/people/conor.jpg', alt: 'Conor', width: 720, height: 900 },
      links: [{ label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/conor-brown-65174597/' }],
    },
  ],
  /** The billing block at the foot, set like a film poster's credits: names heavy, joining words small. */
  billing: [
    { text: 'Leyline', as: 'name' }, { text: 'presents', as: 'small' }, { text: 'a two-person software studio' },
    { text: 'making', as: 'small' }, { text: 'websites, tools', as: 'name' }, { text: 'and', as: 'small' }, { text: 'systems', as: 'name' },
    { text: 'built in', as: 'small' }, { text: 'London' }, { text: 'and', as: 'small' }, { text: 'Belfast' },
    { text: 'by', as: 'small' }, { text: 'Killian', as: 'name' }, { text: 'and', as: 'small' }, { text: 'Conor', as: 'name' },
    { text: 'for', as: 'small' }, { text: 'the businesses that run on them' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Book us. The form itself is components/ContactForm.tsx; the address is in lib/mailto.ts.
// ─────────────────────────────────────────────────────────────────────────────

export const BOOKING = {
  title: ['Book', 'us'],
  lede: "Tell us what's slowing you down.",
  blurb: 'A few lines is enough. One of us will reply.',
};

/** Where each part of the page lives: /#running-order and so on. */
export const SECTIONS = { top: 'top', order: 'running-order', tickets: 'tickets', credits: 'credits', book: 'book' } as const;

/** Addresses from the old site that redirects and outside links still use, and where each now lands. */
export const OLD_ANCHORS: Record<string, string> = {
  work: HEADLINERS[0].anchor,
  how: SECTIONS.order,
  people: SECTIONS.credits,
  contact: SECTIONS.book,
};
