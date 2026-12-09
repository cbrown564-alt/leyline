import type { ReactNode } from 'react';

/** One fly-poster on the wall: a printed sheet, stuck over the last.

    `id` is its address on the page (/#tickets); `aliases` are older addresses that still land here.
    `className` picks its inks and layout from poster.css. The paste-up itself (sticking, tilting,
    covering, the torn edges) is done by usePasteUp on the wall. */
export function Sheet({ id, aliases = [], className, labelledBy, label, tapes = true, flood, children }: {
  id: string;
  aliases?: string[];
  className: string;
  /** The id of the sheet's heading, or failing that a `label` for it. */
  labelledBy?: string;
  label?: string;
  /** Strips of tape at the top corners. The first sheet has none: nothing is under it. */
  tapes?: boolean;
  /** The hero only: the act whose inks have flooded the sheet. */
  flood?: string | null;
  children: ReactNode;
}) {
  return (
    <>
      {aliases.map(alias => <span key={alias} className="anchor" id={alias} />)}
      <span className="anchor" id={id} />
      <section className={`sheet ${className}`} aria-labelledby={labelledBy} aria-label={label}>
        <div className="back" />
        {tapes && <><i className="tape tl" /><i className="tape tr" /></>}
        <div className="paper" data-act={flood ?? undefined}>{children}</div>
      </section>
    </>
  );
}

/** The sheet's top line: what it is on the left, a stamp or a note on the right. */
export const Kick = ({ children }: { children: ReactNode }) => <div className="kick mono">{children}</div>;
