// Programme pages: the case studies. Each entry in PROGRAMMES renders at /work/<slug>, and the
// homepage sheet of the same `act` links to it. To add a second programme, add a second entry:
// nothing else needs to change.
//
// Facts for ENI come from the project repo; see content/case-studies/eni.md.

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
];

export const findProgramme = (slug: string) => PROGRAMMES.find(p => p.slug === slug);

/** The programme for a homepage headliner, if it has one. */
export const programmeFor = (act: HeadlinerId) => PROGRAMMES.find(p => p.act === act);

/** The other headliners, for a programme's "Next on the bill". */
export const otherHeadliners = (act: HeadlinerId) => HEADLINERS.filter(h => h.act !== act);
