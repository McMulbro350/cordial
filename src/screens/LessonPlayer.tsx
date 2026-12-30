import { useState } from 'react';
import { Figure } from '../art';
import { Finish } from '../components/Finish';
import { Overlay } from '../components/Overlay';
import { Button, blockLook } from '../components/ui';
import { barnaby, principles } from '../content';
import { shuffled } from '../engine/shuffle';
import { useProgress } from '../state/progress';
import type { BuilderCheck, HandbookLesson, RewriteCheck, SpotCheck } from '../types/content';

interface Result { ok: boolean; text: string }
type CheckProps<T> = { check: T; seed: string; locked: boolean; onResult: (r: Result) => void };

const choice = (picked: boolean, ok: boolean) =>
  `w-full px-4 py-3 text-left -outline-offset-4 ${picked ? (ok ? 'bg-teal text-leaf' : 'bg-berry text-leaf') : ''}`;

function Spot({ check, locked, onResult }: CheckProps<SpotCheck>) {
  const [pick, setPick] = useState(-1);
  return (
    <div className="patch overflow-hidden border-2 border-teal bg-leaf">
      {check.segments.map((s, i) => (
        <button key={i} type="button" disabled={locked} className={`quote text-[26px] ${i ? 'dots border-teal/50!' : ''} ${choice(pick === i, !!s.defensive)}`}
          onClick={() => { setPick(i); onResult({ ok: !!s.defensive, text: s.defensive ? check.explain : 'Try another part.' }); }}>{s.text}</button>
      ))}
    </div>
  );
}

function Rewrite({ check, seed, locked, onResult }: CheckProps<RewriteCheck>) {
  const [options] = useState(() => shuffled(check.options, seed));
  const [pick, setPick] = useState(-1);
  return (
    <>
      {check.original && <p className="quote mb-5 text-[28px]">“{check.original}”</p>}
      <div className="patch overflow-hidden border-2 border-teal bg-leaf">
        {options.map((o, i) => (
          <button key={i} type="button" disabled={locked} className={`${i ? 'dots border-teal/50!' : ''} font-medium ${choice(pick === i, !!o.correct)}`}
            onClick={() => { setPick(i); onResult({ ok: !!o.correct, text: o.feedback }); }}>{o.text}</button>
        ))}
      </div>
    </>
  );
}

function Builder({ check, seed, locked, onResult }: CheckProps<BuilderCheck>) {
  const [chips] = useState(() => shuffled([...check.answer, ...(check.decoys ?? [])], seed));
  const [used, setUsed] = useState<number[]>([]);
  const chip = 'patch press min-h-11 rounded-[9px]! bg-leaf px-3.5 py-2 font-bold';
  return (
    <>
      <div className="flex min-h-32 flex-wrap rounded-[13px] border-2 border-dashed border-teal bg-paper content-start gap-2.5 p-3" aria-label="Your sentence">
        {used.length ? used.map((c) => <button key={c} type="button" disabled={locked} className={chip} onClick={() => setUsed(used.filter((u) => u !== c))}>{chips[c]}</button>) : <p>Tap the pieces in order.</p>}
      </div>
      <div className="my-5 flex flex-wrap gap-2.5">
        {chips.map((t, i) => <button key={i} type="button" disabled={locked || used.includes(i)} className={`${chip} ${used.includes(i) ? 'opacity-25' : ''}`} onClick={() => setUsed([...used, i])}>{t}</button>)}
      </div>
      {!locked && <Button tone="leaf" disabled={!used.length} onClick={() => {
        const ok = used.map((i) => chips[i]).join('|') === check.answer.join('|');
        onResult({ ok, text: ok ? check.explain : 'Try a different order, or leave a piece out.' });
      }}>Check it</Button>}
    </>
  );
}

export function LessonPlayer({ lesson, onClose }: { lesson: HandbookLesson; onClose: () => void }) {
  const { finishLesson, checkIns } = useProgress();
  const [step, setStep] = useState(0); // 0 is the summary card
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [before] = useState(checkIns);
  const total = lesson.checks.length;
  const check = lesson.checks[step - 1];

  const forward = () => {
    setResult(null);
    if (step === total) finishLesson(lesson.id);
    setStep(step + 1);
  };
  const props = { seed: `${lesson.id}-${step}`, locked: !!result, onResult: setResult };
  const key = `${step}-${attempt}`;

  return (
    <Overlay title={lesson.title} note={step > 0 && step <= total ? `${step} of ${total}` : undefined} progress={step / (total + 1)} onClose={onClose}>
      {step > total ? <Finish title="Lesson learned" line={lesson.signOff} isNew={checkIns > before} onDone={onClose} /> : (
        <>
          <div className="felt gutter flex-1 overflow-y-auto py-5">
            <div className="mx-auto max-w-xl">
              {step === 0 ? (
                <article className="felt rounded-[18px] bg-teal p-[7px]"><div className="overflow-hidden rounded-[12px] bg-leaf">
                  <header className={`${blockLook('berry')} relative min-h-44 px-4 pb-4 pt-3.5`}>
                    <p className="meta">Principle {principles.findIndex((p) => p.id === lesson.principle) + 1}</p>
                    <hr className="dots my-3 mr-[116px]" />
                    <h2 className={`title pr-[112px] ${lesson.title.length > 42 ? 'text-[29px]' : 'text-[38px]'}`}>{lesson.title}</h2>
                    <Figure id="barnaby" pose="neutral" className="absolute bottom-0 right-2 h-[140px] w-[112px]" />
                  </header>
                  <div className="felt px-4 pb-3 pt-4">
                    <p className="quote text-[27px]">{lesson.summary.lead}</p>
                    <ul className="mt-4">{lesson.summary.points.map((p) => <li key={p} className="font-bold"><span className="dots block text-teal" /><span className="block py-3.5">{p}</span></li>)}</ul>
                  </div>
                </div></article>
              ) : (
                <>
                  <h2 className={`title mb-5 ${check.prompt.length > 60 ? 'text-[30px] leading-[1.06]!' : 'text-[38px]'}`}>{check.prompt}</h2>
                  {check.type === 'spot' && <Spot key={key} check={check} {...props} />}
                  {check.type === 'rewrite' && <Rewrite key={key} check={check} {...props} />}
                  {check.type === 'builder' && <Builder key={key} check={check} {...props} />}
                </>
              )}
            </div>
          </div>
          {(step === 0 || result) && (
            <footer className={`gutter felt shrink-0 pb-5 pt-4 ${!result ? 'bg-paper' : result.ok ? 'bg-teal text-leaf' : 'bg-berry text-leaf'}`}>
              <div className="mx-auto max-w-xl" aria-live="polite">
                {result && <div className="mb-4 flex items-end gap-3"><Figure id="barnaby" pose={result.ok ? 'delighted' : 'surprised'} className="-mt-10 h-[112px] w-[90px] shrink-0" />
                  <p className="min-w-0"><strong className="quote block text-[26px]">{(result.ok ? barnaby.correct : barnaby.incorrect)[step % 2]}</strong>{result.text}</p></div>}
                {result && !result.ok
                  ? <Button tone="leaf" className="w-full" onClick={() => { setResult(null); setAttempt(attempt + 1); }}>Try again</Button>
                  : <Button tone={result ? 'brass' : 'berry'} className="w-full" onClick={forward}>{step === 0 ? 'Start' : step === total ? 'Finish' : 'Continue'}</Button>}
              </div>
            </footer>
          )}
        </>
      )}
    </Overlay>
  );
}
