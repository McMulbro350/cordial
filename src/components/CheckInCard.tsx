import { useEffect, useRef, useState } from 'react';
import { CHECK_IN_MODE } from '../config';
import { useProgress } from '../state/progress';
import { Button, Icon, Stamp, StampSlot } from './ui';

export function CheckInCard({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [asking, setAsking] = useState(false);
  const { week, checkIns, checkedInToday, reset } = useProgress();
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} aria-labelledby="ci-title" onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => e.target === ref.current && onClose()}
      className="felt m-auto rounded-[18px] border-[7px] border-teal bg-cream w-[min(420px,calc(100%-32px))] p-0 text-navy backdrop:bg-navy/75">
      <div className="p-5">
        <h2 id="ci-title" className="title text-[46px]">{checkIns} {checkIns === 1 ? 'Check-In' : 'Check-Ins'}</h2>
        <p className="mt-2">{checkedInToday ? "You're checked in for today." : 'Finish a lesson, a shift or a mission to check in today.'}{CHECK_IN_MODE === 'daily' && ' Miss a day and the count starts over.'}</p>
        <hr className="dots my-4 text-teal" />
        <ol className="flex justify-between">{week.map((d) => <li key={d.key} className="grid justify-items-center text-center">{d.done ? <Stamp size={42}><Icon name="check" size={14} /></Stamp> : <StampSlot size={36} />}<span className="meta mt-1 block">{d.label}</span></li>)}</ol>
        <div className="mt-6 grid gap-3">
          <Button onClick={onClose}>Close</Button>
          {asking ? <Button tone="leaf" onClick={() => { reset(); onClose(); }}>Yes, erase all progress</Button> : <button type="button" className="min-h-11 underline" onClick={() => setAsking(true)}>Reset progress</button>}
        </div>
      </div>
    </dialog>
  );
}
