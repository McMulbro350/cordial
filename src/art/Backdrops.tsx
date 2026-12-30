/** Rooms as felt dioramas: flat shapes, stacked with a little shadow and sewn down. */
import { useId, type ReactNode } from 'react';
import type { BackdropId } from '../types/content';
import feltUrl from './felt.png';

const r = (n: number) => Array.from({ length: n }, (_, i) => i);
const INK = { teal: '#176B6D', deep: '#0F5254', navy: '#142F43', berry: '#9B234E', wine: '#741838', brass: '#C88A1E', sand: '#E6CF9E', cream: '#F4EFE6', wood: '#7A4A2E', bark: '#5B3520', mist: '#A9C9C0' };

/** One cut piece. `s` is the thread colour. */
const F = ({ d, c, s, lift = 5 }: { d: string; c: string; s?: string; lift?: number }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {lift > 0 && <path d={d} fill={INK.navy} stroke={INK.navy} strokeWidth="12" opacity=".26" transform={`translate(0 ${lift})`} />}
    <path d={d} fill={c} stroke={c} strokeWidth="12" />{s && <path d={d} fill="none" stroke={s} strokeOpacity=".75" strokeWidth="2.400" strokeDasharray="9 7" />}
  </g>
);
const arch = (x: number, y: number, w: number, b: number) => `M${x} ${b}V${y}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y}V${b}Z`;
const dot = (x: number, y: number, q: number) => `M${x - q} ${y}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0Z`;
const Lamp = ({ x, y }: { x: number; y: number }) => <g><path d={`M${x} -10V${y}`} stroke={INK.navy} strokeWidth="4" /><path d={dot(x, y + 38, 13)} fill="#FFF1C9" /><F d={`M${x - 38} ${y + 34}Q${x - 34} ${y} ${x} ${y}T${x + 38} ${y + 34}Z`} c={INK.brass} s={INK.cream} /></g>;
const Window = ({ x, y = 150, w = 150, b = 340, sky = INK.mist, frame = INK.cream, children }: { x: number; y?: number; w?: number; b?: number; sky?: string; frame?: string; children?: ReactNode }) => (
  <g><F d={arch(x, y, w, b)} c={frame} s={INK.brass} /><path d={arch(x + 12, y, w - 24, b - 10)} fill={sky} />{children}<path d={`M${x + w / 2} ${y - w / 2 + 10}V${b - 8}M${x + 10} ${y + 40}H${x + w - 10}`} stroke={frame} strokeWidth="8" /></g>
);

