import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Picture, Print as PrintContent } from '@/content/types';
import { Pic } from '@/components/Site';

const ZoomContext = createContext<(picture: Picture) => void>(() => {});

/** Holds the one dialog that prints open large in. Wrap a page in it; anything inside can use <Print>. */
export function ZoomProvider({ children }: { children: ReactNode }) {
  const [picture, setPicture] = useState<Picture | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (picture && d && !d.open) d.showModal();
  }, [picture]);

  return (
    <ZoomContext.Provider value={setPicture}>
      {children}
      {/* Esc, the button, the backdrop and the picture itself all close it; focus returns to the print. */}
      <dialog
        ref={dialog}
        aria-label="Screenshot, enlarged"
        onClose={() => setPicture(null)}
        onClick={e => { if (e.target === e.currentTarget || e.target instanceof HTMLImageElement) e.currentTarget.close(); }}
      >
        <button type="button" onClick={() => dialog.current?.close()}>Close ✕</button>
        {picture && <Pic picture={picture} lazy={false} />}
      </dialog>
    </ZoomContext.Provider>
  );
}

/** A screenshot as a small taped-up print. Click it and it opens large. */
export function Print({ print, taped = false }: { print: PrintContent; taped?: boolean }) {
  const zoom = useContext(ZoomContext);
  return (
    <button className="print" type="button" onClick={() => zoom(print.picture)}>
      {taped && <i className="tape" />}
      <Pic picture={print.picture} />
      <span className="cap">{print.caption}</span>
    </button>
  );
}
