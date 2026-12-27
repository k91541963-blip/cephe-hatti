import { useId } from 'react';
import type { Era, FactionId, UnitType } from '../types';

export interface ArtPalette {
  bg1: string;
  bg2: string;
  bg3: string;
  base: string;
  base2: string;
  base3: string;
  dark: string;
  trim: string;
  vest: string;
  straps: string;
  horse: string;
  skin: string;
  skinDark: string;
  bright: string;
  weaponMetal: string;
  weaponWood: string;
  typeColor: string;
}

const BG: Record<FactionId, [string, string, string]> = {
  britain: ['#3d6152', '#13251f', '#d7c38a'],
  france: ['#385f8d', '#13253c', '#dfca95'],
  ottoman: ['#803333', '#301010', '#efca7e'],
  russia: ['#42634a', '#15271d', '#dfc17a'],
  persia: ['#356f55', '#112b20', '#e8cb86'],
  germany: ['#505c66', '#1a2229', '#d8c9a5'],
  crisis: ['#303744', '#0d1016', '#f18c3a'],
};

const SKIN: Record<FactionId, [string, string]> = {
  britain: ['#e8b48e', '#c78f6c'],
  france: ['#e5af89', '#c28a67'],
  ottoman: ['#dba57a', '#b7815b'],
  russia: ['#e3b18b', '#bf8c69'],
  persia: ['#d8a77d', '#b3805c'],
  germany: ['#e6b28c', '#c38e6b'],
  crisis: ['#cf9c81', '#a9775f'],
};

type Uniform = {
  base: string;
  base2: string;
  base3: string;
  dark: string;
  trim: string;
  vest: string;
  straps: string;
  horse: string;
};