const SCENES: Record<BackdropId, ReactNode> = {
  lobby: (
    <g>
      <rect width="800" height="600" fill={INK.sand} />
      {r(9).map((i) => <path key={i} d={`M${i * 100} 0V400`} stroke="#D7BB82" strokeWidth="26" />)}
      <F d={arch(222, 196, 356, 420)} c={INK.teal} s={INK.cream} />
      <F d="M266 176H534V360H266Z" c={INK.wood} s={INK.sand} />
      {r(18).map((i) => { const x = 280 + (i % 6) * 43, y = 186 + Math.floor(i / 6) * 58; return <g key={i}><rect x={x} y={y} width="33" height="46" rx="5" fill={INK.bark} />{i !== 8 && <g fill={INK.brass}><circle cx={x + 16.500} cy={y + 13} r="6" /><rect x={x + 14} y={y + 15} width="5" height="20" rx="2" /><rect x={x + 18} y={y + 28} width="6" height="5" rx="1" /></g>}</g>; })}
      <Lamp x={140} y={96} /><Lamp x={660} y={96} />
      {[96, 704].map((x) => <g key={x}><F d={`M${x - 42} 196H${x + 42}V304H${x - 42}Z`} c={INK.berry} s={INK.cream} /><ellipse cx={x} cy="250" rx="32" ry="42" fill={INK.cream} /><path d={`M${x - 12} 274Q${x} 240 ${x} 224M${x} 250q14-4 16-18M${x} 262q-16-2-20-16`} stroke={INK.teal} strokeWidth="5" fill="none" strokeLinecap="round" /></g>)}
      <rect y="486" width="800" height="120" fill={INK.navy} />
      <F d="M96 398H704V508H96Z" c={INK.berry} s={INK.cream} />{[200, 400, 600].map((x) => <path key={x} d={`M${x - 72} 420H${x + 72}V490H${x - 72}Z`} fill="none" stroke={INK.wine} strokeWidth="6" strokeLinejoin="round" />)}
      <F d="M78 376H722V392H78Z" c={INK.brass} />
      <F d="M598 366Q600 334 630 334T662 366Z" c="#E0A93E" lift={3} /><circle cx="630" cy="322" r="7" fill={INK.brass} />
      <F d="M210 572Q400 536 590 572T590 640H210Z" c={INK.teal} s={INK.cream} lift={4} />
    </g>
  ),
  breakfast: (
    <g>
      <rect width="800" height="600" fill={INK.teal} /><rect y="420" width="800" height="180" fill={INK.wood} />
      {[84, 325, 566].map((x, i) => <Window key={x} x={x}><path d={`M${x + 12} 330V282q40-34 72-8t54-14v70Z`} fill={INK.deep} />{i === 1 && <circle cx={x + 44} cy="146" r="19" fill="#FFF1C9" />}</Window>)}
      {r(9).map((i) => <F key={i} d={`M${i * 96 - 20} 0H${i * 96 + 62}L${i * 96 + 21} 46Z`} c={[INK.berry, INK.brass, INK.cream][i % 3]} lift={3} />)}
      <F d="M0 400H800V414H0Z" c={INK.sand} />
      {[130, 670].map((x) => <g key={x}><F d={`M${x - 100} 462H${x + 100}L${x + 116} 580H${x - 116}Z`} c={INK.cream} s={INK.berry} /><F d={`M${x - 22} 448V414H${x + 22}V448Z`} c={INK.brass} lift={3} /><F d={dot(x - 14, 388, 11)} c={INK.berry} lift={2} /><F d={dot(x + 14, 382, 13)} c="#C4557A" lift={2} /><F d={`M${x + 48} 452h34v-18h-34Z`} c={INK.navy} s={INK.cream} lift={3} /></g>)}
      <F d="M260 578Q400 546 540 578V640H260Z" c={INK.berry} s={INK.cream} lift={4} />
    </g>
  ),
  hallway: (
    <g>
      <rect width="800" height="600" fill={INK.mist} />{r(17).map((i) => <path key={i} d={`M${i * 50} 40V360`} stroke="#9ABDB3" strokeWidth="14" />)}
      <F d="M0 0H800V26H0Z" c={INK.cream} s={INK.teal} /><F d="M0 372H800V496H0Z" c={INK.teal} s={INK.cream} />
      {[56, 312, 568].map((x, i) => <g key={x}><F d={`M${x - 12} 120H${x + 188}V500H${x - 12}Z`} c={INK.cream} /><F d={`M${x} 134H${x + 176}V500H${x}Z`} c={[INK.berry, INK.wood, INK.berry][i]} s={INK.sand} lift={2} />
        <path d={`M${x + 28} 214H${x + 148}V300H${x + 28}ZM${x + 28} 336H${x + 148}V462H${x + 28}Z`} fill="none" stroke={INK.navy} strokeOpacity=".32" strokeWidth="7" strokeLinejoin="round" /><F d={`M${x + 60} 160H${x + 116}V188H${x + 60}Z`} c={INK.brass} lift={3} /><path d={`M${x + 66} 174H${x + 110}`} stroke={INK.navy} strokeWidth="6" strokeDasharray="8 6" /><F d={dot(x + 158, 322, 6)} c={INK.brass} lift={3} /></g>)}
      {[270, 530].map((x) => <g key={x}><path d={dot(x, 226, 42)} fill="#FFF1C9" opacity=".5" /><F d={`M${x - 15} 238L${x - 9} 208H${x + 9}L${x + 15} 238Z`} c="#FFF1C9" lift={3} /><path d={`M${x} 244V268`} stroke={INK.brass} strokeWidth="8" strokeLinecap="round" /></g>)}
      <rect y="506" width="800" height="100" fill={INK.bark} /><F d="M-20 530H820V640H-20Z" c={INK.berry} s={INK.brass} lift={4} />{r(9).map((i) => <F key={i} d={`M${i * 100} 552l16 18l-16 18l-16-18Z`} c={INK.brass} lift={0} />)}
    </g>
  ),
  kitchen: (
    <g>
      <rect width="800" height="600" fill={INK.cream} />{r(7).map((y) => r(12).map((x) => <rect key={`${x}-${y}`} x={x * 70 - (y % 2) * 35} y={y * 56} width="66" height="52" rx="7" fill={(x * 3 + y) % 7 === 0 ? INK.mist : '#E9DFC9'} />))}
      <F d="M250 0H550L590 104H210Z" c={INK.brass} s={INK.cream} /><F d="M204 116H596V132H204Z" c={INK.berry} />
      {[60, 640].map((x) => <g key={x}><F d={`M${x - 24} 236H${x + 124}V246H${x - 24}Z`} c={INK.wood} />{[0, 1, 2].map((i) => <F key={i} d={`M${x - 14 + i * 45} 226V${190 - (i % 2) * 14}h30V226Z`} c={[INK.teal, INK.berry, INK.navy][(i + (x > 400 ? 1 : 0)) % 3]} s={INK.cream} lift={3} />)}</g>)}
      {[56, 108, 160, 640, 692, 744].map((x, i) => <g key={x}><path d={`M${x} 262V288`} stroke={INK.navy} strokeWidth="4" /><F d={i % 2 ? dot(x, 312, 19) : `M${x - 17} 294H${x + 17}V320Q${x} 334 ${x - 17} 320Z`} c={i % 2 ? '#B7702F' : INK.teal} s={INK.cream} lift={3} /></g>)}
      <F d="M264 232H536V356H264Z" c={INK.teal} s={INK.cream} /><path d="M282 250H518V340H282Z" fill="#F0C879" />
      <rect y="490" width="800" height="110" fill={INK.navy} />
      <F d="M30 402H770V506H30Z" c={INK.teal} s={INK.cream} />{[150, 400, 650].map((x) => <g key={x}><path d={`M${x - 92} 424H${x + 92}V490H${x - 92}Z`} fill="none" stroke={INK.deep} strokeWidth="6" strokeLinejoin="round" /><F d={dot(x, 440, 5)} c={INK.brass} lift={2} /></g>)}
      <F d="M14 380H786V394H14Z" c={INK.sand} />
      <F d="M76 368V322H172V368Z" c={INK.navy} s={INK.cream} lift={3} /><F d="M70 316H178" c={INK.navy} lift={0} /><F d={dot(124, 304, 6)} c={INK.brass} lift={2} />
      <F d="M610 368Q612 330 660 330T710 368Z" c={INK.cream} s={INK.berry} lift={3} /><F d="M596 370H724" c={INK.brass} lift={0} />
      <F d="M230 574Q400 540 570 574V640H230Z" c={INK.berry} s={INK.cream} lift={4} />
    </g>
  ),
  ballroom: (
    <g>
      <rect width="800" height="600" fill={INK.navy} />
      {[178, 330, 482].map((x, i) => <Window key={x} x={x} w={140} b={410} sky="#2C5C78" frame={INK.sand}>{i === 2 && <circle cx={x + 94} cy="142" r="17" fill="#FFF1C9" />}{r(5).map((k) => <circle key={k} cx={x + 28 + ((k * 47) % 88)} cy={128 + ((k * 61 + i * 30) % 190)} r="3" fill="#FFF1C9" />)}</Window>)}
      <F d="M0 0H172C176 150 132 250 60 330C96 400 98 440 92 480H0Z" c={INK.berry} s={INK.sand} /><F d="M800 0H628C624 150 668 250 740 330C704 400 702 440 708 480H800Z" c={INK.berry} s={INK.sand} />
      <F d="M44 316L92 336L84 354L36 338ZM756 316L708 336L716 354L764 338Z" c={INK.brass} lift={3} />
      <F d={'M0 0H800V34' + r(8).map((i) => `Q${750 - i * 100} 84 ${700 - i * 100} 34`).join('') + 'Z'} c={INK.wine} s={INK.brass} />
      <path d="M150 92Q275 176 400 104T650 92" fill="none" stroke={INK.sand} strokeWidth="3" />{[[190, 114], [245, 134], [305, 137], [362, 121], [437, 91], [495, 81], [555, 82], [610, 87]].map(([x, y]) => <F key={x} d={dot(x, y + 10, 5)} c="#F3C45E" lift={2} />)}
      <rect y="464" width="800" height="140" fill={INK.wood} />{r(4).map((i) => <path key={i} d={`M0 ${486 + i * 34}H800`} stroke={INK.bark} strokeWidth="4" strokeDasharray="120 10" strokeDashoffset={i * 57} />)}
      <F d="M0 452H800V462H0Z" c={INK.sand} /><F d="M230 574Q400 540 570 574V640H230Z" c={INK.teal} s={INK.cream} lift={4} />
    </g>
  ),
};

export function DrawnBackdrop({ id }: { id: BackdropId }) {
  const uid = useId();
  return (
    <svg viewBox="0 0 800 600" className="block h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <pattern id={uid} width="240" height="240" patternUnits="userSpaceOnUse"><image href={feltUrl} width="240" height="240" /></pattern>
      {SCENES[id]}<rect width="800" height="600" fill={`url(#${uid})`} />
    </svg>
  );
}
