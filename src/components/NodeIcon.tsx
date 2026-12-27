import type { NodeType } from '../types';

export function NodeIcon({ type, size = 26 }: { type: NodeType; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {type === 'hq' && (
        <>
          <path d="M3 21h18M6 21V11h7v10M13 12l6-2.2V16M9.2 21v-4h2.2v4" />
          <path d="M19 9.8V6.6l-2.2.8v2.4" fill="currentColor" stroke="none" />
          <path d="M5 11h9" />
        </>
      )}
      {type === 'barracks' && (
        <>
          <path d="M2.8 20 12 5l9.2 15Z" />
          <path d="M9 20v-5h6v5M12 5v4.5M8.4 9.5h7.2" />
          <path d="M2 20h20" />
        </>
      )}
      {type === 'supply' && (
        <>
          <rect x="3.5" y="7" width="17" height="13" rx="2" />
          <path d="M3.5 11.2h17M12 7v13M7.5 7 12 4l4.5 3M6.5 15h2M15.5 15h2" />
        </>
      )}
      {type === 'depot' && (
        <>
          <rect x="2.5" y="12.5" width="8.5" height="8" rx="1.4" />
          <rect x="13" y="12.5" width="8.5" height="8" rx="1.4" />
          <rect x="7.7" y="3.5" width="8.6" height="8" rx="1.4" />
          <path d="M2.5 16.2h8.5M13 16.2h8.5M7.7 7.3h8.6M6.7 12.5V9.2M17.2 12.5V9.2" />
        </>
      )}
      {type === 'hospital' && (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <path d="M12 8v8M8 12h8" strokeWidth="2.1" />
        </>
      )}
    </svg>
  );
}
