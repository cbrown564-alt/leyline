// Programme pages: the case studies. Each entry in PROGRAMMES renders at /work/<slug>, and the
// homepage sheet of the same `act` links to it. To add a programme, add an entry: nothing else
// needs to change.
//
// Facts for ENI come from the project repo; see content/case-studies/eni.md. London Potters and
// Hugh Anthony come from their repos (~/code/london-potters, ~/code/hugh-anthony); see
// content/case-studies/london-potters.md and hugh-anthony.md for sources and what is left out.

import { HEADLINERS, type HeadlinerId } from './lineup';
import { phoneShot, shot, type Comparator, type Figure, type Picture } from './types';

/** A figure with its explanation: `label` in heavy capitals, then `note` in ordinary type. */
export type Stat = Figure & { label: string; note: string };

type SectionBase = {
  /** The section's address on the page: /work/eni#numbers. */
  id: string;
  /** The heading. Sections are numbered 01, 02… in the order they are listed. */
  title: string;
  /** Give the section a link in the top bar, under this (short) label. */
  navLabel?: string;
};

/** A short introduction and a grid of lettered problems. */
export type ProblemsSection = SectionBase & { kind: 'problems'; intro: string; items: { title: string; text: string }[] };

/** The one colour plate: a lead figure, supporting figures, smaller ones, and where they came from. */
export type NumbersSection = SectionBase & {
  kind: 'numbers';
  lead: Stat;
  support: Stat[];
  minor: { value: string; text: string }[];
  footnote?: string;
};

/** What was done: a numbered list beside a detail picture, then a row of panels. */
export type DidSection = SectionBase & {
  kind: 'did';
  list: {
    eyebrow: string;
    title: string;
    items: string[];
    /** A taped-up detail beside the list. `caption` is two parts, set either side of a dot.
        The frame is nearly square; `lift` slides the picture up inside it, as a percentage of the
        frame's width, to choose which part shows. */
    detail?: { picture: Picture; caption: [string, string]; lift?: number };
  };
  panels: { eyebrow: string; title: string; items: { title: string; text: string; stamp?: string }[] };
};

/** Was → now, row by row. */
export type WasNowSection = SectionBase & { kind: 'wasNow'; rows: { was: string; now: string }[] };

/** Before/after comparators: a large one with a tab per page, then phone screenshots in bezels. */
export type PagesSection = SectionBase & {
  kind: 'pages';
  intro: string;
  comparator: Comparator;
  phones?: { eyebrow: string; title: string; text: string[]; comparators: Comparator[] };
};

/** What came of it, in heavy capitals, and a link to the live site. */
export type OutcomeSection = SectionBase & { kind: 'outcome'; items: string[]; link?: { label: string; url: string; text: string } };

export type ProgrammeSection = ProblemsSection | NumbersSection | DidSection | WasNowSection | PagesSection | OutcomeSection;

export type Programme = {
  /** The page's address: /work/<slug>. */
  slug: string;
  /** The homepage headliner this programme is for (see HEADLINERS in lineup.ts). */
  act: HeadlinerId;
  client: string;
  /** The cover name, set over two lines. The second prints in the act's ink. */
  name: [string, string];
  /** What the job was, for the cover's top line. */
  kind: string;
  /** The rubber stamp on the cover. */
  stamp: string;
  /** The cover line in heavy capitals, one string per line. */
  headline: string[];
  lede: string;
  /** The fact box on the cover. A fact with an `href` is a link out. */
  facts: { term: string; value: string; href?: string }[];
  /** The programme is printed in key black, Leyline red and the act's own ink.
      `act` is that ink, `deep` a darker cut of it for halftones, `bright` its second colour,
      which only ever prints on top of `act` (the numbers plate). */
  inks: { act: string; deep: string; bright: string };
  /** The frontispiece: the homepage before and after, as large as the page allows, and a few lines about it. */
  frontispiece: { comparator: Comparator; heading: string[]; text: string };
  sections: ProgrammeSection[];
  /** The closing "Book us" block, one string per line. */
  pitch: string[];
};

