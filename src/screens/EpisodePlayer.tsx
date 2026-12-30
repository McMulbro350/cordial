import { useState } from 'react';
import { showsMood } from '../art';
import { Stage } from '../art/Stage';
import { Finish } from '../components/Finish';
import { Overlay } from '../components/Overlay';
import { blockLook } from '../components/ui';
import { guestById } from '../content';
import { advance, applyReply, begin, choiceCount, view } from '../engine/dialogue';
import { scriptedResponder, type Responder } from '../engine/responder';
import { shuffled } from '../engine/shuffle';
import { useProgress } from '../state/progress';
import type { Expression, GuestEpisode, SpeakerId } from '../types/content';
import { ticket } from './Guests';

const MOOD: Record<Expression, string> = {
  neutral: 'bg-leaf text-navy', annoyed: 'bg-navy text-leaf', surprised: 'bg-teal text-leaf', warm: 'bg-brass text-navy',
};

const nameOf = (s: SpeakerId) =>
  s === 'narrator' ? null : s === 'player' ? 'You' : s === 'barnaby' ? 'Barnaby' : guestById(s).name;

export function EpisodePlayer({ episode, onClose, responder = scriptedResponder }: { episode: GuestEpisode; onClose: () => void; responder?: Responder }) {
  const { finishEpisode, checkIns, standing } = useProgress();
  const [state, setState] = useState(() => begin(episode));
  const [before, setBefore] = useState(checkIns);
  const [waiting, setWaiting] = useState(false);
  const now = view(episode, state);
  const guest = guestById(episode.guest);

  const next = () => {
    const s = advance(episode, state);
    setState(s);
    if (view(episode, s).kind === 'end') finishEpisode(episode.id, s.mood);
  };
  const reply = async (optionIndex: number, playerText: string) => {
    if (now.kind !== 'choice' || waiting) return;
    setWaiting(true);
    try {
      const r = await responder.respond({ episode, node: now.node, state, playerText, optionIndex });
      const s = applyReply(episode, state, playerText, r);
      setState(s);
      if (view(episode, s).kind === 'end') finishEpisode(episode.id, s.mood);
    } finally {
      setWaiting(false);
    }
  };

  const total = choiceCount(episode) + 1;
  const progress = now.kind === 'end' ? 1 : Math.min(state.choicesMade + 0.4, total - 0.2) / total;

  if (now.kind === 'end') {
    return (
      <Overlay title={episode.title} progress={1} onClose={onClose}>
        <Finish title="Shift complete" line={episode.takeaway} isNew={checkIns > before} note={`${guest.name}: ${standing(guest.id)}`} onDone={onClose}
          onReplay={() => { setBefore(checkIns); setState(begin(episode)); }} />
      </Overlay>
    );
  }

  const spoken = now.kind === 'line' ? now.line : state.transcript.findLast((l) => l.speaker !== 'player');
  const who = spoken && nameOf(spoken.speaker);

  return (
    <Overlay title={episode.title} progress={progress} onClose={onClose}>
      <div className="min-h-0 flex-1" role="img" aria-label={`${guest.name}, ${state.expression}`} onClick={now.kind === 'line' ? next : undefined}>
        <Stage room={episode.backdrop} id={episode.guest} pose={state.expression} animateIn className="h-full">
          {showsMood(episode.guest, state.expression) && (
            <p key={state.expression} className={`stamped meta absolute bottom-3 right-[max(12px,calc(50%-240px))] border-[1.5px] border-navy px-2.5 py-1 ${MOOD[state.expression]}`}>{state.expression}</p>
          )}
        </Stage>
      </div>
      <p className={`${blockLook('navy')} meta shrink-0 px-3 py-1.5 text-center`}>{ticket(episode)}</p>
      <div className="ink shrink-0 px-3 pb-4 pt-3.5">
        <div className="mx-auto max-w-2xl">
          {now.kind === 'line' ? (
            <button type="button" autoFocus onClick={next} className="card press flex min-h-44 w-full flex-col bg-leaf px-5 pb-4 pt-4 text-left">
              <span className="ink meta self-start rounded-[5px] bg-berry px-2.5 py-1 text-leaf">{who ?? 'The scene'}</span>
              <span className={`mt-3 block flex-1 ${who ? 'quote text-[28px]' : 'text-lg leading-snug'}`} aria-live="polite">{who ? `“${now.line.text}”` : now.line.text}</span>
              <span className="meta mt-3 self-end text-berry">Tap to continue</span>
            </button>
          ) : (
            <>
              <p className="ink meta inline-block rounded-[5px] bg-berry px-2.5 py-1 text-leaf">{who ?? 'The scene'}</p>
              <p className="quote mt-2 text-[25px]">{now.node.prompt ?? (who ? `“${spoken?.text}”` : spoken?.text)}</p>
              <div className="card mt-3 overflow-hidden bg-leaf">
                {shuffled(now.node.options.map((o, i) => ({ o, i })), `${episode.id}-${state.nodeId}`).map(({ o, i }, n) => (
                  <button key={i} type="button" disabled={waiting} onClick={() => reply(i, o.text)} className="group block w-full px-4 text-left text-navy -outline-offset-4 transition-colors hover:bg-paper active:bg-berry active:text-leaf">
                    {n > 0 && <span className="dots block text-teal" />}<span className="flex min-h-14 items-center py-3 font-bold leading-snug">{o.text}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Overlay>
  );
}
