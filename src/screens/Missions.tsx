import { Greeting } from '../components/Greeting';
import { Frame, Icon, Stamp, StampSlot } from '../components/ui';
import { barnaby, principleById } from '../content';
import { currentMissions, useProgress } from '../state/progress';
import type { Mission } from '../types/content';

function MissionCard({ m }: { m: Mission }) {
  const { missionDone, toggleMission } = useProgress();
  const done = missionDone(m);
  return (
    <li className="min-w-0">
      <button type="button" aria-pressed={done} onClick={() => toggleMission(m)} className={`patch stitch press flex w-full items-center gap-3 p-4 text-left ${done ? 'bg-paper' : 'bg-cream'}`}>
        <span className="min-w-0 flex-1">
          <span className="title block text-[29px]">{m.title}</span>
          <span className="dots my-2.5 block text-teal" />
          {m.detail && <span className="mb-1.5 block">{m.detail}</span>}
          <span className="block leading-snug">{principleById(m.principle).title}</span>
          <span className="meta mt-1.5 block text-berry">{done ? 'Done · Tap to undo' : 'Tap when done'}</span>
        </span>
        {done ? <Stamp size={92} className="stamped"><Icon name="check" size={30} /></Stamp> : <span className="grid size-[92px] shrink-0 place-items-center"><StampSlot size={76} /></span>}
      </button>
    </li>
  );
}

export function Missions() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).replace(',', ' ·');
  return (
    <>
      <Greeting line={barnaby.missions} foot={today} pose="hero" />
      <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2">
        {([['daily', 'Today', 'Daily', 'berry'], ['weekly', 'This week', 'Weekly', 'navy']] as const).map(([cadence, title, note, block]) => {
          const list = currentMissions(cadence);
          return (
            <Frame key={cadence} title={title} note={note} block={block}>
              {list.length ? <ul className="felt grid grid-cols-1 gap-4 p-3 pb-4">{list.map((m) => <MissionCard key={m.id} m={m} />)}</ul> : <p className="p-4">No missions posted yet.</p>}
            </Frame>
          );
        })}
      </div>
    </>
  );
}
