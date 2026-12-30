import { useState } from 'react';
import { Greeting } from '../components/Greeting';
import { Button, Frame, Icon, Stamp, StampSlot, type Block } from '../components/ui';
import { barnaby, handbookLessons, parts, principles } from '../content';
import { useProgress } from '../state/progress';
import type { HandbookLesson } from '../types/content';
import { LessonPlayer } from './LessonPlayer';

const ROW = 80;
const xAt = (i: number) => 28 + [0, 14, 22, 14][i % 4];
const ROMAN = ['', 'I', 'II', 'III', 'IV'];
const BLOCKS: Block[] = ['berry', 'berry', 'navy', 'brass', 'berry'];

export function Handbook() {
  const [open, setOpen] = useState<HandbookLesson | null>(null);
  const { lessonDone } = useProgress();
  const next = handbookLessons.find((l) => !lessonDone(l.id));
  const learned = handbookLessons.filter((l) => lessonDone(l.id)).length;

  return (
    <>
      <Greeting line={barnaby.handbook} foot={`${learned} of ${principles.length} learned`} pose="hero">
        {handbookLessons.length > 0 && <Button tone="brass" className="w-full sm:w-auto" onClick={() => setOpen(next ?? handbookLessons[0])}>{next ? 'Start next lesson' : 'Review a lesson'}</Button>}
      </Greeting>
      <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        {parts.map((part) => {
          const list = principles.filter((p) => p.part === part.number);
          return (
            <Frame key={part.number} title={part.title} note={`Part ${ROMAN[part.number]}`} block={BLOCKS[part.number]}>
              <ol className="felt relative px-3 py-1.5">
                <svg className="absolute left-3 top-1.5 h-full w-24" aria-hidden>
                  <path fill="none" stroke="var(--color-teal)" strokeWidth="3" strokeDasharray="7 6" strokeLinecap="round"
                    d={list.map((_, i) => { const y = i * ROW + ROW / 2; return i ? `C${xAt(i - 1)} ${y - ROW / 2} ${xAt(i)} ${y - ROW / 2} ${xAt(i)} ${y}` : `M${xAt(0)} ${y}`; }).join('')} />
                </svg>
                {list.map((p, i) => {
                  const lesson = handbookLessons.find((l) => l.principle === p.id);
                  const done = !!lesson && lessonDone(lesson.id);
                  return (
                    <li key={p.id} style={{ height: ROW }} className="relative">
                      {i > 0 && <span className="dots absolute left-[88px] right-1 top-0 text-teal/60" />}
                      <button type="button" disabled={!lesson} onClick={() => lesson && setOpen(lesson)} className="flex h-full w-full items-center text-left -outline-offset-2 disabled:cursor-default">
                        <span className="relative h-full w-[88px] shrink-0"><span className="absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: xAt(i) }}>
                          {done ? <Stamp size={56}><Icon name="check" size={18} /></Stamp> : <StampSlot size={46} solid={!!lesson}>{principles.indexOf(p) + 1}</StampSlot>}
                        </span></span>
                        <span className="min-w-0 flex-1">
                          <span className={`block leading-snug ${lesson ? 'text-[17px] font-bold' : 'text-navy/85'}`}>{p.title}</span>
                          {lesson && <span className="meta mt-0.5 block text-berry">{done ? 'Done · Review' : lesson === next ? 'Up next' : 'Ready'}</span>}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </Frame>
          );
        })}
      </div>
      {open && <LessonPlayer lesson={open} onClose={() => setOpen(null)} />}
    </>
  );
}
