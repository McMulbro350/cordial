import { useEffect, useRef, useState } from 'react';
import { CheckInCard } from './components/CheckInCard';
import { Icon, Stamp } from './components/ui';
import { contentProblems } from './content';
import { Guests } from './screens/Guests';
import { Handbook } from './screens/Handbook';
import { Missions } from './screens/Missions';
import { useProgress } from './state/progress';

const TABS = [
  { id: 'handbook', label: 'Handbook', icon: 'book', Screen: Handbook },
  { id: 'guests', label: 'Guests', icon: 'bell', Screen: Guests },
  { id: 'missions', label: 'Missions', icon: 'key', Screen: Missions },
] as const;

export function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('handbook');
  const [card, setCard] = useState(false);
  const { checkIns } = useProgress();
  const main = useRef<HTMLElement>(null);
  useEffect(() => { main.current?.scrollTo(0, 0); }, [tab]);
  const { Screen } = TABS.find((t) => t.id === tab)!;

  return (
    <div className="felt sides flex h-full flex-col bg-teal">
      <header className="shrink-0 px-2 pb-1.5 pt-[calc(env(safe-area-inset-top,0px)+6px)] text-leaf">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <p className="title pb-1 text-[42px] italic leading-none">Cordial</p>
          <button type="button" onClick={() => setCard(true)} className="flex min-h-14 items-center gap-2.5">
            <span className="meta">{checkIns === 1 ? 'Check-In' : 'Check-Ins'}</span><Stamp size={62}><span className="text-[25px]">{checkIns}</span></Stamp>
          </button>
        </div>
      </header>
      <main ref={main} className="felt min-h-0 flex-1 overflow-y-auto overflow-x-hidden rounded-[14px] bg-cream">
        {contentProblems.length > 0 && (
          <div role="alert" className="gutter bg-berry py-3 text-leaf"><strong>Some content files need fixing. They're hidden until then.</strong><ul>{contentProblems.map((p) => <li key={p}>{p}</li>)}</ul></div>
        )}
        <div className="mx-auto max-w-[1080px] px-2.5 pb-8 pt-2.5 sm:px-5 sm:pt-5"><Screen /></div>
      </main>
      <nav aria-label="Main" className="shrink-0 pb-[calc(env(safe-area-inset-bottom,0px)+6px)] pt-1.5 text-leaf">
        <div className="mx-auto grid max-w-2xl grid-cols-3 gap-1.5">
          {TABS.map((t) => {
            const on = tab === t.id;
            return (
              <button key={t.id} type="button" aria-current={on ? 'page' : undefined} onClick={() => setTab(t.id)}
                className={`stitch flex min-h-[62px] flex-col items-center justify-center gap-0.5 rounded-[13px] ${on ? 'felt bg-cream text-berry shadow-[inset_0_3px_4px_rgb(20_47_67/0.35)]' : 'after:hidden'}`}>
                <Icon name={t.icon} size={25} /><span className="meta">{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      {card && <CheckInCard onClose={() => setCard(false)} />}
    </div>
  );
}
