import { memo, useId } from 'react';
import type { GameNode, LandmarkType, MapSpec, Mission, TerrainTheme } from '../types';

function rng32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const nearNode = (mission: Mission, x: number, y: number, pad: number) =>
  mission.nodes.some((n) => Math.hypot(n.x - x, n.y - y) < pad);

function scatter(
  mission: Mission,
  cx: number,
  cy: number,
  radius: number,
  count: number,
  seed: number,
  pad: number,
  yScale = 0.82,
): { x: number; y: number; r: number }[] {
  const rng = rng32(seed * 7919 + 13);
  const out: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < count; i++) {
    for (let attempt = 0; attempt < 18; attempt++) {
      const a = rng() * Math.PI * 2;
      const rad = Math.sqrt(rng()) * radius;
      const x = Math.max(24, Math.min(1176, cx + Math.cos(a) * rad));
      const y = Math.max(24, Math.min(698, cy + Math.sin(a) * rad * yScale));
      if (!nearNode(mission, x, y, pad)) {
        out.push({ x, y, r: rng() });
        break;
      }
    }
  }
  return out;
}

function TreeIcon({
  x,
  y,
  s,
  pine,
  theme,
}: {
  x: number;
  y: number;
  s: number;
  pine: boolean;
  theme: TerrainTheme;
}) {
  if (pine) {
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-1.5" y="1" width="3" height="7" fill="#4a3a2c" />
        <path d="M0 -15 L-8 -1 L8 -1Z" fill={theme.forestDark} />
        <path d="M0 -8 L-10 7 L10 7Z" fill={theme.forest} />
        <path d="M-4 -1 L0 -7 L4 -1Z" fill={theme.snowCap} opacity="0.82" />
        <path d="M-5 7 L0 -1 L5 7Z" fill={theme.snowCap} opacity="0.72" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-1.5" y="1" width="3" height="7" fill="#5a4430" />
      <circle cx="0" cy="-3" r="7.5" fill={theme.forestDark} />
      <circle cx="-5" cy="1" r="6" fill={theme.forest} />
      <circle cx="5" cy="1" r="6" fill={theme.forest} />
      <circle cx="0" cy="-6" r="6" fill={theme.forest} />
      <path d="M-4 -5 Q0 -9.5 4 -6" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.6" fill="none" />
    </g>
  );
}