const UNIFORMS: Record<FactionId, Record<Era, Uniform>> = {
  britain: {
    ww1: { base: '#6f6744', base2: '#585336', base3: '#857a52', dark: '#403b28', trim: '#b34136', vest: '#5c5538', straps: '#4a3725', horse: '#3a2b22' },
    ww2: { base: '#59603f', base2: '#454b31', base3: '#707752', dark: '#333825', trim: '#b34136', vest: '#4a5036', straps: '#3d3a27', horse: '#33261f' },
    modern: { base: '#5d6448', base2: '#3f4736', base3: '#7a7257', dark: '#2e3328', trim: '#b34136', vest: '#333a2f', straps: '#232820', horse: '#2e343a' },
  },
  france: {
    ww1: { base: '#5a7da1', base2: '#476887', base3: '#7192b3', dark: '#33506c', trim: '#b63f3a', vest: '#4d6c8a', straps: '#3f2f35', horse: '#5b3b26' },
    ww2: { base: '#60694a', base2: '#4a5338', base3: '#787f5e', dark: '#383f2c', trim: '#b63f3a', vest: '#50583d', straps: '#403326', horse: '#5f3e28' },
    modern: { base: '#50604a', base2: '#3a4737', base3: '#6d7258', dark: '#2b3429', trim: '#b63f3a', vest: '#2f382d', straps: '#21261f', horse: '#3f4448' },
  },
  ottoman: {
    ww1: { base: '#7a5d3d', base2: '#61492e', base3: '#947551', dark: '#47331f', trim: '#b3362f', vest: '#665035', straps: '#43301f', horse: '#855a35' },
    ww2: { base: '#605d3f', base2: '#4a4730', base3: '#7b7654', dark: '#383626', trim: '#b3362f', vest: '#505037', straps: '#423421', horse: '#7a5634' },
    modern: { base: '#515c48', base2: '#3c4636', base3: '#706d58', dark: '#2d3529', trim: '#c43b32', vest: '#323a2f', straps: '#22271f', horse: '#3b4046' },
  },
  russia: {
    ww1: { base: '#606749', base2: '#4a5137', base3: '#7a805f', dark: '#363c29', trim: '#b93e34', vest: '#51573d', straps: '#3c2f21', horse: '#342d27' },
    ww2: { base: '#4d5b3e', base2: '#3a462f', base3: '#657152', dark: '#2b3424', trim: '#b93e34', vest: '#3f4a34', straps: '#332b20', horse: '#2e2927' },
    modern: { base: '#414c3c', base2: '#2e372d', base3: '#666b54', dark: '#232a22', trim: '#b93e34', vest: '#2a322a', straps: '#1e231d', horse: '#32373b' },
  },
  persia: {
    ww1: { base: '#77684a', base2: '#604f36', base3: '#948261', dark: '#443524', trim: '#2f7d55', vest: '#66553a', straps: '#3e2f20', horse: '#6f5032' },
    ww2: { base: '#686449', base2: '#514d37', base3: '#87815f', dark: '#393623', trim: '#2f7d55', vest: '#57533c', straps: '#3a2f20', horse: '#64482e' },
    modern: { base: '#7a7052', base2: '#5c533d', base3: '#9a8c66', dark: '#40392a', trim: '#d4a63f', vest: '#454637', straps: '#302b20', horse: '#474c50' },
  },
  germany: {
    ww1: { base: '#596166', base2: '#444c51', base3: '#737b80', dark: '#30363a', trim: '#c9a646', vest: '#4b5358', straps: '#332a24', horse: '#2f2b29' },
    ww2: { base: '#46534f', base2: '#34403d', base3: '#5d6b66', dark: '#252e2c', trim: '#c0c7cb', vest: '#3b4844', straps: '#2c2824', horse: '#2d2a28' },
    modern: { base: '#414d42', base2: '#2d372f', base3: '#6b705b', dark: '#202822', trim: '#d4a63f', vest: '#2f3a31', straps: '#1e231e', horse: '#363b3f' },
  },
  crisis: {
    ww1: { base: '#3b404b', base2: '#292d35', base3: '#565c68', dark: '#171a20', trim: '#e8772e', vest: '#343943', straps: '#22262e', horse: '#1f2228' },
    ww2: { base: '#3a3f4a', base2: '#282c34', base3: '#555b67', dark: '#16191f', trim: '#e8772e', vest: '#333842', straps: '#21252d', horse: '#1e2127' },
    modern: { base: '#252a34', base2: '#171b22', base3: '#3d4450', dark: '#0d1015', trim: '#f08a3a', vest: '#1d222a', straps: '#e8772e', horse: '#1a1d24' },
  },
};

export const TYPE_COLORS: Record<UnitType, string> = {
  infantry: '#4b9be8',
  cavalry: '#e0994a',
  healer: '#3fc584',
};

export function artPalette(faction: FactionId, era: Era, type: UnitType): ArtPalette {
  const u = UNIFORMS[faction][era];
  const [bg1, bg2, bg3] = BG[faction];
  const [skin, skinDark] = SKIN[faction];
  return {
    bg1,
    bg2,
    bg3,
    ...u,
    skin,
    skinDark,
    bright: bg3,
    weaponMetal: era === 'modern' ? '#1b2025' : era === 'ww2' ? '#22262a' : '#2c2c2d',
    weaponWood: era === 'ww1' ? '#6b4629' : era === 'ww2' ? '#4b3a2b' : '#171b20',
    typeColor: TYPE_COLORS[type],
  };
}

