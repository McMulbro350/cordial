import type { ReactNode } from 'react';
import type { BackdropId, GuestId } from '../types/content';
import { Backdrop, Figure, type Pose } from './index';

/** A felt figure on a painted stage. The room is softened so the figure leads. */
export const Stage = ({ room, id, pose, animateIn, className = '', children }: {
  room: BackdropId; id: GuestId; pose: Pose; animateIn?: boolean; className?: string; children?: ReactNode;
}) => (
  <div className={`stage ${className}`}>
    <div className="stage-room"><Backdrop id={room} /></div>
    <div className="stage-haze" />
    <div key={pose} className={`absolute inset-x-0 bottom-[5%] top-[5%] mx-auto max-w-md ${animateIn ? 'pop' : ''}`}><Figure id={id} pose={pose} className="h-full w-full" /></div>
    {children}
  </div>
);
