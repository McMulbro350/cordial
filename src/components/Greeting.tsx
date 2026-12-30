import type { ReactNode } from 'react';
import { Figure, type Pose } from '../art';
import { blockLook } from './ui';

/** The poster at the top of each tab: stacked lines, dotted rules, a wine-coloured foot. */
export const Greeting = ({ line, foot, pose, children }: { line: string; foot: string; pose: Pose; children?: ReactNode }) => {
  const lines = line.split('\n');
  return (
    <section className="felt rounded-[18px] bg-teal p-[7px] shadow-[0_2px_0_rgb(20_47_67/0.35)]">
      <div className="relative overflow-hidden rounded-[12px] bg-leaf">
        <div className="felt flex min-h-[228px] flex-col justify-center py-5 pl-4 pr-[42%] sm:min-h-[300px] sm:pl-10">
          <h1 aria-label={lines.join(' ')}>
            {lines.map((l, i) => (
              <span key={l} className="block w-fit min-w-full">
                {i > 0 && <span className="dots my-2 block text-teal sm:my-3" />}
                <span className={`title block whitespace-nowrap text-[clamp(35px,11.200vw,54px)] sm:text-[76px] ${i === lines.length - 1 ? 'italic text-berry' : ''}`}>{l}</span>
              </span>
            ))}
          </h1>
        </div>
        <div className={`${blockLook('berry')} relative px-4 py-3.5 sm:px-10`}>
          <p className="meta pr-[38%]">{foot}</p>
          {children && <div className="mt-3">{children}</div>}
        </div>
        <span className="pointer-events-none absolute right-0 top-5 h-[218px] w-[40%] sm:right-12 sm:top-3 sm:h-[300px] sm:w-[210px]"><Figure id="barnaby" pose={pose} className="h-full w-full" /></span>
      </div>
    </section>
  );
};
