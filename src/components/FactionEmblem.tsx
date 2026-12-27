import type { Era, FactionId } from '../types';
import { FactionMark } from './unitArtParts';

export function FactionEmblem({
  faction,
  era,
  size = 28,
  className,
}: {
  faction: FactionId;
  era: Era;
  size?: number;
  className?: string;
}) {
  const height = Math.round(size * 0.66);
  return (
    <svg
      width={size}
      height={height}
      viewBox="-5 -3.2 10 6.4"
      className={`faction-emblem ${className ?? ''}`}
      style={{ borderRadius: Math.max(3, size * 0.16) }}
      aria-hidden="true"
      focusable="false"
    >
      <FactionMark faction={faction} era={era} />
      <rect
        x="-5"
        y="-3.2"
        width="10"
        height="6.4"
        rx="0.9"
        fill="none"
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="0.35"
      />
    </svg>
  );
}