// A tiny flag / emblem used on shoulders, helmets and vehicles.
export function FactionMark({
  faction,
  era,
  x = 0,
  y = 0,
  s = 1,
}: {
  faction: FactionId;
  era: Era;
  x?: number;
  y?: number;
  s?: number;
}) {
  let content: JSX.Element;
  switch (faction) {
    case 'britain':
      content = (
        <>
          <rect x="-5" y="-3.2" width="10" height="6.4" fill="#1e396b" />
          <path d="M-5 -3.2 L5 3.2 M5 -3.2 L-5 3.2" stroke="#f4efe1" strokeWidth="1.7" />
          <path d="M-5 -3.2 L5 3.2 M5 -3.2 L-5 3.2" stroke="#c33b33" strokeWidth="0.8" />
          <path d="M0 -3.2 V3.2 M-5 0 H5" stroke="#f4efe1" strokeWidth="2.6" />
          <path d="M0 -3.2 V3.2 M-5 0 H5" stroke="#c33b33" strokeWidth="1.3" />
        </>
      );
      break;
    case 'france':
      content = (
        <>
          <rect x="-5" y="-3.2" width="3.34" height="6.4" fill="#284b8c" />
          <rect x="-1.66" y="-3.2" width="3.34" height="6.4" fill="#f4efe1" />
          <rect x="1.68" y="-3.2" width="3.32" height="6.4" fill="#c33b33" />
        </>
      );
      break;
    case 'ottoman':
      content = (
        <>
          <rect x="-5" y="-3.2" width="10" height="6.4" fill="#b32626" />
          <circle cx="-0.7" cy="0" r="2.25" fill="#f8f1df" />
          <circle cx="0.25" cy="0" r="1.75" fill="#b32626" />
          <path d="M1.9 -1.3 L2.3 -0.3 L3.3 -0.3 L2.5 0.3 L2.8 1.3 L1.9 0.7 L1 1.3 L1.3 0.3 L0.5 -0.3 L1.5 -0.3Z" fill="#f8f1df" />
        </>
      );
      break;
    case 'russia':
      if (era === 'ww1') {
        content = (
          <>
            <rect x="-5" y="-3.2" width="10" height="2.14" fill="#1c1c1c" />
            <rect x="-5" y="-1.06" width="10" height="2.12" fill="#d9ae45" />
            <rect x="-5" y="1.06" width="10" height="2.14" fill="#f4efe1" />
            <circle cx="0" cy="0" r="1.25" fill="#f7e8bd" stroke="#6a5222" strokeWidth=".5" />
          </>
        );
      } else {
        content = (
          <>
            <rect x="-5" y="-3.2" width="10" height="2.14" fill="#f4efe1" />
            <rect x="-5" y="-1.06" width="10" height="2.12" fill="#2c56a0" />
            <rect x="-5" y="1.06" width="10" height="2.14" fill="#c33b33" />
          </>
        );
      }
      break;
    case 'persia':
      content = (
        <>
          <rect x="-5" y="-3.2" width="10" height="2.14" fill="#2c8a5e" />
          <rect x="-5" y="-1.06" width="10" height="2.12" fill="#f4efe1" />
          <rect x="-5" y="1.06" width="10" height="2.14" fill="#c33b33" />
          <circle cx="0" cy="0" r="1.55" fill="#d4a63f" />
          <path d="M-2.2 1.4 Q-1 -1.8 0 0.9 Q1 -1.8 2.2 1.4Z" fill="#a67d2b" />
        </>
      );
      break;
    case 'germany':
      if (era === 'ww2') {
        content = (
          <>
            <rect x="-5" y="-3.2" width="10" height="6.4" fill="#a52f2b" />
            <circle cx="0" cy="0" r="2.45" fill="#f4efe1" />
            <path d="M-1.9 0 H1.9 M0 -1.9 V1.9" stroke="#1b1b1b" strokeWidth="1.15" />
          </>
        );
      } else if (era === 'modern') {
        content = (
          <>
            <rect x="-5" y="-3.2" width="10" height="2.14" fill="#1b1b1b" />
            <rect x="-5" y="-1.06" width="10" height="2.14" fill="#c33b33" />
            <rect x="-5" y="1.08" width="10" height="2.12" fill="#e0b241" />
          </>
        );
      } else {
        content = (
          <>
            <rect x="-5" y="-3.2" width="10" height="2.14" fill="#1b1b1b" />
            <rect x="-5" y="-1.06" width="10" height="2.14" fill="#f4efe1" />
            <rect x="-5" y="1.08" width="10" height="2.12" fill="#b22f2a" />
            <path d="M-1.7 0 H1.7 M0 -1.7 V1.7" stroke="#202020" strokeWidth="1" />
          </>
        );
      }
      break;
    case 'crisis':
    default:
      content = (
        <>
          <rect x="-5" y="-3.2" width="10" height="6.4" fill="#171b23" stroke="#e8772e" strokeWidth="0.7" />
          <path d="M-4.2 2.4 L-1.2 -2.6 H1.2 L-1.8 2.4Z" fill="#f08a3a" />
          <path d="M0.2 2.6 L3.2 -2.6 H4.6 L1.8 2.6Z" fill="#f08a3a" opacity=".8" />
        </>
      );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      {content}
    </g>
  );
}

