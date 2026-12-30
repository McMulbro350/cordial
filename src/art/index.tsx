/**
 * Art slots. Drop files into custom/ and they take over automatically.
 *   guests/<id>-<mood>.png     arthur, evelyn, maya, julian, leo
 *                              moods: neutral, annoyed, surprised, warm
 *                              420 x 660, transparent, feet on the bottom edge
 *   guests/<id>-guarded.png    optional, Guest Ledger only
 *   guests/barnaby-<pose>.png  neutral, surprised, warm, delighted, hero, clipboard
 *   guests/<id>-idle.png       4-frame idle strip, 1848 x 726 (four 462 x 726 cells)
 *   guests/<id>-<mood>-idle.png  same strip format, for one mood (annoyed, surprised)
 *   backdrops/<id>.png         lobby, breakfast, hallway, ballroom, kitchen (4:3)
 * A guest's idle strip plays in full for neutral and warm. For any other mood
 * without its own file, it keeps moving with a plain blink (frames 1 and 2 only).
 * .png beats .webp of the same name. A missing mood uses neutral, and a guest
 * with no art at all gets a felt name badge.
 */
import type { CSSProperties } from 'react';
import { IDLE, IDLE_DEFAULT } from '../config';
import type { BackdropId, Expression, GuestId, Standing } from '../types/content';
import { FeltBadge } from './FeltBadge';

export type CharacterId = GuestId | 'barnaby';
export type Pose = Expression | Standing | 'delighted' | 'hero' | 'clipboard';

const files = import.meta.glob<string>('./custom/**/*.{webp,jpg,svg,png}', { eager: true, query: '?url', import: 'default' });
const byName: Record<string, string> = {};
for (const [path, url] of Object.entries(files).sort(([a], [b]) => Number(a.endsWith('.png')) - Number(b.endsWith('.png'))))
  byName[path.replace('./custom/', '').replace(/\.\w+$/, '')] = url;

export function characterArt(id: CharacterId, pose: Pose = 'neutral'): string | undefined {
  return byName[`guests/${id}-${pose}`] ?? (pose === 'guarded' ? byName[`guests/${id}-annoyed`] : undefined) ?? byName[`guests/${id}-neutral`];
}

/** Moods where the happy third frame fits. */
const CALM: readonly (Pose | undefined)[] = [undefined, 'neutral', 'warm', 'delighted', 'hero', 'clipboard'];

/** The strip for a pose: its own if there is one, otherwise the everyday idle. */
function stripFor(id: CharacterId, pose?: Pose): { src: string; full: boolean } | undefined {
  const mood = pose === 'guarded' ? 'annoyed' : pose;
  const own = byName[`guests/${id}-${mood}-idle`];
  if (own) return { src: own, full: true };
  const idle = byName[`guests/${id}-idle`];
  return idle ? { src: idle, full: CALM.includes(pose) } : undefined;
}

/** One frame is 4% of the full idle and 5% of the plain blink. */
const timing = (id: CharacterId) => {
  const { frame, tilt } = IDLE[id] ?? IDLE_DEFAULT;
  return { '--idle': `${frame * 25}ms`, '--blink': `${frame * 20}ms`, '--tilt': `${tilt}deg` } as CSSProperties;
};

/** A strip sprite, fitted inside its box and standing on the bottom edge. */
function IdleSprite({ id, src, happy, className }: { id: CharacterId; src: string; happy: boolean; className: string }) {
  return (
    <span className={`sprite-box ${className}`} style={timing(id)}>
      <span className="sprite sprite-bob">
        <span className={`sprite-strip ${happy ? 'sprite-play' : 'sprite-blink'}`} style={{ backgroundImage: `url(${src})` }} />
      </span>
    </span>
  );
}

export function Backdrop({ id }: { id: BackdropId }) {
  const src = byName[`backdrops/${id}`];
  // Until a room is painted, the stage shows its plain warm ground.
  return src ? <img src={src} alt="" /> : null;
}

/** Whole character, feet on the bottom edge. Give it a sized parent. */
export function Figure({ id, pose, className = '' }: { id: CharacterId; pose?: Pose; className?: string }) {
  const strip = stripFor(id, pose);
  const still = byName[`guests/${id}-${pose ?? 'neutral'}`];
  if (strip && (!still || pose === 'neutral' || !pose)) return <IdleSprite id={id} src={strip.src} happy={strip.full} className={className} />;
  const src = characterArt(id, pose);
  if (src) return <img src={src} alt="" className={`object-contain object-bottom drop-shadow-[0_3px_0_rgb(20_47_67/0.25)] ${className}`} />;
  return <span className={`grid place-items-center ${className}`}><span className="block aspect-square max-h-[74%] w-full max-w-[300px]"><FeltBadge id={id} /></span></span>;
}

/** True when the picture can show this mood, so the mood stamp never contradicts the face. */
export function showsMood(id: CharacterId, mood: Expression): boolean {
  if (mood === 'neutral' || mood === 'warm') return true;
  const drawn = byName[`guests/${id}-${mood}`] ?? byName[`guests/${id}-${mood}-idle`];
  return !!drawn || (!characterArt(id) && !stripFor(id));
}

/** Head and shoulders, cut off by the bottom of its box. */
export const Bust = ({ id, pose, className = '' }: { id: CharacterId; pose?: Pose; className?: string }) =>
  characterArt(id, pose) || stripFor(id, pose)
    ? <span className={`block overflow-hidden ${/\babsolute\b/.test(className) ? '' : 'relative'} ${className}`}><Figure id={id} pose={pose} className="absolute! -inset-x-[10%] -top-[22%] h-[158%]" /></span>
    : <Figure id={id} pose={pose} className={className} />;

const GROUND: Record<CharacterId, string> = { arthur: '#D9B36A', evelyn: '#8FB7B2', maya: '#E3C78F', julian: '#7FA9A4', leo: '#176B6D', barnaby: '#E3C078' };

/** Head and shoulders sewn into a round felt medallion. */
export function Medallion({ id, pose, size }: { id: CharacterId; pose?: Pose; size: number }) {
  const src = characterArt(id, pose);
  const strip = stripFor(id, pose);
  if (!src && !strip) return <span className="block shrink-0" style={{ width: size, height: size }}><FeltBadge id={id} /></span>;
  return (
    <span className="felt relative block shrink-0 rounded-full shadow-[0_2px_0_rgb(20_47_67/0.35)]" style={{ width: size, height: size, backgroundColor: GROUND[id] }}>
      <span className="absolute inset-[7%] rounded-full border-2 border-dashed border-leaf/85" />
      <span className="absolute inset-0 overflow-hidden rounded-full">{src ? <img src={src} alt="" className="absolute left-[4%] top-[9%] w-[92%] max-w-none" />
        : <span className={`sprite-strip absolute! left-[5%] top-0 h-auto! w-[94%]! aspect-[462/726] ${strip!.full ? 'sprite-play' : 'sprite-blink'}`} style={{ ...timing(id), backgroundImage: `url(${strip!.src})` }} />}</span>
    </span>
  );
}
