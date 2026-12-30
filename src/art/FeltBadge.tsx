/**
 * Stand-in for anyone without final art: a stitched felt badge with an emblem
 * and a first name. Replaced as soon as a file lands in custom/guests/.
 */
import { useId, type ReactNode } from 'react';
import type { CharacterId } from './index';
import feltUrl from './felt.png';

const C = { cream: '#F4EFE6', sand: '#DCCDA9', berry: '#9B234E', wine: '#741838', brass: '#C88A1E', navy: '#142F43', wood: '#7A4A2E', bark: '#4A2C1B', teal: '#176B6D' };

/** Appliqué piece: a small shadow, the felt, then thread along the edge. */
const P = ({ d, c, s }: { d: string; c: string; s?: string }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={d} fill={C.navy} stroke={C.navy} strokeWidth="3" opacity=".35" transform="translate(0 1.6)" />
    <path d={d} fill={c} stroke={c} strokeWidth="3" />{s && <path d={d} fill="none" stroke={s} strokeOpacity=".8" strokeWidth=".8" strokeDasharray="2.4 2" />}
  </g>
);
const spot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const BADGE: Record<CharacterId, { ground: string; name: string; emblem: ReactNode }> = {
  // Round spectacles over a bow tie
  arthur: { ground: '#8A5A36', name: 'Arthur', emblem: <>
    <g fill="none" stroke={C.navy} strokeWidth="3.200" strokeLinecap="round"><circle cx="39" cy="30" r="9" fill={C.cream} /><circle cx="61" cy="30" r="9" fill={C.cream} /><path d="M48 29q2-2 4 0M30 28l-5-2M70 28l5-2" /></g>
    <P d="M48 53L31 45V62ZM52 53L69 45V62Z" c={C.berry} s={C.cream} /><P d={spot(50, 53.500, 3.500)} c={C.wine} /></> },
  // Briefcase with a brass clasp
  evelyn: { ground: C.navy, name: 'Evelyn', emblem: <>
    <path d="M41 31V25q0-3 3-3h12q3 0 3 3v6" fill="none" stroke={C.sand} strokeWidth="3.600" strokeLinecap="round" />
    <P d="M27 32H73V60H27Z" c={C.wood} s={C.sand} /><path d="M26 44H74" stroke={C.bark} strokeWidth="2.500" /><P d="M46 41H54V48H46Z" c={C.brass} /></> },
  // Clipboard with a checklist
  maya: { ground: C.berry, name: 'Maya', emblem: <>
    <P d="M32 24H68V63H32Z" c={C.wood} s={C.sand} /><path d="M37 31H63V60H37Z" fill={C.cream} /><P d="M43 21H57V27H43Z" c={C.brass} />
    <path d="M41 38l2 2 3-4M41 46l2 2 3-4M41 54l2 2 3-4" fill="none" stroke={C.berry} strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round" /><path d="M50 39H59M50 47H59M50 55H56" stroke={C.navy} strokeWidth="1.900" strokeLinecap="round" /></> },
  // Travel notebook and pencil
  julian: { ground: '#5C6236', name: 'Julian', emblem: <>
    <P d="M31 24H62V62H31Z" c={C.navy} s={C.cream} /><path d="M37 23V63" stroke={C.cream} strokeOpacity=".5" strokeWidth="1.500" /><P d="M43 32H57V40H43Z" c={C.cream} />
    <g transform="rotate(16 70 42)"><P d="M67 24H73V54H67Z" c={C.brass} /><path d="M65.500 55H74.500L70 64Z" fill={C.sand} /><path d="M68.600 61.200H71.400L70 64Z" fill={C.navy} /><path d="M65.500 22.500H74.500V27H65.500Z" fill={C.berry} /></g></> },
  // Kitchen hat
  leo: { ground: C.teal, name: 'Leo', emblem: <>
    <P d="M30 48C18 46 18 29 31 29C35 17 49 16 53 23C63 15 78 22 74 33C85 37 81 47 70 48V52H30Z" c={C.cream} /><P d="M31 52H69V61H31Z" c={C.berry} s={C.cream} /><path d="M41 45V36M50 45V34M59 45V36" stroke="#C9B98F" strokeWidth="1.700" strokeLinecap="round" /></> },
  // Reception bell
  barnaby: { ground: C.berry, name: 'Barnaby', emblem: <>
    <P d={spot(50, 25, 3.500)} c={C.brass} /><P d="M29 53Q30 31 50 31T71 53Z" c="#DDA23A" s={C.cream} /><P d="M25 58H75V62H25Z" c={C.navy} /><path d="M37 47Q39 39 46 37" fill="none" stroke="#FBE7B5" strokeWidth="2.600" strokeLinecap="round" /></> },
};

export function FeltBadge({ id }: { id: CharacterId }) {
  const uid = useId();
  const { ground, name, emblem } = BADGE[id];
  return (
    <svg viewBox="0 0 100 102" className="block h-full w-full overflow-visible" aria-hidden>
      <pattern id={uid} width="90" height="90" patternUnits="userSpaceOnUse"><image href={feltUrl} width="90" height="90" /></pattern>
      <circle cx="50" cy="52.500" r="48.500" fill={C.navy} opacity=".45" /><circle cx="50" cy="50" r="48.500" fill={C.cream} /><circle cx="50" cy="50" r="45" fill={ground} />
      {emblem}
      <circle cx="50" cy="50" r="48.500" fill={`url(#${uid})`} />
      <circle cx="50" cy="50" r="41.500" fill="none" stroke={C.cream} strokeOpacity=".8" strokeWidth="1.300" strokeDasharray="3.600 2.800" />
      <text x="50" y="81" textAnchor="middle" fill="#FBF8F1" style={{ font: `700 ${name.length > 6 ? 13.5 : 16}px var(--font-title)` }}>{name}</text>
    </svg>
  );
}
