import { Figure } from '../art';
import { useProgress } from '../state/progress';
import { Button, Stamp, blockLook } from './ui';

/** Shared closing poster: the medallion, then Barnaby's sentence. */
export function Finish({ title, line, isNew, note, onDone, onReplay }: { title: string; line: string; isNew: boolean; note?: string; onDone: () => void; onReplay?: () => void }) {
  const { checkIns } = useProgress();
  return (
    <div className="felt flex flex-1 flex-col overflow-y-auto">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 py-7 text-center">
        <Stamp size={176} ring="THE GRAND CORDIAL ★ CHECKED IN ★ " className="stamped"><span className="block text-[58px]">{checkIns}</span></Stamp>
        <h2 className="title mt-5 text-[50px]">{title}</h2>
        <hr className="dots my-3.5 w-full text-teal" />
        <p className="meta">{isNew ? '+1 Check-In' : 'Checked in today'}</p>
        {note && <p className="meta mt-1 text-berry">{note}</p>}
      </div>
      <div className={`${blockLook('berry')} shrink-0`}>
        <div className="mx-auto max-w-lg px-4 pb-5">
          <div className="flex items-end gap-4"><Figure id="barnaby" pose="delighted" className="-mt-8 h-[132px] w-[106px] shrink-0" /><p className="quote min-w-0 self-center py-4 text-[26px]">“{line}”</p></div>
          <hr className="dots mb-5" />
          <div className="grid gap-4"><Button tone="brass" onClick={onDone}>Done</Button>{onReplay && <Button tone="leaf" onClick={onReplay}>Play again</Button>}</div>
        </div>
      </div>
    </div>
  );
}
