import { useId, type ButtonHTMLAttributes, type ReactNode } from 'react';
import feltUrl from '../art/felt.png';

const scallop = (n: number, r: number) => Array.from({ length: n + 1 }, (_, i) => {
  const a = (i * 2 * Math.PI) / n;
  const p = `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  const arc = (r * Math.PI) / n;
  return i ? `A${(arc * 1.02).toFixed(2)} ${(arc * 1.02).toFixed(2)} 0 0 1 ${p}` : `M${p}`;
}).join('') + 'Z';
const EDGE = scallop(20, 42);

/** Stitched ink medallion: Check-Ins, finished lessons, shifts and missions. */
export function Stamp({ size = 56, ring, children, className = '' }: { size?: number; ring?: string; children?: ReactNode; className?: string }) {
  const id = useId();
  const small = size < 70;
  const inner = ring ? 27 : 30;
  return (
    <span className={`relative inline-grid shrink-0 -rotate-6 place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <pattern id={`${id}f`} width={9000 / size} height={9000 / size} patternUnits="userSpaceOnUse"><image href={feltUrl} width={9000 / size} height={9000 / size} /></pattern>
        <path d={EDGE} fill="#142F43" transform={`translate(${120 / size} ${230 / size})`} />
        <path d={EDGE} fill="#C88A1E" /><path d={EDGE} fill={`url(#${id}f)`} />
        {!ring && <circle cx="50" cy="50" r="38" fill="none" stroke="#FBF1D8" strokeWidth={small ? 2.2 : 1.5} strokeDasharray={small ? '4.500 4' : '3.400 3'} />}
        <circle cx="50" cy={50 + 110 / size} r={inner} fill="#7A5210" opacity=".55" />
        <circle cx="50" cy="50" r={inner} fill="#9B234E" /><circle cx="50" cy="50" r={inner} fill={`url(#${id}f)`} />
        {!small && <circle cx="50" cy="50" r={inner - 3} fill="none" stroke="#F4EFE6" strokeOpacity=".65" strokeWidth=".9" strokeDasharray="2.600 2.200" />}
        {ring && <><path id={`${id}t`} d="M50 50m-32 0a32 32 0 1 1 64 0a32 32 0 1 1 -64 0" fill="none" />
          <text fill="#142F43" style={{ font: '800 7.400px var(--font-body)' }} textLength="197" lengthAdjust="spacing"><textPath href={`#${id}t`}>{ring}</textPath></text></>}
      </svg>
      <span className="title relative leading-none text-leaf">{children}</span>
    </span>
  );
}

/** Where a medallion will be sewn on. */
export const StampSlot = ({ size = 56, children, solid }: { size?: number; children?: ReactNode; solid?: boolean }) => (
  <span className={`title relative grid shrink-0 place-items-center rounded-full ${solid ? 'felt bg-berry text-leaf shadow-[1px_2px_0_var(--color-navy)]' : 'border-2 border-dashed border-teal/60 bg-cream text-navy/80'}`} style={{ width: size, height: size, fontSize: Math.max(17, size * 0.42) }}>
    {solid && <span className="absolute inset-[3px] rounded-full border-[1.500px] border-dashed border-leaf/60" />}{children}
  </span>
);

export function Button({ tone = 'berry', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'berry' | 'leaf' | 'brass' }) {
  const look = { berry: 'bg-berry text-leaf', leaf: 'bg-leaf text-navy', brass: 'bg-brass text-navy' }[tone];
  return <button type="button" {...p} className={`card press min-h-14 px-6 py-3 text-[17px] font-bold leading-tight disabled:opacity-45 ${look} ${className}`} />;
}

export type Block = 'berry' | 'teal' | 'navy' | 'brass';
const BLOCK: Record<Block, string> = { berry: 'bg-berry text-leaf', teal: 'bg-teal text-leaf', navy: 'bg-navy text-leaf', brass: 'bg-brass text-navy' };
export const blockLook = (b: Block) => `ink ${BLOCK[b]}`;

/** Teal ink frame with a colour-blocked heading, like a paperback cover. */
export const Frame = ({ title, note, block = 'berry', children, className = '' }: { title: string; note?: string; block?: Block; children: ReactNode; className?: string }) => (
  <section aria-label={title} className={`ink min-w-0 rounded-[5px] bg-teal p-[7px] shadow-[0_2px_0_rgb(20_47_67/0.35)] ${className}`}>
    <div className="overflow-hidden rounded-[2px] bg-leaf">
      <header className={`${blockLook(block)} px-4 pb-3 pt-3.5`}>
        <div className="flex items-baseline justify-between gap-3"><h2 className="title text-[34px]">{title}</h2>{note && <span className="meta shrink-0">{note}</span>}</div>
        <hr className="dots mt-2.5" />
      </header>
      {children}
    </div>
  </section>
);

export type IconName = 'lock' | 'book' | 'bell' | 'key' | 'close' | 'check';
export const Icon = ({ name, size = 24 }: { name: IconName; size?: number }) => {
  if (name === 'close' || name === 'check') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === 'check' ? 3 : 1.750} aria-hidden><path d={name === 'close' ? 'M5 5l14 14M19 5 5 19' : 'M4 13l5.500 5.500L20 6'} /></svg>
  );
  const shape = {
    lock: <path d="M12 2a5 5 0 0 1 5 5v3h2v11H5V10h2V7a5 5 0 0 1 5-5Zm0 2.400A2.600 2.600 0 0 0 9.400 7v3h5.200V7A2.600 2.600 0 0 0 12 4.400ZM12 13a1.600 1.600 0 0 0-.8 3v2.200h1.600V16a1.600 1.600 0 0 0-.8-3Z" />,
    book: <path d="M11.300 5.200C9 3.700 5.700 3.200 2 3.600v15.200c3.700-.4 7 .1 9.300 1.600ZM12.700 5.200c2.300-1.500 5.600-2 9.300-1.600v15.200c-3.700-.4-7 .1-9.300 1.600ZM4.500 7.300v1.300c1.600 0 3 .2 4.300.7V8c-1.300-.5-2.700-.7-4.300-.7Zm0 3.600v1.300c1.600 0 3 .2 4.300.7v-1.300c-1.300-.5-2.700-.7-4.300-.7Z" />,
    bell: <path d="M10.200 3h3.600v1.600h-1v1.500c4.600.4 8 3.900 8.200 8.900H3c.2-5 3.600-8.500 8.200-8.900V4.600h-1ZM2 16.500h20V18H2ZM4 19.200h16V21H4Z" />,
    key: <path d="M12 1.800a5.700 5.700 0 0 1 1.500 11.200v2h3.300v2.200h-3.300v1.300h2.300v2.200h-2.300V22h-3v-9A5.700 5.700 0 0 1 12 1.800Zm0 2.900a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600Z" />,
  }[name];
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden>{shape}</svg>;
};