function LandmarkShape({
  type,
  theme,
}: {
  type: LandmarkType;
  theme: TerrainTheme;
}) {
  const STONE = '#e0d1b1';
  const SHADE = '#8d7860';
  const ROOF = '#a06046';
  const DARK = '#3e3b36';
  const GOLD = '#d8b052';
  const TEAL = '#4f8b8b';
  const shadow = <ellipse cx="0" cy="18" rx="34" ry="7" fill="#000" opacity="0.14" />;

  switch (type) {
    case 'church':
      return (
        <g>
          {shadow}
          <rect x="7" y="-14" width="11" height="32" fill={STONE} stroke={SHADE} strokeWidth="1.2" />
          <path d="M5 -14 L12.5 -33 L20 -14Z" fill={ROOF} stroke={SHADE} strokeWidth="1" />
          <path d="M12.5 -33 V-41 M9.5 -38 H15.5" stroke={DARK} strokeWidth="2" strokeLinecap="round" />
          <rect x="-25" y="-2" width="34" height="20" fill={STONE} stroke={SHADE} strokeWidth="1.2" />
          <path d="M-28 -2 L-8 -19 L12 -2Z" fill={ROOF} stroke={SHADE} strokeWidth="1" />
          <path d="M-17 5 Q-14 -2 -11 5 V18 H-17Z" fill={DARK} opacity="0.78" />
          <rect x="-4" y="5" width="7" height="8" rx="1" fill="#86b4c1" stroke={SHADE} strokeWidth="0.8" />
          <circle cx="12.5" cy="-2" r="3.2" fill={GOLD} />
          <rect x="-21" y="11" width="7" height="3" fill={theme.landLine} opacity="0.5" />
        </g>
      );
    case 'mosque':
      return (
        <g>
          {shadow}
          <rect x="-29" y="1" width="58" height="18" rx="2" fill={STONE} stroke={SHADE} strokeWidth="1.2" />
          <path d="M-16 1 C-16 -19 16 -19 16 1Z" fill={TEAL} stroke="#2e5c60" strokeWidth="1.2" />
          <path d="M0 -17 V-25" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
          <path d="M2 -24 A3 3 0 1 0 3.5 -19.5 A2.2 2.2 0 1 1 2 -24Z" fill={GOLD} />
          <rect x="24" y="-39" width="6.5" height="58" fill={STONE} stroke={SHADE} strokeWidth="1" />
          <path d="M22.5 -39 L27.2 -49 L32 -39Z" fill={TEAL} stroke="#2e5c60" strokeWidth="1" />
          <rect x="22" y="-20" width="11" height="3" rx="1.5" fill={STONE} stroke={SHADE} strokeWidth="0.8" />
          <path d="M-7 6 Q-2 -3 3 6 V19 H-7Z" fill={DARK} opacity="0.78" />
          <path d="M-22 8 Q-19 1 -16 8 V13 H-22Z M12 8 Q15 1 18 8 V13 H12Z" fill="#7aa7b3" opacity="0.85" />
          <path d="M-16 1 Q0 -5 16 1" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.4" fill="none" />
        </g>
      );
    case 'fort':
      return (
        <g>
          {shadow}
          <path d="M-34 18 V0 H-26 V5 H-18 V0 H-9 V5 H0 V0 H9 V5 H18 V0 H26 V5 H34 V18Z" fill={STONE} stroke={SHADE} strokeWidth="1.3" />
          <path d="M-12 18 V8 Q0 1 12 8 V18Z" fill={DARK} opacity="0.75" />
          <rect x="17" y="-20" width="2.4" height="21" fill={DARK} />
          <path d="M19 -20 H34 L29 -15 L34 -10 H19Z" fill={ROOF} />
          <path d="M-28 10 H-20 M-5 10 H5 M20 10 H28" stroke={SHADE} strokeWidth="1.2" opacity="0.55" />
        </g>
      );
    case 'factory':
      return (
        <g>
          {shadow}
          <rect x="-36" y="-4" width="60" height="24" fill="#a18a78" stroke={DARK} strokeWidth="1.2" />
          <path d="M-36 -4 L-24 -15 L-24 -4 L-12 -15 L-12 -4 L0 -15 L0 -4 L12 -15 L12 -4Z" fill="#7d6a5c" stroke={DARK} strokeWidth="1.1" />
          <rect x="16" y="-36" width="9" height="32" fill="#80695a" stroke={DARK} strokeWidth="1.1" />
          <rect x="14.5" y="-39" width="12" height="4" rx="1" fill="#5e5046" />
          <circle cx="24" cy="-45" r="6" fill="#f3ede4" opacity="0.55" />
          <circle cx="31" cy="-54" r="8" fill="#f3ede4" opacity="0.36" />
          <rect x="-29" y="4" width="7" height="8" rx="1" fill="#f4cd7f" opacity="0.9" />
          <rect x="-18" y="4" width="7" height="8" rx="1" fill="#f4cd7f" opacity="0.8" />
          <rect x="-7" y="4" width="7" height="8" rx="1" fill="#f4cd7f" opacity="0.9" />
          <rect x="-30" y="15" width="46" height="2.4" fill={DARK} opacity="0.4" />
        </g>
      );
    case 'oil':
      return (
        <g>
          {shadow}
          <path d="M-37 20 H37 L44 27 H-44Z" fill="#6f7881" stroke="#343b42" strokeWidth="1.2" />
          <path d="M-28 20 L-20 7 H20 L28 20Z" fill="#c8b98d" stroke={SHADE} strokeWidth="1.1" />
          <path d="M-16 7 L0 -34 L16 7 M-9 7 L0 -17 L9 7 M-4 -5 H4 M-12 3 H12" stroke={DARK} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
          <circle cx="0" cy="-36" r="3.2" fill="#f3b24a" />
          <path d="M0 -39 Q4 -44 1 -48 Q-2 -44 0 -39Z" fill="#f08a3a" />
          <circle cx="-31" cy="0" r="8" fill="#e9eef0" opacity="0.34" />
          <path d="M-36 26 q8 -4 16 0 q8 4 16 0" stroke="#d8edef" strokeWidth="1.5" fill="none" opacity="0.5" />
        </g>
      );
    case 'palm':
      return (
        <g>
          <ellipse cx="0" cy="17" rx="18" ry="4.5" fill="#000" opacity="0.13" />
          <path d="M-1 17 C-4 5 -2 -8 4 -19" stroke="#855c3a" strokeWidth="5.2" fill="none" strokeLinecap="round" />
          <path d="M-1 16 C-3 6 -2 -5 3 -15" stroke="#a37a52" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.7" />
          <g transform="translate(4 -19)">
            <path d="M0 0 C-12 -10 -24 -8 -30 0 C-20 -3 -10 -2 0 2Z" fill="#3e7650" />
            <path d="M0 0 C-9 -17 -22 -20 -29 -15 C-19 -14 -9 -8 0 3Z" fill="#4a8660" />
            <path d="M0 0 C10 -12 22 -10 30 -2 C20 -4 10 -2 0 2Z" fill="#3e7650" />
            <path d="M0 0 C9 -18 22 -21 29 -16 C19 -14 9 -8 0 3Z" fill="#4a8660" />
            <path d="M0 0 C2 -15 4 -22 2 -27 C-2 -20 -3 -10 0 2Z" fill="#5b9870" />
            <circle cx="-1" cy="4" r="2.6" fill="#7a5a2d" />
            <circle cx="4" cy="3" r="2.3" fill="#8d6b37" />
          </g>
        </g>
      );
    case 'tower':
      return (
        <g>
          {shadow}
          <rect x="-10" y="-10" width="20" height="28" fill={STONE} stroke={SHADE} strokeWidth="1.2" />
          <rect x="-7" y="8" width="14" height="10" fill="#cdbb97" stroke={SHADE} strokeWidth="0.9" />
          <circle cx="0" cy="-17" r="8" fill="#f8f1df" stroke={GOLD} strokeWidth="2" />
          <path d="M0 -17 V-22 M0 -17 L4.5 -15" stroke={DARK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M-12 -25 L0 -47 L12 -25Z" fill={ROOF} stroke={SHADE} strokeWidth="1" />
          <path d="M0 -47 V-55" stroke={DARK} strokeWidth="2" strokeLinecap="round" />
          <rect x="-3" y="-6" width="6" height="10" rx="3" fill={DARK} opacity="0.6" />
          <rect x="-2" y="12" width="4" height="6" rx="2" fill="#3b3a36" opacity="0.55" />
        </g>
      );
    case 'radar':
      return (
        <g>
          {shadow}
          <path d="M-14 18 H14 M-9 18 L-3 -8 M9 18 L3 -8 M-6 5 H6 M-8 12 H8" stroke={DARK} strokeWidth="2" fill="none" strokeLinejoin="round" />
          <path d="M-24 -21 C-14 -30 2 -26 10 -14 L2 -6 C-5 -14 -14 -15 -20 -11Z" fill="#d9d5c8" stroke={DARK} strokeWidth="1.5" />
          <path d="M-20 -11 L-3 -27" stroke="#7d8a92" strokeWidth="1.4" />
          <rect x="-4" y="-8" width="8" height="8" rx="2" fill="#6f7c84" />
          <circle cx="14" cy="-2" r="2.4" fill="#e2543f" />
          <path d="M4 3 H14 V-2" stroke={DARK} strokeWidth="1.6" fill="none" />
        </g>
      );
    case 'ship':
      return (
        <g>
          <ellipse cx="0" cy="20" rx="50" ry="6" fill="#c9e7e8" opacity="0.35" />
          <path d="M-47 5 L-34 18 H32 L48 5 L35 8 H-34Z" fill="#626d76" stroke="#2e363d" strokeWidth="1.4" />
          <path d="M-47 5 H48 L44 9 H-43Z" fill="#8f99a0" opacity="0.8" />
          <rect x="-14" y="-9" width="28" height="16" fill="#8f9aa2" stroke="#2e363d" strokeWidth="1.1" />
          <rect x="-5" y="-19" width="13" height="11" fill="#b4bec4" stroke="#2e363d" strokeWidth="1" />
          <path d="M1 -19 V-33" stroke="#2e363d" strokeWidth="1.8" />
          <path d="M2 -33 L11 -30 L2 -27Z" fill="#c04a3e" />
          <rect x="-33" y="-2" width="13" height="10" fill="#7f8a92" stroke="#2e363d" strokeWidth="1" />
          <rect x="23" y="-1" width="9" height="8" fill="#7f8a92" stroke="#2e363d" strokeWidth="1" />
          <path d="M-30 24 q9 -4 18 0 M8 25 q10 -4 20 0 M-58 15 q8 -3 16 0" stroke="#e7f5f6" strokeWidth="1.5" fill="none" opacity="0.6" />
        </g>
      );
    case 'windmill':
      return (
        <g>
          {shadow}
          <path d="M-11 18 L-6 -18 H6 L11 18Z" fill={STONE} stroke={SHADE} strokeWidth="1.2" />
          <path d="M-8 -18 L0 -30 L8 -18Z" fill={ROOF} stroke={SHADE} strokeWidth="1" />
          <rect x="-3.5" y="5" width="7" height="13" rx="3.2" fill={DARK} opacity="0.72" />
          <g transform="translate(0 -19)">
            <g transform="rotate(22)">
              <rect x="-2" y="-33" width="4" height="28" fill="#f0e4c8" stroke="#7b5b41" strokeWidth="1.2" />
              <path d="M-2 -31 H2 M-2 -24 H2 M-2 -17 H2" stroke="#7b5b41" strokeWidth="0.8" />
            </g>
            <g transform="rotate(112)">
              <rect x="-2" y="-33" width="4" height="28" fill="#f0e4c8" stroke="#7b5b41" strokeWidth="1.2" />
              <path d="M-2 -31 H2 M-2 -24 H2 M-2 -17 H2" stroke="#7b5b41" strokeWidth="0.8" />
            </g>
            <g transform="rotate(202)">
              <rect x="-2" y="-33" width="4" height="28" fill="#f0e4c8" stroke="#7b5b41" strokeWidth="1.2" />
              <path d="M-2 -31 H2 M-2 -24 H2 M-2 -17 H2" stroke="#7b5b41" strokeWidth="0.8" />
            </g>
            <g transform="rotate(292)">
              <rect x="-2" y="-33" width="4" height="28" fill="#f0e4c8" stroke="#7b5b41" strokeWidth="1.2" />
              <path d="M-2 -31 H2 M-2 -24 H2 M-2 -17 H2" stroke="#7b5b41" strokeWidth="0.8" />
            </g>
            <circle r="3.6" fill="#7b5b41" />
            <circle r="1.5" fill={GOLD} />
          </g>
        </g>
      );
    case 'ruin':
    default:
      return (
        <g>
          {shadow}
          <path d="M-27 18 V-10 H-17 V4 H-6 V-21 H4 V0 H14 V-13 H24 V18Z" fill={STONE} stroke={SHADE} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M-6 -21 Q5 -33 14 -21 L10 -21 Q5 -27 0 -21Z" fill={STONE} stroke={SHADE} strokeWidth="1.1" />
          <path d="M-25 8 H-19 M-4 8 H2 M16 8 H22 M-23 0 H-19 M-4 0 H2 M16 -5 H22" stroke={SHADE} strokeWidth="1.1" opacity="0.55" />
          <path d="M-15 18 Q-8 10 0 18 M8 18 Q15 11 22 18" fill={SHADE} opacity="0.35" />
          <circle cx="27" cy="14" r="4.5" fill={STONE} stroke={SHADE} strokeWidth="1" />
          <circle cx="-31" cy="15" r="3.5" fill={STONE} stroke={SHADE} strokeWidth="1" />
        </g>
      );
  }
}

function Landmark({
  type,
  x,
  y,
  s,
  theme,
  flipped,
}: {
  type: LandmarkType;
  x: number;
  y: number;
  s: number;
  theme: TerrainTheme;
  flipped?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flipped ? -s : s} ${s})`}>
      <LandmarkShape type={type} theme={theme} />
    </g>
  );
}

interface TerrainLayerProps {
  mission: Mission;
  ownersKey: string;
}

export const TerrainLayer = memo(function TerrainLayer({ mission, ownersKey }: TerrainLayerProps) {
  const map: MapSpec = mission.map;
  const t = map.theme;
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${name}-${uid}`;
  const nodeById = new Map(mission.nodes.map((n) => [n.id, n]));
  const isPine = t.pattern === 'snow' || t.key === 'baltic';
  const isModernTown = ['thames', 'baltic', 'med', 'gulf'].includes(t.key);
  const blueOnLeft = (map.blueSide ?? 'left') === 'left';
  const blueShift = blueOnLeft ? -7 : 7;
  const redShift = -blueShift;

  // Deterministic scatter lists.
  const trees: { x: number; y: number; s: number; pine: boolean }[] = [];
  for (const f of map.forests ?? []) {
    const pts = scatter(mission, f.x, f.y, f.r, f.n, f.seed, 54, 0.82);
    for (const p of pts) {
      const pine = isPine || (t.key === 'caucasus' && p.r > 0.55) || (t.key === 'persia' && p.r > 0.7);
      trees.push({ x: p.x, y: p.y, s: 0.78 + p.r * 0.48, pine });
    }
  }

  const houses: { x: number; y: number; s: number; rot: number; tone: number }[] = [];
  for (const u of map.urban ?? []) {
    const pts = scatter(mission, u.x, u.y, u.s, u.n, u.seed, 48, 0.9);
    const rng = rng32(u.seed * 31 + 7);
    for (const p of pts) {
      houses.push({ x: p.x, y: p.y, s: 0.82 + p.r * 0.45, rot: Math.round((rng() - 0.5) * 36), tone: p.r });
    }
  }

  const mountains = (map.mountains ?? []).map((cluster) => {
    const rng = rng32((cluster.seed ?? 1) * 53 + 3);
    const n = cluster.n ?? 3;
    const peaks: { x: number; y: number; s: number }[] = [];
    for (let i = 0; i < n; i++) {
      const bx = cluster.x + (i - (n - 1) / 2) * 44 * cluster.s + (rng() - 0.5) * 10;
      const by = cluster.y + (i % 2 === 0 ? 0 : 11) + (rng() - 0.5) * 6;
      peaks.push({ x: Math.max(54, Math.min(1146, bx)), y: by, s: cluster.s * (0.86 + rng() * 0.26) });
    }
    return { peaks, snow: cluster.snow !== false, id: cluster.seed ?? cluster.x };
  });

  const wavePaths: JSX.Element[] = [];
  if (map.seaBg && map.showWaves !== false) {
    for (let row = 0; row < 15; row++) {
      for (let col = 0; col < 19; col++) {
        if ((row + col) % 3 === 1) continue;
        const x = col * 68 + 16 + ((row * 17 + col * 7) % 24);
        const y = row * 48 + 18 + ((col * 11 + row * 5) % 18);
        wavePaths.push(
          <path key={`w-${row}-${col}`} d={`M${x} ${y} q7 -4 14 0 q7 4 14 0`} />,
        );
      }
    }
  }

  return (
    <svg
      className="terrain-svg"
      viewBox="0 0 1200 720"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id('sea')} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor={t.seaTop} />
          <stop offset="100%" stopColor={t.seaBottom} />
        </linearGradient>
        <radialGradient id={id('zoneBlue')}>
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('zoneRed')}>
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#ef4444" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </radialGradient>
        <mask id={id('seaMask')}>
          <rect x="0" y="0" width="1200" height="720" fill="#ffffff" />
          {map.landPaths.map((d, i) => (
            <path key={i} d={d} fill="#000000" />
          ))}
          {(map.islands ?? []).map((isl, i) => (
            <ellipse
              key={`m-${i}`}
              cx={isl.x}
              cy={isl.y}
              rx={isl.rx}
              ry={isl.ry}
              fill="#000000"
              transform={isl.rot ? `rotate(${isl.rot} ${isl.x} ${isl.y})` : undefined}
            />
          ))}
        </mask>
        <filter id={id('frontGlow')} filterUnits="userSpaceOnUse" x="-50" y="-50" width="1300" height="820">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={id('softShadow')} filterUnits="userSpaceOnUse" x="-50" y="-50" width="1300" height="820">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#241c10" floodOpacity="0.35" />
        </filter>
        <pattern id={id('grain')} width="28" height="28" patternUnits="userSpaceOnUse">
          {t.pattern === 'grass' && (
            <>
              <path d="M4 20 l1.5 -4 l1.5 4 M17 9 l1.5 -4 l1.5 4 M22 23 l1 -3 l1 3" stroke={t.landLine} strokeWidth="1" fill="none" opacity="0.4" />
              <circle cx="10" cy="6" r="0.9" fill={t.landLine} opacity="0.35" />
              <circle cx="25" cy="15" r="0.8" fill={t.forestDark} opacity="0.25" />
            </>
          )}
          {t.pattern === 'sand' && (
            <>
              <path d="M3 8 h5 M15 5 h4 M21 16 h4 M8 21 h6 M25 25 h2" stroke={t.landLine} strokeWidth="1" opacity="0.32" strokeLinecap="round" />
              <circle cx="12" cy="14" r="0.8" fill={t.landLine} opacity="0.3" />
            </>
          )}
          {t.pattern === 'snow' && (
            <>
              <circle cx="5" cy="7" r="1.2" fill="#ffffff" opacity="0.8" />
              <circle cx="19" cy="16" r="1" fill="#ffffff" opacity="0.65" />
              <circle cx="24" cy="5" r="0.8" fill={t.landLine} opacity="0.35" />
              <path d="M8 22 h4" stroke={t.landLine} strokeWidth="0.9" opacity="0.33" strokeLinecap="round" />
            </>
          )}
          {t.pattern === 'speckle' && (
            <>
              <circle cx="6" cy="8" r="1.1" fill={t.landLine} opacity="0.32" />
              <circle cx="20" cy="17" r="1.3" fill={t.landDeep} opacity="0.5" />
              <circle cx="14" cy="26" r="0.8" fill={t.landLine} opacity="0.3" />
              <path d="M21 5 l2 2" stroke={t.landLine} strokeWidth="0.9" opacity="0.3" />
            </>
          )}
        </pattern>
      </defs>

      {/* sea / base */}
      <rect x="0" y="0" width="1200" height="720" fill={`url(#${id('sea')})`} />
      {map.seaBg && map.showWaves !== false && (
        <g mask={`url(#${id('seaMask')})`} stroke={t.riverLight} strokeWidth="1.5" fill="none" opacity="0.34" strokeLinecap="round">
          {wavePaths}
        </g>
      )}

      {/* land */}
      {map.landPaths.map((d, i) => (
        <path key={`land-${i}`} d={d} fill={t.land} stroke={t.landLine} strokeWidth="3" strokeLinejoin="round" />
      ))}
      {(map.islands ?? []).map((isl, i) => (
        <g key={`isl-${i}`} transform={isl.rot ? `rotate(${isl.rot} ${isl.x} ${isl.y})` : undefined}>
          <ellipse cx={isl.x} cy={isl.y} rx={isl.rx + 3} ry={isl.ry + 3} fill={t.landDeep} opacity="0.55" />
          <ellipse cx={isl.x} cy={isl.y} rx={isl.rx} ry={isl.ry} fill={t.land} stroke={t.landLine} strokeWidth="2.6" />
          <ellipse cx={isl.x - isl.rx * 0.18} cy={isl.y - isl.ry * 0.25} rx={isl.rx * 0.55} ry={isl.ry * 0.4} fill={t.fieldA} opacity="0.45" />
        </g>
      ))}

      {/* soft ownership glow around controlled points */}
      {mission.nodes.map((n, i) => {
        const owner = ownersKey[i];
        if (owner !== 'p' && owner !== 'e') return null;
        const r = n.type === 'hq' ? 250 : 150;
        return (
          <circle
            key={`zone-${n.id}`}
            cx={n.x}
            cy={n.y}
            r={r}
            fill={`url(#${id(owner === 'p' ? 'zoneBlue' : 'zoneRed')})`}
          />
        );
      })}

      {/* cultivated fields */}
      {(map.fields ?? []).map((f, i) => {
        const cx = f.x + f.w / 2;
        const cy = f.y + f.h / 2;
        const fill = (f.tone ?? 0) === 0 ? t.fieldA : t.fieldB;
        const rows = [];
        for (let y = 10; y < f.h - 4; y += 9) {
          rows.push(<line key={y} x1="0" y1={y} x2={f.w} y2={y} stroke={t.landLine} strokeWidth="1" opacity="0.35" strokeDasharray="7 6" />);
        }
        return (
          <g key={`field-${i}`} transform={`rotate(${f.rot} ${cx} ${cy})`} opacity="0.62">
            <rect x={f.x} y={f.y} width={f.w} height={f.h} rx="12" fill={fill} stroke={t.landLine} strokeWidth="1.6" />
            {rows}
          </g>
        );
      })}

      {/* lakes */}
      {(map.lakes ?? []).map((lake, i) => (
        <g key={`lake-${i}`} transform={lake.rot ? `rotate(${lake.rot} ${lake.x} ${lake.y})` : undefined}>
          <ellipse cx={lake.x} cy={lake.y} rx={lake.rx + 7} ry={lake.ry + 6} fill={t.landDeep} opacity="0.6" />
          <ellipse cx={lake.x} cy={lake.y} rx={lake.rx} ry={lake.ry} fill={t.river} stroke={t.landLine} strokeWidth="2" />
          <ellipse cx={lake.x - lake.rx * 0.15} cy={lake.y - lake.ry * 0.22} rx={lake.rx * 0.58} ry={lake.ry * 0.36} fill={t.riverLight} opacity="0.3" />
          <path d={`M${lake.x - lake.rx * 0.55} ${lake.y + lake.ry * 0.15} q${lake.rx * 0.3} -6 ${lake.rx * 0.6} 0`} stroke={t.riverLight} strokeWidth="1.6" fill="none" opacity="0.45" />
        </g>
      ))}

      {/* rivers */}
      {(map.rivers ?? []).map((d, i) => (
        <g key={`river-${i}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke={t.landLine} strokeWidth="18" opacity="0.28" />
          <path d={d} stroke={t.river} strokeWidth="13" />
          <path d={d} stroke={t.riverLight} strokeWidth="4.5" opacity="0.5" />
        </g>
      ))}
      {(map.bridges ?? []).map((b, i) => (
        <g key={`bridge-${i}`} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`}>
          <rect x="-15" y="-8" width="30" height="16" rx="2.5" fill={t.road} stroke={t.roadEdge} strokeWidth="2.2" />
          <path d="M-12 -8 V8 M12 -8 V8 M-15 -4 H15 M-15 4 H15" stroke={t.fieldA} strokeWidth="1.4" opacity="0.75" />
        </g>
      ))}

      {/* dunes */}
      {(map.dunes ?? []).map((d, i) => (
        <g key={`dune-${i}`} fill="none" strokeLinecap="round" opacity="0.6">
          <path d={`M${d.x - 44 * d.s} ${d.y} q${22 * d.s} ${-13 * d.s} ${46 * d.s} 0`} stroke={t.landDeep} strokeWidth={3 * d.s} />
          <path d={`M${d.x - 32 * d.s} ${d.y + 5 * d.s} q${20 * d.s} ${-10 * d.s} ${42 * d.s} 0`} stroke={t.fieldA} strokeWidth={3.2 * d.s} />
          <path d={`M${d.x - 16 * d.s} ${d.y + 12 * d.s} q${18 * d.s} ${-6 * d.s} ${34 * d.s} 0`} stroke={t.landLine} strokeWidth="1.5" opacity="0.6" />
        </g>
      ))}

      {/* rocks */}
      {(map.rocks ?? []).map((r, i) => (
        <g key={`rock-${i}`} transform={`translate(${r.x} ${r.y}) scale(${r.s})`}>
          <ellipse cx="4" cy="12" rx="24" ry="5" fill="#000" opacity="0.12" />
          <path d="M-20 10 L-11 -9 L3 -15 L16 -4 L22 10Z" fill={t.mountain} stroke={t.mountainShadow} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M3 -15 L16 -4 L22 10 L5 10 L0 0Z" fill={t.mountainShadow} opacity="0.75" />
          <path d="M-11 -9 L3 -15 L0 0 L-7 1Z" fill={t.snowCap} opacity="0.25" />
        </g>
      ))}

      {/* mountains */}
      {mountains.map((cluster, ci) => (
        <g key={`mtn-${ci}`}>
          {cluster.peaks.map((p, pi) => (
            <g key={pi} transform={`translate(${p.x} ${p.y + 24}) scale(${p.s})`}>
              <ellipse cx="2" cy="2" rx="40" ry="8" fill="#000" opacity="0.1" />
              <path d="M-38 20 L-2 -36 L24 0 L38 20Z" fill={t.mountain} stroke={t.mountainShadow} strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M-2 -36 L24 0 L38 20 L4 20 L-10 2Z" fill={t.mountainShadow} opacity="0.82" />
              {cluster.snow && (
                <path d="M-2 -36 L-13 -18 L-6 -19 L-2 -13 L4 -20 L10 -16 L17 -8 L24 0 L10 -3 L4 6 L-4 0 L-10 2Z" fill={t.snowCap} opacity="0.95" />
              )}
              <path d="M-2 -36 L-10 2 L4 20" stroke="#000" opacity="0.1" strokeWidth="2" fill="none" />
            </g>
          ))}
        </g>
      ))}

      {/* forests */}
      {trees.map((tr, i) => (
        <TreeIcon key={`tree-${i}`} x={tr.x} y={tr.y} s={tr.s} pine={tr.pine} theme={t} />
      ))}

      {/* towns */}
      {houses.map((h, i) => (
        <g key={`house-${i}`} transform={`translate(${h.x} ${h.y}) rotate(${h.rot}) scale(${h.s})`}>
          <ellipse cx="0" cy="7" rx="11" ry="3" fill="#000" opacity="0.12" />
          <rect x="-7" y="-4" width="14" height="10" rx="1" fill={isModernTown ? '#e4dac5' : '#e6d7b8'} stroke={t.roadEdge} strokeWidth="1.1" />
          <path d="M-8.5 -4 L0 -11 L8.5 -4Z" fill={isModernTown && h.tone > 0.45 ? '#7b8791' : '#a05d43'} stroke={t.roadEdge} strokeWidth="1" strokeLinejoin="round" />
          <rect x="-2" y="0" width="4" height="5.5" fill={t.roadEdge} opacity="0.65" />
          <rect x="3.5" y="-1.5" width="2.4" height="2.6" fill="#f4d58b" opacity="0.9" />
        </g>
      ))}

      {/* landmarks */}
      {(map.landmarks ?? []).map((l, i) => (
        <Landmark key={`lm-${i}`} type={l.type} x={l.x} y={l.y} s={l.s} theme={t} flipped={i % 3 === 2} />
      ))}

      {/* supply routes */}
      {mission.links.map(([aId, bId], i) => {
        const a = nodeById.get(aId);
        const b = nodeById.get(bId);
        if (!a || !b) return null;
        if (map.linkStyle === 'road') {
          return (
            <g key={`link-${i}`} fill="none" strokeLinecap="round">
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={t.roadEdge} strokeWidth="9" opacity="0.55" />
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={t.road} strokeWidth="5" />
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#f6e9c8" strokeWidth="1.4" strokeDasharray="8 10" opacity="0.62" />
            </g>
          );
        }
        return (
          <g key={`link-${i}`} fill="none">
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={t.roadEdge} strokeWidth="7.5" opacity="0.5" />
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={t.roadEdge} strokeWidth="5" opacity="0.92" />
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#eeddb4" strokeWidth="11" strokeDasharray="1.6 10" opacity="0.88" />
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={t.road} strokeWidth="1.8" opacity="0.9" />
          </g>
        );
      })}

      {/* paper grain */}
      <rect x="0" y="0" width="1200" height="720" fill={`url(#${id('grain')})`} opacity="0.9" />

      {/* map labels */}
      {(map.labels ?? []).map((l, i) => {
        const fill = l.tone === 'water' ? t.water : l.tone === 'light' ? '#f6efdc' : t.ink;
        const size = l.size ?? 26;
        const anchor = l.rot ? 'middle' : 'middle';
        return (
          <text
            key={`label-${i}`}
            x={l.x}
            y={l.y}
            textAnchor={anchor}
            fontSize={size}
            fontFamily={l.italic ? "Georgia, 'Times New Roman', serif" : "'Barlow Condensed', 'Arial Narrow', sans-serif"}
            fontStyle={l.italic ? 'italic' : 'normal'}
            fontWeight={l.italic ? 600 : 700}
            letterSpacing={l.spacing ?? (l.italic ? 1 : size * 0.12)}
            fill={fill}
            opacity={l.tone === 'water' ? 0.62 : 0.36}
            transform={l.rot ? `rotate(${l.rot} ${l.x} ${l.y})` : undefined}
            style={{ userSelect: 'none' }}
          >
            {l.italic ? l.text : l.text.toLocaleUpperCase('tr-TR')}
          </text>
        );
      })}

      {/* the front line */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g filter={`url(#${id('frontGlow')})`} opacity="0.78">
          <path d={map.frontline} stroke="#3b82f6" strokeWidth="25" transform={`translate(${blueShift} 0)`} />
          <path d={map.frontline} stroke="#ef4444" strokeWidth="25" transform={`translate(${redShift} 0)`} />
        </g>
        <path d={map.frontline} stroke="#f8eed8" strokeWidth="1.8" opacity="0.55" strokeDasharray="5 8" />
      </g>
    </svg>
  );
});
