/**
 * A Responder decides how the guest takes what the player said.
 * Today: look up the scripted option. Later: implement the same interface with
 * an AI call that reads `playerText` plus `node.freeform.goal`, and returns
 * generated `lines`. The engine and the screen don't change.
 */
import type { ChoiceNode, GuestEpisode } from '../types/content';
import type { DialogueState, SpokenLine } from './dialogue';

export interface ReplyRequest {
  episode: GuestEpisode;
  node: ChoiceNode;
  state: DialogueState;
  playerText: string;
  /** Set when a scripted option was tapped. */
  optionIndex?: number;
}

export interface Reply {
  moodDelta: number;
  next: string;
  lines?: SpokenLine[];
}

export interface Responder {
  acceptsFreeform: boolean;
  respond(req: ReplyRequest): Promise<Reply>;
}

export const scriptedResponder: Responder = {
  acceptsFreeform: false,
  async respond({ node, optionIndex }) {
    const option = node.options[optionIndex ?? -1];
    if (!option) throw new Error('The scripted responder needs an option.');
    return { moodDelta: option.moodDelta, next: option.next };
  },
};
