import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './ui';

/** Full-screen layer for lessons and episodes: a cream panel in a teal felt frame. */
export function Overlay({ title, note, progress, onClose, children }: { title: string; note?: string; progress: number; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }}
      className="felt sides m-0 h-full max-h-none w-full max-w-none bg-teal pb-[calc(env(safe-area-inset-bottom,0px)+8px)] pt-[env(safe-area-inset-top,0px)] text-navy">
      <div className="flex h-full flex-col">
        <header className="shrink-0 pb-2.5 text-leaf">
          <div className="flex items-center gap-1 pr-2 pt-1.5">
            <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 shrink-0 place-items-center"><Icon name="close" size={22} /></button>
            <p className="title min-w-0 flex-1 truncate text-nowrap! py-1 text-[26px]">{title}</p>
            {note && <p className="meta shrink-0">{note}</p>}
          </div>
          <div className="mx-2 h-2 overflow-hidden rounded-full bg-navy" role="progressbar" aria-label="Progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-brass transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
          </div>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] bg-cream">{children}</div>
      </div>
    </dialog>
  );
}