function CrisisHelmet({ era, pal }: { era: Era; pal: ArtPalette }) {
  const visor = '#f08a3a';
  return (
    <g>
      <path
        d="M31 43 L33 25 L43 16 L57 16 L67 25 L69 43 C61 47 39 47 31 43Z"
        fill={era === 'modern' ? '#1b1f27' : pal.base}
        stroke="#0a0c10"
        strokeWidth="1.5"
      />
      <path d="M37 25 L50 19 L63 25" stroke={era === 'modern' ? '#4c5564' : pal.base3} strokeWidth="2.2" fill="none" />
      <path d="M33 27 L42 21 L40 26 L34 31Z" fill={era === 'modern' ? '#2b313c' : pal.base2} />
      <path d="M67 27 L58 21 L60 26 L66 31Z" fill={era === 'modern' ? '#2b313c' : pal.base2} />
      {era === 'modern' ? (
        <>
          <rect x="34.5" y="34.5" width="31" height="9" rx="2.6" fill="#0b0e13" stroke="#e8772e" strokeWidth="1.2" />
          <rect x="37" y="37" width="26" height="4.2" rx="2" fill={visor} />
          <path d="M41 37.5 L47 40.5" stroke="#ffe0b0" strokeWidth="1.3" opacity=".75" />
        </>
      ) : (
        <>
          <rect x="33.5" y="36" width="33" height="4.2" rx="1.8" fill={visor} opacity=".95" />
          <path d="M37 43 Q50 49 63 43 L60 53 Q50 57 40 53Z" fill="#1d222b" />
        </>
      )}
      <circle cx="62" cy="30" r="2.2" fill={pal.trim} />
    </g>
  );
}

