/**
 * Dialogue engine: pure functions, no React, no storage, no art.
 * The screen only ever asks "what's on now?" and says "next" or "they replied".
 */
import type { ChoiceNode, Expression, GuestEpisode, SpeakerId } from '../types/content';
import type { Reply } from './responder';

export interface SpokenLine {
  speaker: SpeakerId;
  text: string;
  expression?: Expression;
}

export interface DialogueState {
  nodeId: string;
  /** Lines a responder generated, played before the story moves on. */
  queue: SpokenLine[];
  expression: Expression;
  mood: number;
  choicesMade: number;
  transcript: SpokenLine[];
}

export type View =
  | { kind: 'line'; line: SpokenLine }
  | { kind: 'choice'; node: ChoiceNode }
  | { kind: 'end' };

export function view(ep: GuestEpisode, s: DialogueState): View {
  if (s.queue.length) return { kind: 'line', line: s.queue[0] };
  const node = ep.nodes[s.nodeId];
  if (node.type === 'line') return { kind: 'line', line: node };
  if (node.type === 'choice') return { kind: 'choice', node };
  return { kind: 'end' };
}

/** Applies the expression swap and log entry for whatever is now showing. */
function enter(ep: GuestEpisode, s: DialogueState): DialogueState {
  const v = view(ep, s);
  if (v.kind !== 'line') return s;
  const { speaker, text, expression } = v.line;
  return { ...s, expression: expression ?? s.expression, transcript: [...s.transcript, { speaker, text, expression }] };
}

export function begin(ep: GuestEpisode): DialogueState {
  return enter(ep, {
    nodeId: ep.start, queue: [], expression: ep.openingExpression, mood: 0, choicesMade: 0, transcript: [],
  });
}

export function advance(ep: GuestEpisode, s: DialogueState): DialogueState {
  if (s.queue.length) return enter(ep, { ...s, queue: s.queue.slice(1) });
  const node = ep.nodes[s.nodeId];
  return node.type === 'line' ? enter(ep, { ...s, nodeId: node.next }) : s;
}

export function applyReply(ep: GuestEpisode, s: DialogueState, playerText: string, reply: Reply): DialogueState {
  return enter(ep, {
    ...s,
    nodeId: reply.next,
    queue: reply.lines ?? [],
    mood: s.mood + reply.moodDelta,
    choicesMade: s.choicesMade + 1,
    transcript: [...s.transcript, { speaker: 'player', text: playerText }],
  });
}

export const choiceCount = (ep: GuestEpisode) => Object.values(ep.nodes).filter((n) => n.type === 'choice').length;
