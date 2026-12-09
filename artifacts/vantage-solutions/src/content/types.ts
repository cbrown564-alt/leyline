// Shapes shared by the content files. The content itself is in lineup.ts (the homepage)
// and work.ts (the programme pages).

/** A picture in public/. `src` is relative to the site root, with no leading slash
    ('images/people/conor.jpg'); width and height are the file's own pixel size. */
export type Picture = { src: string; alt: string; width: number; height: number };

/** A screenshot in public/images/work/, by its path without '.jpg'. Screenshots are
    1440 × 900 unless `size` says otherwise. */
export const shot = (path: string, alt: string, size: [number, number] = [1440, 900]): Picture =>
  ({ src: `images/work/${path}.jpg`, alt, width: size[0], height: size[1] });

/** A phone screenshot (780 × 1688) in public/images/work/. */
export const phoneShot = (path: string, alt: string): Picture => shot(path, alt, [780, 1688]);

/** One before/after pair in a torn-edge comparator. */
export type ComparePair = {
  /** The pair's tab. Not shown when the comparator has only one pair. */
  label: string;
  before: Picture;
  after: Picture;
  /** Phone screenshots of the same page, shown instead on screens up to 600px wide. */
  phone?: { before: Picture; after: Picture };
  /** Without phone screenshots, a phone shows an upright slice of the wide ones. This says which
      slice, as a CSS object-position: '0 0' (the default) is the left edge, '28% 0' a little in. */
  phoneCrop?: string;
  /** Offer this tab only on wide screens, or only on phones. */
  only?: 'wide' | 'phone';
  /** The frame's shape as 'width/height', when it is not the standard 16/10. */
  aspect?: string;
  /** A line shown beside the tabs while this pair is up. Replaces the comparator's caption. */
  note?: string;
};

/** A torn-edge before/after comparator: drag the old page away to show the new one. */
export type Comparator = {
  /** One pair, or several with a tab each. The first is shown first. */
  pairs: ComparePair[];
  /** Stamped on the new page: 'Now', 'Concept', 'Working build'. */
  nowLabel: string;
  /** For keyboards and screen readers: what the slider does. */
  sliderLabel: string;
  /** Shown under the frame: 'Old site → live site'. */
  caption?: string;
};

/** A screenshot shown small, as a taped-up print that opens large when clicked. */
export type Print = { picture: Picture; caption: string };

/** A figure set in poster numerals: '2 min', '145 → 41', 'Pre-qual'. */
export type Figure = {
  value: string;
  /** Set small after the value: 'min', 's', 'px'. */
  unit?: string;
  /** The old value. Shown before the value with an arrow between, read out as "down to". */
  was?: string;
  /** The value is a word rather than a number, so it is set smaller. */
  wordy?: boolean;
};

/** A run of text that may hold links: ['like ', { text: 'Velocity', href: 'https://…' }, '.'] */
export type Inline = (string | { text: string; href: string })[];