export function Headgear({
  faction,
  era,
  pal,
}: {
  faction: FactionId;
  era: Era;
  pal: ArtPalette;
}) {
  if (faction === 'crisis') return <CrisisHelmet era={era} pal={pal} />;

  if (era === 'modern') {
    const visor =
      faction === 'britain'
        ? '#93c2d2'
        : faction === 'france'
          ? '#b5d4dc'
          : faction === 'ottoman'
            ? '#e8b45c'
            : faction === 'russia'
              ? '#9fc3cc'
              : faction === 'persia'
                ? '#e6c37a'
                : '#a9cfd8';
    return (
      <g>
        <path
          d="M31 42 C30 22 40 16 50 16 C60 16 70 22 69 42 C63 46 37 46 31 42Z"
          fill={pal.base}
          stroke={pal.dark}
          strokeWidth="1.4"
        />
        <path d="M36 27 Q42 21 49 24 M55 23 Q62 27 64 34" stroke={pal.base3} strokeWidth="5" fill="none" opacity=".8" strokeLinecap="round" />
        <path d="M43 21 Q48 19 53 22" stroke={pal.base2} strokeWidth="3.5" fill="none" opacity=".85" strokeLinecap="round" />
        <path d="M32 42 Q50 37 68 42 L66 46 Q50 42 34 46Z" fill={pal.dark} />
        {faction === 'france' && <rect x="47.2" y="19.5" width="5.6" height="7" rx="1.6" fill={pal.dark} />}
        {faction === 'ottoman' && (
          <>
            <circle cx="50" cy="26" r="3" fill={pal.trim} />
            <circle cx="51" cy="25.2" r="2.2" fill={pal.base} />
          </>
        )}
        {faction === 'russia' && <circle cx="50" cy="26" r="3" fill={pal.trim} />}
        {faction === 'persia' && <circle cx="50" cy="26" r="3" fill={pal.trim} />}
        {faction === 'germany' && (
          <path d="M47 26 H53 M50 23 V29" stroke={pal.trim} strokeWidth="1.7" strokeLinecap="round" />
        )}
        {faction === 'britain' && <path d="M47 27 L50 23 L53 27 L50 30Z" fill={pal.bright} opacity=".85" />}
        {/* headset ears */}
        <rect x="28.4" y="40" width="4.8" height="9.5" rx="2.2" fill="#13181d" />
        <rect x="66.8" y="40" width="4.8" height="9.5" rx="2.2" fill="#13181d" />
        {faction === 'britain' || faction === 'france' ? (
          <path d="M31 49 Q36 56 45.5 56.5" stroke="#13181d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        ) : null}
        {/* tactical goggles */}
        <rect x="34" y="41" width="32" height="3.2" rx="1.4" fill="#11161b" />
        <rect x="37.5" y="38.6" width="11" height="8.2" rx="3" fill={visor} stroke="#0f1317" strokeWidth="1.5" />
        <rect x="51.5" y="38.6" width="11" height="8.2" rx="3" fill={visor} stroke="#0f1317" strokeWidth="1.5" />
        <path d="M41 41 L45 43.2 M55 41 L59 43.2" stroke="#ffffff" strokeWidth="1" opacity=".55" />
      </g>
    );
  }

  if (era === 'ww1') {
    switch (faction) {
      case 'britain':
        return (
          <g>
            <path d="M31 40 C31 23 41 19 50 19 C59 19 69 23 69 40 Z" fill="#706b48" stroke="#4b4832" strokeWidth="1.2" />
            <ellipse cx="50" cy="40" rx="25" ry="5.5" fill="#7b7651" stroke="#4b4832" strokeWidth="1.2" />
            <path d="M33.5 39.5 Q50 43 66.5 39.5" stroke={pal.trim} strokeWidth="2.3" fill="none" opacity=".9" />
            <path d="M36 44 Q40 63 50 65 Q60 63 64 44" stroke="#4b4635" strokeWidth="1.4" fill="none" opacity=".75" />
          </g>
        );
      case 'france':
        return (
          <g>
            <path d="M32 42 C32 24 42 20 50 20 C58 20 68 24 68 42 Z" fill="#6285a9" stroke="#3b5875" strokeWidth="1.2" />
            <path d="M29 42 Q50 35 71 42 L70 45.5 Q50 39 30 45.5Z" fill="#476b8e" />
            <path d="M46.5 21 Q50 13 53.5 21 L53 35 L47 35Z" fill="#c9a646" stroke="#8f7230" strokeWidth=".8" />
            <path d="M30 43 Q28 54 42 64 M70 43 Q72 54 58 64" stroke="#3f5870" strokeWidth="1.5" fill="none" />
            <circle cx="50" cy="38" r="2" fill="#d8b35a" />
          </g>
        );
      case 'ottoman':
        return (
          <g>
            <path d="M32 40 C31 21 40 15 50 15 C61 15 68 22 68 39 C64 42 56 43 50 43 C44 43 37 43 32 40Z" fill="#70563b" stroke="#493623" strokeWidth="1.2" />
            <path d="M65 38 C73 44 74 54 69 61 L62 56 C65 51 64 45 61 41Z" fill="#5d4530" stroke="#493623" strokeWidth=".8" />
            <path d="M35 27 Q50 21 65 28 M34 33 Q50 27 66 34" stroke="#a5865f" strokeWidth="1.6" fill="none" opacity=".75" />
            <path d="M35 40 Q50 36 65 40" stroke={pal.trim} strokeWidth="2.6" fill="none" />
            <circle cx="50" cy="29" r="3.1" fill="#d9b04e" stroke="#8b6c2c" strokeWidth=".7" />
            <path d="M48.6 29.4 A1.8 1.8 0 1 0 50.4 31.5 A1.4 1.4 0 1 1 48.6 29.4Z" fill="#7a2424" />
          </g>
        );
      case 'russia':
        return (
          <g>
            <path d="M32 38 C30 17 40 11 50 11 C60 11 70 17 68 38 C62 34 38 34 32 38Z" fill="#5c5749" stroke="#3d392f" strokeWidth="1.2" />
            <path d="M36 28 Q50 20 64 28 M34 34 Q50 26 66 34" stroke="#7d7764" strokeWidth="1.6" fill="none" opacity=".7" />
            <path d="M33 38 Q50 32 67 38 L66 43.5 Q50 38 34 43.5Z" fill="#4b463a" />
            <circle cx="50" cy="30" r="3.4" fill="#d4ad4b" stroke="#8f7230" strokeWidth=".8" />
            <path d="M46.7 30 H53.3 M50 26.7 V33.3" stroke="#6d5626" strokeWidth="1" />
            <path d="M34 43 Q33 54 43 63 M66 43 Q67 54 57 63" stroke="#3a332a" strokeWidth="1.4" fill="none" opacity=".75" />
          </g>
        );
      case 'persia':
        return (
          <g>
            <path d="M35 36 C34 14 42 8 50 8 C58 8 66 14 65 36 C60 40 40 40 35 36Z" fill="#27241f" stroke="#11100e" strokeWidth="1.2" />
            <path d="M39 16 Q50 12 61 17 M38 23 Q50 19 62 24" stroke="#4d463c" strokeWidth="1.4" fill="none" opacity=".8" />
            <path d="M35 35 Q50 31 65 35 L64 40.5 Q50 36 36 40.5Z" fill="#3a352e" />
            <circle cx="50" cy="28" r="3.3" fill="#d6ad4b" stroke="#8c6d2b" strokeWidth=".7" />
            <path d="M47.5 29.5 Q50 26 52.5 29.5" stroke="#8c6d2b" fill="none" />
            <path d="M35.5 41 Q34 53 44 63 M64.5 41 Q66 53 56 63" stroke="#312c26" strokeWidth="1.4" fill="none" opacity=".75" />
          </g>
        );
      case 'germany':
      default:
        return (
          <g>
            <path d="M32 40 C33 22 42 18 50 18 C58 18 67 22 68 40 Z" fill="#35312b" stroke="#1d1a16" strokeWidth="1.2" />
            <path d="M29 41 Q50 34 71 41 L70 44.5 Q50 39 30 44.5Z" fill="#25221e" />
            <path d="M49 19 L47.5 8 H52.5 L51 19Z" fill="#c9a646" stroke="#806629" strokeWidth=".7" />
            <circle cx="50" cy="34" r="5" fill="#c9a646" stroke="#806629" strokeWidth=".9" />
            <path d="M47 34 H53 M50 31 V37" stroke="#3a2e18" strokeWidth="1.1" />
            <path d="M32 42 Q31 52 43 63 M68 42 Q69 52 57 63" stroke="#2a241e" strokeWidth="1.4" fill="none" />
          </g>
        );
    }
  }

  // World War II headgear.
  switch (faction) {
    case 'britain':
      return (
        <g>
          <path d="M31 40 C31 22 41 18 50 18 C59 18 69 22 69 40 Z" fill="#5b6241" stroke="#3d432c" strokeWidth="1.2" />
          <ellipse cx="50" cy="40" rx="25" ry="5.5" fill="#667049" stroke="#3d432c" strokeWidth="1.2" />
          <path d="M35 30 L65 38 M65 28 L36 40 M40 22 L60 42 M60 22 L40 42" stroke="#393f2b" strokeWidth=".85" opacity=".55" />
          <path d="M36 44 Q40 63 50 65 Q60 63 64 44" stroke="#3e3b2b" strokeWidth="1.5" fill="none" />
        </g>
      );
    case 'france':
      return (
        <g>
          <path d="M32 42 C32 24 42 20 50 20 C58 20 68 24 68 42 Z" fill="#606a49" stroke="#3d452f" strokeWidth="1.2" />
          <path d="M29 42 Q50 35 71 42 L70 45.5 Q50 39 30 45.5Z" fill="#4c563b" />
          <path d="M46.5 21 Q50 14 53.5 21 L53 35 L47 35Z" fill="#6f7852" stroke="#444b35" strokeWidth=".8" />
          <circle cx="50" cy="36.5" r="2.1" fill="#c9a646" />
          <path d="M36 44 Q40 63 50 65 Q60 63 64 44" stroke="#3a3b2c" strokeWidth="1.4" fill="none" opacity=".8" />
        </g>
      );
    case 'ottoman':
      return (
        <g>
          <path d="M34 37 C36 22 44 18 55 20 C63 22 66 28 66 36 C58 32 44 32 34 37Z" fill="#5f5e41" stroke="#3e3c29" strokeWidth="1.2" />
          <path d="M34 37 Q49 31 66 36 L70 40.5 Q50 35 32 41.5Z" fill="#42422f" />
          <path d="M36 33 Q50 28 65 33" stroke="#8a2626" strokeWidth="2.2" fill="none" />
          <circle cx="51" cy="29" r="2.7" fill="#d8b154" />
          <path d="M51.8 26.8 A2.1 2.1 0 1 0 52.9 30.4 A1.6 1.6 0 1 1 51.8 26.8Z" fill="#8a2626" />
          <path d="M36 44 Q40 62 50 64 Q60 62 64 44" stroke="#353524" strokeWidth="1.4" fill="none" opacity=".8" />
        </g>
      );
    case 'russia':
      return (
        <g>
          <path d="M31 42 C30 22 40 17 50 17 C60 17 70 22 69 42 C65 45 35 45 31 42Z" fill="#4f5a3e" stroke="#37402b" strokeWidth="1.2" />
          <path d="M31 41 Q50 36 69 41 L68 45.5 Q50 40 32 45.5Z" fill="#414a34" />
          <path d="M36 44 Q40 62 50 64 Q60 62 64 44" stroke="#383d2a" strokeWidth="1.4" fill="none" opacity=".8" />
          <circle cx="50" cy="27" r="2.3" fill="#c0392b" />
          <path d="M49 26 L51.2 27.2 L49.2 28.4Z" fill="#f1d58a" />
        </g>
      );
    case 'persia':
      return (
        <g>
          <path d="M34 37 C36 22 44 17 55 19 C63 21 66 28 66 36 C58 32 44 32 34 37Z" fill="#69664a" stroke="#45442f" strokeWidth="1.2" />
          <path d="M35 36 Q50 31 66 36 L70 41.5 Q50 35 32 42.5Z" fill="#3d3d2c" />
          <path d="M36 32 Q50 27 65 32" stroke="#c9a646" strokeWidth="2" fill="none" />
          <circle cx="50" cy="28.5" r="3" fill="#d6ad4b" stroke="#8d6e2c" strokeWidth=".7" />
          <path d="M36 44 Q40 62 50 64 Q60 62 64 44" stroke="#373524" strokeWidth="1.4" fill="none" opacity=".8" />
        </g>
      );
    case 'germany':
    default:
      return (
        <g>
          <path d="M31 42 C30 21 40 16 50 16 C60 16 70 21 69 42 L75 48 C68 50 60 47 56 45 L44 45 C40 47 32 50 25 48Z" fill="#3f4d48" stroke="#28322f" strokeWidth="1.2" />
          <path d="M33 41 Q50 35 67 41" stroke="#58655f" strokeWidth="1.4" fill="none" opacity=".7" />
          <circle cx="36" cy="34" r="1.2" fill="#26302d" />
          <circle cx="64" cy="34" r="1.2" fill="#26302d" />
          <path d="M36 46 Q40 63 50 65 Q60 63 64 46" stroke="#2a2e29" strokeWidth="1.5" fill="none" />
        </g>
      );
  }
}

export function ModernCavalry({ faction, pal }: { faction: FactionId; pal: ArtPalette }) {
  const uid = useId().replace(/:/g, '');
  const body = 'M8 82 L13 67 H34 L43 57 H69 L78 67 H92 V82 Z';
  return (
    <g>
      <defs>
        <clipPath id={`veh-${uid}`}>
          <path d={body} />
        </clipPath>
      </defs>
      <ellipse cx="50" cy="89" rx="39" ry="6" fill="#000" opacity=".28" />
      <path d={body} fill={pal.base} stroke={pal.dark} strokeWidth="1.7" strokeLinejoin="round" />
      <g clipPath={`url(#veh-${uid})`}>
        <ellipse cx="24" cy="76" rx="16" ry="7" fill={pal.base2} opacity=".92" transform="rotate(-18 24 76)" />
        <ellipse cx="76" cy="76" rx="15" ry="8" fill={pal.base3} opacity=".85" transform="rotate(22 76 76)" />
        <rect x="44" y="62" width="25" height="6" fill={pal.base2} opacity=".85" />
        <ellipse cx="57" cy="80" rx="8" ry="4" fill={pal.base3} opacity=".6" />
      </g>
      <path d="M43 67 L56 61 L61 67Z" fill="#a9d5df" opacity=".8" />
      <rect x="46.5" y="51.5" width="24" height="15" rx="4.5" fill={pal.dark} stroke={pal.base2} strokeWidth="1.4" />
      <rect x="67" y="55" width="29" height="3.8" rx="1.9" fill="#20252b" />
      <rect x="92" y="53.2" width="5" height="6.4" rx="1.2" fill="#20252b" />
      <rect x="66" y="50.6" width="9" height="5.2" rx="1.6" fill="#161a1f" />
      <line x1="50" y1="52" x2="45.5" y2="35.5" stroke="#1f252c" strokeWidth="1.4" />
      <circle cx="45.5" cy="35" r="1.7" fill={pal.trim} />
      <rect x="81.5" y="69.5" width="7" height="4.2" rx="1.2" fill="#ffe2a0" />
      <rect x="18" y="69.5" width="6" height="4" rx="1.2" fill="#ffe2a0" opacity=".9" />
      <circle cx="27" cy="84" r="10" fill="#12151a" stroke="#343b43" strokeWidth="2.2" />
      <circle cx="27" cy="84" r="4.2" fill="#6e7781" />
      <circle cx="73" cy="85" r="10" fill="#12151a" stroke="#343b43" strokeWidth="2.2" />
      <circle cx="73" cy="85" r="4.2" fill="#6e7781" />
      <rect x="35" y="76.5" width="14" height="10" rx="2.5" fill={pal.vest} stroke={pal.dark} strokeWidth=".8" />
      <FactionMark faction={faction} era="modern" x={42} y={81.5} s={0.88} />
      <rect x="52" y="82" width="9" height="3" rx="1.2" fill={pal.trim} />
      <path d="M77 73 l3.6 -5 3.4 5 -2 1 v4 h-3.2 v-4z" fill={pal.bright} opacity=".88" />
    </g>
  );
}
