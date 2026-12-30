import { useState } from 'react';
import { Backdrop, Figure, Medallion } from '../art';
import { Greeting } from '../components/Greeting';
import { Button, Frame, Icon, Stamp, blockLook, type Block } from '../components/ui';
import { acts, barnaby, guestById, guestEpisodes, guests, principleById } from '../content';
import { useProgress } from '../state/progress';
import type { GuestEpisode, Standing } from '../types/content';
import { EpisodePlayer } from './EpisodePlayer';

const ROMAN = ['', 'I', 'II', 'III', 'IV'];
const BLOCKS: Block[] = ['berry', 'berry', 'navy', 'brass', 'berry'];
const TAG: Record<Standing, string> = { guarded: 'bg-navy text-leaf', neutral: 'bg-paper text-navy', warm: 'bg-brass text-navy' };

/** "Act I · Lobby · ~2 min" */
export const ticket = (e: GuestEpisode) => `Act ${ROMAN[e.act]} · ${e.backdrop === 'breakfast' ? 'Breakfast room' : e.backdrop} · ~${e.minutes ?? 2} min`;

export function Guests() {
  const [open, setOpen] = useState<GuestEpisode | null>(null);
  const { standing, episodeBest } = useProgress();
  const next = guestEpisodes.find((e) => episodeBest(e.id) === undefined) ?? guestEpisodes.at(-1);
  const nextAct = acts.find((a) => a.number === (next?.act ?? 1))!;
  const shifts = Math.max(nextAct.plannedShifts ?? 0, guestEpisodes.filter((e) => e.act === nextAct.number).length);

  return (
    <>
      <Greeting line={barnaby.guests} pose="clipboard" foot={`${nextAct.title} · Shift\u00a0${next?.order ?? 1}\u00a0of\u00a0${shifts}`} />
      <section aria-labelledby="ledger" className="felt mt-5 rounded-[18px] bg-teal pb-4 pt-3.5 text-leaf shadow-[0_2px_0_rgb(20_47_67/0.35)]">
        <div className="gutter"><h2 id="ledger" className="title text-[34px]">Guest <em>ledger</em></h2><hr className="dots mb-3.5 mt-2.5" /></div>
        <ul className="gutter flex snap-x scroll-px-4 gap-3 overflow-x-auto pb-1" tabIndex={0}>
          {guests.map((g) => {
            const s = standing(g.id);
            return (
              <li key={g.id} className="patch stitch flex w-[142px] shrink-0 snap-start flex-col items-center bg-cream px-3 pb-4 pt-4 text-center text-navy sm:flex-1">
                <Medallion id={g.id} pose={s} size={96} />
                <p className="title mt-3 flex min-h-[1.96em] items-center text-[24px]">{g.name}</p>
                <p className="mt-1 text-[15px] leading-snug">{g.location}</p>
                <p className={`felt meta mt-3 -rotate-2 rounded-[5px] px-3 py-1 shadow-[1px_2px_0_rgb(20_47_67/0.35)] ${TAG[s]}`}>{s}</p>
              </li>
            );
          })}
        </ul>
      </section>
      <div className="mt-5 grid gap-5">
        {acts.map((act) => {
          const list = guestEpisodes.filter((e) => e.act === act.number);
          return (
            <Frame key={act.number} title={act.title} note={`Act ${ROMAN[act.number]}`} block={BLOCKS[act.number]}>
              {list.length === 0 ? <p className="felt px-4 py-4">No shifts on the schedule yet.</p> : (
                <ul className="felt grid grid-cols-1 gap-5 p-3 md:grid-cols-2">
                  {list.map((e) => {
                    const played = episodeBest(e.id) !== undefined;
                    const g = guestById(e.guest);
                    return (
                      <li key={e.id} className="patch min-w-0 bg-cream p-2">
                        <div className="relative h-64 overflow-hidden rounded-t-[8px] shadow-[inset_0_0_0_2px_var(--color-navy)]">
                          <Backdrop id={e.backdrop} />
                          <Figure id={e.guest} pose={e.openingExpression} className="absolute inset-x-0 bottom-3 mx-auto h-[82%] w-[70%]" />
                          <span className="absolute inset-0 shadow-[inset_0_7px_10px_rgb(20_47_67/0.35)]" />
                          {played && <Stamp size={82} className="absolute! right-2.5 top-2.5"><Icon name="check" size={27} /></Stamp>}
                        </div>
                        <p className={`${blockLook('navy')} meta rounded-b-[8px] px-3 py-2 text-center`}>{ticket(e)}</p>
                        <div className="px-2 pb-3 pt-4">
                          <h3 className="title text-[42px]">{e.title}</h3>
                          <hr className="dots my-3 text-teal" />
                          <p className="font-bold">{g.name}, <span className="whitespace-nowrap">{g.location}</span>{e.time && <span className="whitespace-nowrap font-normal"> at {e.time}</span>}</p>
                          <p>{principleById(e.principle).title}</p>
                          <Button className="mt-4 flex w-full items-center justify-center gap-3 text-[19px]!" tone={played ? 'leaf' : 'berry'} onClick={() => setOpen(e)}>
                            {played ? 'Replay shift' : 'Play shift'}<svg width="15" height="17" viewBox="0 0 15 17" aria-hidden><path d="M2 2v13l11-6.500Z" fill="currentColor" stroke="currentColor" strokeWidth="2.500" strokeLinejoin="round" /></svg>
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Frame>
          );
        })}
      </div>
      {open && <EpisodePlayer key={open.id} episode={open} onClose={() => setOpen(null)} />}
    </>
  );
}