export const PROGRAMMES: Programme[] = [
  {
    slug: 'eni',
    act: 'eni',
    client: 'Elizabeth Norman International',
    name: ['Elizabeth Norman', 'International'],
    kind: 'Website refresh',
    stamp: 'Live since October 2026',
    headline: ['Easier to find a job.', 'Easier to run.'],
    lede: 'Elizabeth Norman International is a specialist recruiter for insight, research and analytics, founded in 1989. We rebuilt its website so candidates and employers find their route in one click, and so the team can update it without a developer.',
    facts: [
      { term: 'Job', value: 'Website refresh and a simplified editor, on the client’s existing WordPress' },
      { term: 'Size', value: 'Small project' },
      { term: 'Time', value: 'About 4 weeks' },
      { term: 'Live', value: 'October 2026' },
      { term: 'Site', value: 'elizabethnorman.com', href: 'https://elizabethnorman.com' },
    ],
    inks: { act: '#0B5C66', deep: '#07434B', bright: '#C9DD2B' },
    frontispiece: {
      comparator: {
        nowLabel: 'Now',
        sliderLabel: 'Tear the old ENI homepage away. Higher values show more of the new one.',
        caption: 'August 2026 → October 2026',
        pairs: [
          {
            label: 'Home',
            aspect: '1440/860',
            phoneCrop: '15% 0',
            before: shot('eni/home-before', 'ENI homepage in August 2026: a teal hero reading Dedicated talent partners enabling all to succeed in Insight and Analytics, above a job search form', [1440, 860]),
            after: shot('eni/home-after', 'ENI homepage in October 2026: Worth a closer look, specialist insight recruiters since 1989, with buttons to find a role or find a hire', [1440, 860]),
          },
        ],
      },
      heading: ['Same company.', 'Clearer first look.'],
      text: 'The old homepage opened with a slogan and a search box. The new one says who ENI is in its first line, then offers two routes: find a role, or find a hire. The leaf from ENI’s logo becomes a lens, framing a portrait drawn in teal dots.',
    },
    sections: [
      {
        kind: 'problems',
        id: 'problem',
        title: 'The problem',
        intro: 'The old site was built on WordPress in 2022. Four things were wrong with it.',
        items: [
          { title: 'Hard to use', text: 'Nine equal menu items, a generic headline, and job search buried under a long marketing page.' },
          { title: 'Hard to apply', text: 'Candidates had to create an account and a password before applying for a role.' },
          { title: 'Out of date', text: 'Closed jobs stayed published, test pages were public, and one article showed an error in place of its image.' },
          { title: 'Hard to run', text: 'The person who had run the site was unavailable, and the team found WordPress admin overwhelming. Changing a client logo meant editing theme files.' },
        ],
      },
      {
        kind: 'numbers',
        id: 'numbers',
        title: 'The numbers',
        navLabel: 'Numbers',
        lead: { value: '2', unit: 'min', label: 'to change a client logo.', note: 'It used to need a developer.' },
        support: [
          { value: '1', label: 'form to apply.', note: 'No account, no password, CV optional.' },
          { was: '9', value: '5', label: 'menu items.', note: 'One route for candidates, one for employers.' },
          { was: '145', value: '41', label: 'pages and articles.', note: 'Old, duplicate and test pages retired.' },
        ],
        minor: [
          { value: '117', text: 'redirects, so every old link still lands somewhere useful.' },
          { value: '26', text: 'pages checked on desktop and mobile, with automated accessibility tests on every release.' },
        ],
        footnote: 'Page counts from the sitemap, 10 September 2026 and 11 October 2026.',
      },
      {
        kind: 'did',
        id: 'did',
        title: 'What we did',
        list: {
          eyebrow: 'Part one',
          title: 'Website',
          items: [
            'Built the homepage hero around the logo’s leaf: a lens on a field of teal dots that forms a portrait and re-forms through five people. Reduced motion shows one still portrait.',
            'Redesigned Home, Find a role, job pages, Hire talent, About, Inclusive hiring, Resources, client stories and articles, keeping ENI’s colours and logo.',
            'Cut the main menu from nine items to five, with one route each for candidates and employers.',
            'Simplified applications to a single form with an optional CV: no account, no password.',
            'Cut the public site from 145 pages and articles to 41, retiring old, duplicate and test pages.',
            'Added 117 redirects, so every old link still lands somewhere useful.',
            'Stopped search engines listing closed jobs. The sitemap now holds current roles only.',
            'Removed an analytics tracker nobody was using.',
            'Checked 26 pages on desktop and mobile, with automated accessibility tests on every release.',
          ],
          detail: {
            picture: phoneShot('eni/phone-home-after', 'Detail of the new ENI homepage: a portrait framed by the leaf from the logo, on a field of teal dots'),
            caption: ['Detail', 'The logo’s leaf as a lens'],
            lift: 22.5,
          },
        },
        panels: {
          eyebrow: 'Part two',
          title: 'Editing',
          items: [
            { title: 'Client logos', text: 'A single screen to add, name, reorder or remove a logo. It updates Home and Hire talent together.', stamp: 'Live' },
            { title: 'Articles and pages', text: 'A simplified workspace for writing an article and updating the main pages through labelled fields, without navigating WordPress menus.', stamp: 'Live' },
          ],
        },
      },
      {
        kind: 'wasNow',
        id: 'was',
        title: 'Was, now',
        rows: [
          { was: 'Nine equal menu items', now: 'Five, with one route each for candidates and employers' },
          { was: 'An account and password to apply', now: 'One form, CV optional' },
          { was: 'Closed jobs and test pages in Google', now: 'Only current roles listed' },
          { was: 'Theme files to change a client logo', now: 'One screen, 2 minutes' },
          { was: 'WordPress menus to publish an article', now: 'One writing screen' },
          { was: 'Layout code to edit a page', now: 'Labelled fields' },
        ],
      },
      {
        kind: 'pages',
        id: 'pages',
        title: 'Page by page',
        navLabel: 'Page by page',
        intro: 'Every main page was redesigned in ENI’s own colours. Drag the torn edge, or use the arrow keys, to pull last season’s page away.',
        comparator: {
          nowLabel: 'Now',
          sliderLabel: 'Tear the old ENI page away. Higher values show more of the new one.',
          pairs: [
            {
              label: 'Hire talent',
              aspect: '1440/960',
              phoneCrop: '7% 0',
              note: 'Six grey boxes of small print became services grouped by what the employer needs.',
              before: shot('eni/services-before', 'ENI services page before: Hire the best talent, above six grey boxes of small teal text', [1440, 960]),
              after: shot('eni/services-after', 'ENI hire talent page after: Match the search to the hire, with three illustrated cards for a permanent hire', [1440, 960]),
            },
            {
              label: 'Job page',
              aspect: '1440/960',
              phoneCrop: '16% 0',
              note: 'Salary and the Apply button now sit beside the first paragraph.',
              before: shot('eni/job-before', 'ENI job page before: the job title, location and salary as teal and lime text over a long run of teal copy', [1440, 960]),
              after: shot('eni/job-after', 'ENI job page after: the job title, then the description beside a salary panel with an Apply for this role button', [1440, 960]),
            },
            {
              label: 'Resources',
              aspect: '1440/745',
              phoneCrop: '3% 0',
              note: 'Two of the old cards printed an error where the summary should be.',
              before: shot('eni/resources-before', 'ENI resources before: three article cards, two printing Error: No job reference detected! in place of a summary', [1440, 745]),
              after: shot('eni/resources-after', 'ENI resources after: Fresh thinking, three illustrated cards for salaries, emerging talent and careers', [1440, 745]),
            },
          ],
        },
        phones: {
          eyebrow: 'In the hand',
          title: 'On a phone',
          text: [
            'The old phone homepage opened on a slogan and a search box. The new one opens on who ENI is and two buttons.',
            'Find a role used to show four filters before a single job. Now the roles come first.',
          ],
          comparators: [
            {
              nowLabel: 'Now',
              sliderLabel: 'Tear the old ENI phone homepage away. Higher values show more of the new one.',
              caption: 'Home',
              pairs: [{
                label: 'Home',
                aspect: '780/1688',
                before: phoneShot('eni/phone-home-before', 'ENI homepage on a phone before: a slogan above a search box and three dropdowns'),
                after: phoneShot('eni/phone-home-after', 'ENI homepage on a phone after: a portrait in teal dots, Worth a closer look, and buttons to find a role or find a hire'),
              }],
            },
            {
              nowLabel: 'Now',
              sliderLabel: 'Tear the old ENI phone job search away. Higher values show more of the new one.',
              caption: 'Find a role',
              pairs: [{
                label: 'Find a role',
                aspect: '780/1688',
                before: phoneShot('eni/phone-browse-before', 'ENI job search on a phone before: a heading, a search box and four filter dropdowns, with no jobs in view'),
                after: phoneShot('eni/phone-browse-after', 'ENI find a role on a phone after: Current opportunities, with the first role, its salary and location in view'),
              }],
            },
          ],
        },
      },
      {
        kind: 'outcome',
        id: 'outcome',
        title: 'Outcome',
        items: [
          'A logo change now takes 2 minutes instead of a developer.',
          'Old links kept working, with no loss of applications or enquiries during release.',
          'Live 3–4 October 2026.',
        ],
        link: { label: 'See it live', url: 'https://elizabethnorman.com', text: 'elizabethnorman.com' },
      },
    ],
    pitch: ['Got a site that is hard to run?', 'Write to us.'],
  },
  {
    // A tender is open and nothing is agreed, so this page says what we built and measured, and
    // leaves out the client's contacts, budget, and the problems we found on the live site.
    slug: 'london-potters',
    act: 'lp',
    client: 'London Potters',
    name: ['London', 'Potters'],
    kind: 'Working demo and design concepts',
    stamp: 'Concept · active work',
    headline: ['Keep everything that works.', 'Then make it theirs.'],
    lede: 'London Potters is a membership association for potters, founded in 1986, with about 440 members. Its website runs memberships, course bookings, members-only offers and a gallery that members keep up themselves. We rebuilt the public site as a working demo on a new system, keeping its look and its addresses, and drew up ideas for what it could become later.',
    facts: [
      { term: 'Job', value: 'A working demo of the public site on a new system, and design concepts for a later phase' },
      { term: 'Client', value: 'Membership association, about 440 members' },
      { term: 'Since', value: 'November 2026' },
      { term: 'Status', value: 'Demo and concepts. The live site is unchanged.' },
    ],
    inks: { act: '#B5330A', deep: '#8E2A05', bright: '#FFD3A6' },
    frontispiece: {
      comparator: {
        nowLabel: 'Concept',
        sliderLabel: 'Tear the current London Potters homepage away. Higher values show the concept.',
        caption: 'Current site → concept',
        pairs: [
          {
            label: 'Home',
            phoneCrop: '4% 0',
            before: shot('london-potters/home-before', 'London Potters homepage now: a photo collage beside a grey list of reasons to join'),
            after: shot('london-potters/home-concept-pebble', "London Potters homepage concept: the logo's orange pebble grown into the layout, framing a member's thrown porcelain bowl", [1600, 1000]),
          },
        ],
      },
      heading: ['Same pebble.', 'More of the work.'],
      text: 'The current homepage opens on a collage and a list of reasons to join. The concept grows the orange pebble from the logo into the page and puts a member’s pot in the middle of it. It is an idea for later, not an agreed design.',
    },
    sections: [
      {
        kind: 'problems',
        id: 'brief',
        title: 'The brief',
        intro: 'The association asked for the work in stages: steady the site first, then simplify it, then add new things. The first stage had four conditions.',
        items: [
          { title: 'Keep it running', text: 'Memberships, course bookings, members-only offers, member galleries and member profiles all have to keep working.' },
          { title: 'Keep its look', text: 'Members know the site. The first stage changes as little of the design as possible.' },
          { title: 'Make it quicker', text: 'Faster pages on a phone and on a desktop, and a site that meets current standards.' },
          { title: 'Easier to look after', text: 'Fewer moving parts, and a team that knows how to update it and fix the common problems.' },
        ],
      },
      {
        kind: 'numbers',
        id: 'numbers',
        title: 'The numbers',
        navLabel: 'Numbers',
        lead: { value: '100', label: 'in every Lighthouse run.', note: 'Performance, accessibility and best practice: 30 runs over five key pages, on phone and desktop.' },
        support: [
          { value: '446', label: 'member profiles.', note: 'Moved across with their pictures, and each at its old address.' },
          { value: '1,155', label: 'old addresses.', note: 'Every one checked, so old links land in the right place.' },
          { value: '24', label: 'makers per page.', note: 'Filters stay set when you come back from a profile.' },
        ],
        minor: [
          { value: '357', text: 'pages, news stories, magazine issues and events, moved with the profiles.' },
          { value: '5,143', text: 'automated checks on content and gallery filters, run on every change.' },
        ],
        footnote: 'Lab results on the demo, 10–13 November 2026. Not measurements of the live site.',
      },
      {
        kind: 'did',
        id: 'did',
        title: 'What we did',
        list: {
          eyebrow: 'Part one',
          title: 'Working demo',
          items: [
            'Rebuilt the public site on EmDash, a modern content system, hosted on Cloudflare.',
            'Kept the current design, so members would see the same site.',
            'Moved every public member profile, page, news story, magazine issue and event, each at its old address.',
            'Made the members gallery page through 24 makers at a time, with filters by name, discipline and area that survive a visit to a profile.',
            'Gave members a way to edit their own profile and pictures, and checked that one member cannot change another’s.',
            'Left payments, bookings, accounts and email switched off in the demo, with a note wherever they would appear.',
            'Repaired contrast, headings and link names flagged by automated accessibility checks.',
          ],
        },
        panels: {
          eyebrow: 'Part two',
          title: 'Ideas for later',
          items: [
            { title: 'Body and glaze', text: 'A colour system from the pottery itself: clay bodies for the page, one glaze for each accent, and the orange pebble everywhere.', stamp: 'Concept' },
            { title: 'Members first', text: 'The gallery as a wall of glaze test tiles, one for each maker, and profiles that put the work ahead of the contact details.', stamp: 'Concept' },
            { title: 'Events on a wheel', text: 'The calendar painted round a banding wheel, turned like a dial on a phone.', stamp: 'Concept' },
            { title: 'Marks and motion', text: '116 drawn glyphs and 26 small animations, named for what clay does, for a site that feels made by hand.', stamp: 'Concept' },
          ],
        },
      },
      {
        kind: 'pages',
        id: 'pages',
        title: 'Page by page',
        navLabel: 'Page by page',
        intro: 'The concepts, set against today’s pages. They are ideas for a later stage, built with real members, work and events, not designs London Potters has agreed. Drag the torn edge, or use the arrow keys, to pull the current page away.',
        comparator: {
          nowLabel: 'Concept',
          sliderLabel: 'Tear the current London Potters page away. Higher values show the concept.',
          pairs: [
            {
              label: 'Gallery',
              phoneCrop: '10% 0',
              note: 'A search form and four photos became a wall of glaze test tiles, one for each maker.',
              before: shot('london-potters/gallery-before', 'London Potters gallery now: a search form above four member photos'),
              after: shot('london-potters/gallery-concept-tiles', 'Gallery concept: the members as a wall of glaze test tiles', [1600, 1000]),
            },
            {
              label: 'Profile',
              aspect: '1350/844',
              phoneCrop: '30% 0',
              note: 'The same maker. The concept leads with her work and how she makes it.',
              before: shot('london-potters/profile-before', 'A member profile now: name, discipline links and a contact box beside a photo of three bowls', [1350, 844]),
              after: shot('london-potters/profile-concept', 'Profile concept: the same bowls cut into a pebble shape, beside the maker’s name and ways of working', [1600, 1000]),
            },
            {
              label: 'Events',
              phoneCrop: '20% 0',
              note: 'A plain list with one upcoming event became a calendar round a banding wheel.',
              before: shot('london-potters/events-before', 'London Potters events page now: a plain list with one upcoming event'),
              after: shot('london-potters/events-concept-wheel', 'Events concept: the calendar painted round a banding wheel', [1600, 1000]),
            },
          ],
        },
      },
      {
        kind: 'outcome',
        id: 'outcome',
        title: 'Where it stands',
        items: [
          'A working demo of the whole public site, hidden from search engines.',
          'Nothing on the live site has changed.',
          'The concepts are ideas to talk about, not agreed designs.',
        ],
      },
    ],
    pitch: ['Need a site steadied without losing what works?', 'Write to us.'],
  },
  {
    // Not yet live: the CMS build is on staging. Each part-two panel is stamped with how far it
    // has got. Screenshots are from the CMS build on staging, 10 December 2026.
    slug: 'hugh-anthony',
    act: 'ha',
    client: 'Hugh Anthony',
    name: ['Hugh', 'Anthony'],
    kind: 'Website rebuild',
    stamp: 'On staging',
    headline: ['Their own buildings first.', 'Easier to shortlist.'],
    lede: 'Hugh Anthony is a family-run painting, decorating and window restoration contractor, working on London’s historic and listed buildings since 2000. We are rebuilding its website around the buildings it has worked on and the questions a main contractor asks before shortlisting a sub-contractor.',
    facts: [
      { term: 'Job', value: 'Website rebuild on a system the team can edit, search setup and a new mark' },
      { term: 'Size', value: 'Medium project' },
      { term: 'Time', value: 'December 2026 to January 2027' },
      { term: 'Status', value: 'On staging. Launch planned for January 2027.' },
    ],
    inks: { act: '#1F3D33', deep: '#132821', bright: '#D4AE52' },
    frontispiece: {
      comparator: {
        nowLabel: 'Working build',
        sliderLabel: 'Tear the old Hugh Anthony homepage away. Higher values show more of the new one.',
        caption: 'Old site → working build, December 2026',
        pairs: [
          {
            label: 'Home',
            before: shot('hugh-anthony/home-before', 'Hugh Anthony homepage before: a stock photo of the City skyline above the line Quality meets excellence'),
            after: shot('hugh-anthony/home-after', "Hugh Anthony homepage rebuild: the Theatre Royal Haymarket lit at night, under the line Commercial and heritage decoration for London's finest buildings"),
            phone: {
              before: phoneShot('hugh-anthony/phone-home-before', 'Hugh Anthony homepage on a phone before: a stock photo of the City skyline'),
              after: phoneShot('hugh-anthony/phone-home-after', 'Hugh Anthony homepage on a phone after: the Theatre Royal Haymarket lit at night, with buttons to discuss a package or download the capability statement'),
            },
          },
        ],
      },
      heading: ['Stock skyline out.', 'Their own theatre in.'],
      text: 'The old homepage opened on a stock photo of the City and the line “Quality meets excellence”. The new one opens on the Theatre Royal Haymarket, one of their own jobs, and says in a sentence who they work for: main contractors, estates and building owners.',
    },
    sections: [
      {
        kind: 'problems',
        id: 'problem',
        title: 'The problem',
        intro: 'The old site was built on Wix: six pages that said little about the work. Four things held it back.',
        items: [
          { title: 'Says little', text: 'A stock photo of the City skyline and the line “Quality meets excellence”, with nothing about the buildings or the trades.' },
          { title: 'Projects led nowhere', text: 'Each job had one photo and three lines. Clicking a project went nowhere, and the gallery photos had no captions.' },
          { title: 'Trades buried', text: 'Every trade sat in long centred paragraphs on one Services page, so specialist work like gilding and sash repair had no page of its own to be found by.' },
          { title: 'Too wide', text: 'The pages were laid out on a fixed canvas wider than a phone. On a phone the name and headline were cut off at the right; on a tablet the page ran 213 px off the side.' },
        ],
      },
      {
        kind: 'numbers',
        id: 'numbers',
        title: 'The numbers',
        navLabel: 'Numbers',
        lead: { value: '2.2', unit: 's', label: 'to load on a phone.', note: 'The homepage’s main photo, in Lighthouse’s mobile test. The old site took 3.7 to 4.9\u00a0s.' },
        support: [
          { value: '6', label: 'trade pages.', note: 'The old site put every trade on one page.' },
          { value: '3', label: 'full case studies.', note: 'Contractor, dates, trades and the finishes used, with swatches.' },
          { value: '0', unit: 'px', label: 'sideways scroll.', note: 'On all 16 pages, at phone, tablet and desktop widths.' },
        ],
        minor: [
          { value: '450', text: 'KB to download the homepage. The old one is 1.3\u00a0MB.' },
          { value: '99', text: 'or 100 for performance in every Lighthouse run. The old homepage scored 82 to 89 on a phone.' },
          { value: '16', text: 'pages in the new site. The old one had six.' },
          { value: '13', text: 'buildings on a map of the work, all within a mile and a half of Charing Cross.' },
        ],
        footnote: 'Lighthouse, three runs each on phone and desktop, staging build and live site, 10 December 2026. Widths checked at 390, 768 and 1440 px.',
      },
      {
        kind: 'did',
        id: 'did',
        title: 'What we did',
        list: {
          eyebrow: 'Part one',
          title: 'Website',
          items: [
            'Rebuilt the site on EmDash and Cloudflare: Home, Services and six trade pages, Portfolio and three case studies, Gallery, About, Contact and Privacy.',
            'Opened the homepage on the Theatre Royal Haymarket, one of their own jobs, with a line on who they work for.',
            'Drew a map of 13 jobs around Charing Cross. Choose a building to see what was done there.',
            'Wrote case studies that answer a contractor’s questions: where, for whom, when, which trades, and which finishes, down to the paint and the gold leaf.',
            'Gave each of the six trades its own page, so specialist work can be found on its own.',
            'Turned the gallery into before-and-after comparisons and a photo wall that filters by trade.',
            'Put the phone number, accreditations and the capability statement within one tap of every page.',
            'Served every photograph at the size it is drawn, hosted the fonts with the site and cached pages close to the visitor. The homepage is about a third of the old one’s download.',
            'Checked all 16 pages at phone, tablet and desktop widths. None scrolls sideways.',
          ],
          detail: {
            picture: phoneShot('hugh-anthony/phone-map-after', 'The map of the work on a phone: numbered pins on the streets of St James’s and Westminster'),
            caption: ['Detail', 'A map of the work'],
            lift: 84,
          },
        },
        panels: {
          eyebrow: 'Part two',
          title: 'Running it',
          items: [
            { title: 'Editing', text: 'Projects, testimonials and enquiries live in EmDash. Add a finished job with its photos and trades, tick “full case study”, and it gets its own page.', stamp: 'On staging' },
            { title: 'Search', text: 'A sitemap, a written description and share picture for every page, and company details for search engines, switched on with the new domain.', stamp: 'Built' },
            { title: 'Analytics', text: 'Counts of enquiries, calls, emails and capability statement downloads. Nothing loads until a visitor chooses Allow.', stamp: 'Off till launch' },
            { title: 'A new mark', text: 'Four directions drawn from their own buildings, each with matching icons for the trades, for the team to choose between.', stamp: 'In progress' },
          ],
        },
      },
      {
        kind: 'pages',
        id: 'pages',
        title: 'Page by page',
        navLabel: 'Page by page',
        intro: 'Every page was rebuilt around the work. Drag the torn edge, or use the arrow keys, to pull the old page away.',
        comparator: {
          nowLabel: 'Working build',
          sliderLabel: 'Tear the old Hugh Anthony page away. Higher values show more of the new one.',
          pairs: [
            {
              label: 'Services',
              phoneCrop: '8% 0',
              note: 'Long centred paragraphs became six trades, each with its own page.',
              before: shot('hugh-anthony/services-before', 'Hugh Anthony services before: Our services, above a long centred paragraph about external painting'),
              after: shot('hugh-anthony/services-after', 'Hugh Anthony services after: Six specialist trades, one point of accountability, above cards for each trade'),
            },
            {
              label: 'Projects',
              phoneCrop: '8% 0',
              note: 'One photo and three lines became a case study with contractor, dates, trades and finishes.',
              before: shot('hugh-anthony/portfolio-before', 'Hugh Anthony portfolio before: small thumbnails with a line of text each'),
              after: shot('hugh-anthony/haymarket-after', 'Theatre Royal Haymarket case study: location, main contractor, dates, trades and the finishes used, with paint swatches'),
            },
            {
              label: 'Gallery',
              phoneCrop: '8% 0',
              note: 'A strip of uncaptioned photos became before-and-after sets.',
              before: shot('hugh-anthony/gallery-before', 'Hugh Anthony gallery before: a strip of photos with no captions'),
              after: shot('hugh-anthony/gallery-after', 'Gallery after: before and after photos of a royal crest re-gilded in 23.5 carat gold leaf'),
            },
          ],
        },
        phones: {
          eyebrow: 'In the hand',
          title: 'On a phone',
          text: [
            'Contractors check a sub-contractor on site, on a phone. The new homepage opens on the work and two buttons: discuss a package, or download the capability statement.',
          ],
          comparators: [
            {
              nowLabel: 'Working build',
              sliderLabel: 'Tear the old Hugh Anthony phone homepage away. Higher values show more of the new one.',
              caption: 'Home',
              pairs: [{
                label: 'Home',
                aspect: '780/1688',
                before: phoneShot('hugh-anthony/phone-home-before', 'Hugh Anthony homepage on a phone before: a stock photo of the City skyline'),
                after: phoneShot('hugh-anthony/phone-home-after', 'Hugh Anthony homepage on a phone after: the Theatre Royal Haymarket lit at night, with buttons to discuss a package or download the capability statement'),
              }],
            },
          ],
        },
      },
      {
        kind: 'outcome',
        id: 'outcome',
        title: 'Where it stands',
        items: [
          'All 16 pages built on the CMS and running on staging.',
          'Soft launch planned for the first half of January 2027, for the team to try it.',
          'Full launch at the end of January, with the first month’s numbers.',
        ],
      },
    ],
    pitch: ['Is your best work hidden on your website?', 'Write to us.'],
  },
];

export const findProgramme = (slug: string) => PROGRAMMES.find(p => p.slug === slug);

/** The programme for a homepage headliner, if it has one. */
export const programmeFor = (act: HeadlinerId) => PROGRAMMES.find(p => p.act === act);

/** The other headliners, for a programme's "Next on the bill". */
export const otherHeadliners = (act: HeadlinerId) => HEADLINERS.filter(h => h.act !== act);
