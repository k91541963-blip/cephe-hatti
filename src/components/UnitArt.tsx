import { memo, useId } from 'react';
import type { Era, FactionId, UnitType } from '../types';
import { artPalette, FactionMark, Headgear, ModernCavalry } from './unitArtParts';

interface UnitArtProps {
  faction: FactionId;
  era: Era;
  type: UnitType;
  size?: number;
  className?: string;
}

/**
 * Hand-drawn SVG portraits for every nation, era and unit type.
 * 7 nations x 3 eras x 3 unit types share one parameterised drawing system:
 * the uniform, headgear, skin, weapon and (for modern cavalry) vehicle
 * all change per combination.
 */
export const UnitArt = memo(function UnitArt({
  faction,
  era,
  type,
  size = 64,
  className,
}: UnitArtProps) {
  const pal = artPalette(faction, era, type);
  const uid = useId().replace(/:/g, '');
  const frameId = `frame-${uid}`;
  const bgId = `bg-${uid}`;
  const bodyId = `body-${uid}`;

  const isCavalry = type === 'cavalry';
  const isModernCavalry = isCavalry && era === 'modern';
  const isHealer = type === 'healer';
  const shiftX = isCavalry && !isModernCavalry ? -7 : 0;

  const bodyPath = 'M14 100 C16 82 29 69 50 69 C71 69 84 82 86 100 Z';
  const horseLook =
    faction === 'ottoman'
      ? { coat: '#8b5d36', mane: '#3a2719' }
      : faction === 'persia'
        ? { coat: '#74502f', mane: '#2c1f15' }
        : faction === 'france'
          ? { coat: '#63402a', mane: '#2a1b12' }
          : { coat: pal.horse, mane: '#231b16' };

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={bgId} cx="35%" cy="22%" r="95%">
          <stop offset="0%" stopColor={pal.bg1} />
          <stop offset="62%" stopColor={pal.bg1} />
          <stop offset="100%" stopColor={pal.bg2} />
        </radialGradient>
        <clipPath id={frameId}>
          <circle cx="50" cy="50" r="47.1" />
        </clipPath>
        <clipPath id={bodyId}>
          <path d={bodyPath} />
        </clipPath>
      </defs>

      <circle cx="50" cy="50" r="49" fill={`url(#${bgId})`} />
      <g clipPath={`url(#${frameId})`}>
        {/* subtle radial rays */}
        <g opacity="0.16" fill="none" stroke={pal.bg3} strokeWidth="9">
          <path d="M50 55 L-10 -8 M50 55 L110 -8 M50 55 L-22 76 M50 55 L124 76" />
        </g>
        <circle cx="50" cy="50" r="40" fill="none" stroke={pal.bg3} strokeOpacity="0.14" strokeWidth="1.4" />
        {isHealer && <circle cx="50" cy="55" r="43" fill="#31bf7c" opacity="0.13" />}
        {isCavalry && !isModernCavalry && <circle cx="58" cy="62" r="40" fill="#d08a3d" opacity="0.07" />}

        {isModernCavalry && <ModernCavalry faction={faction} pal={pal} />}

        {!isModernCavalry && (
          <>
            {isHealer && era === 'modern' && (
              <g opacity="0.96">
                <line x1="16" y1="15" x2="31" y2="15" stroke="#1f2937" strokeWidth="1.2" />
                <line x1="23.5" y1="8" x2="23.5" y2="22" stroke="#1f2937" strokeWidth="1.2" />
                <circle cx="16" cy="15" r="3.4" fill="#1f2937" />
                <circle cx="31" cy="15" r="3.4" fill="#1f2937" />
                <circle cx="16" cy="15" r="1.5" fill="#cfd6dd" opacity="0.6" />
                <circle cx="31" cy="15" r="1.5" fill="#cfd6dd" opacity="0.6" />
                <rect x="20" y="13.5" width="7" height="7.5" rx="2" fill="#dfe5e9" stroke="#1f2937" strokeWidth="0.8" />
                <path d="M23.5 15.2 V19.6 M21.3 17.4 H25.7" stroke="#1f9d61" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M23.5 21.5 L20.5 27" stroke="#1f2937" strokeWidth="0.9" />
              </g>
            )}

            <g transform={`translate(${shiftX} 0)`}>
              {/* neck */}
              <rect x="43" y="55" width="14" height="16" rx="4" fill={pal.skinDark} />

              {/* torso */}
              <path d={bodyPath} fill={pal.base} />

              {/* modern camo blobs clipped to torso */}
              {era === 'modern' && (
                <g clipPath={`url(#${bodyId})`}>
                  <ellipse cx="24" cy="87" rx="19" ry="10" fill={pal.base2} transform="rotate(-20 24 87)" />
                  <ellipse cx="69" cy="81" rx="17" ry="9" fill={pal.base3} transform="rotate(22 69 81)" />
                  <ellipse cx="52" cy="96" rx="17" ry="7" fill={pal.base2} transform="rotate(-8 52 96)" />
                  <ellipse cx="82" cy="94" rx="10" ry="6" fill={pal.base3} transform="rotate(34 82 94)" />
                </g>
              )}
              {era !== 'modern' && faction === 'crisis' && (
                <g clipPath={`url(#${bodyId})`}>
                  <path d="M18 86 L40 74 L44 80 L24 94Z" fill={pal.base2} />
                  <path d="M62 76 L86 84 L82 91 L58 82Z" fill={pal.base3} opacity="0.75" />
                </g>
              )}

              {/* uniform tailoring */}
              {era === 'ww1' && (
                <>
                  <path d="M29 75 L68 100" stroke={pal.straps} strokeWidth="4.2" opacity="0.7" />
                  <path d="M71 75 L34 100" stroke={pal.straps} strokeWidth="3.2" opacity="0.45" />
                  <path d="M22 83 L31 76 M78 83 L69 76" stroke={pal.trim} strokeWidth="4" strokeLinecap="round" opacity="0.9" />
                  <rect x="30" y="88" width="12" height="9" rx="2" fill={pal.base2} opacity="0.9" />
                  <rect x="58" y="88" width="12" height="9" rx="2" fill={pal.base2} opacity="0.9" />
                  <circle cx="50" cy="87" r="1.5" fill={pal.bright} />
                  <circle cx="50" cy="93" r="1.5" fill={pal.bright} />
                </>
              )}
              {era === 'ww2' && (
                <>
                  <path d="M75 83 L70 76 M25 83 L30 76" stroke={pal.trim} strokeWidth="3.8" strokeLinecap="round" opacity="0.9" />
                  <path d="M34 73 L31 100 M66 73 L69 100" stroke={pal.straps} strokeWidth="4" opacity="0.78" />
                  <rect x="24" y="89" width="13" height="11" rx="2.4" fill={pal.base2} stroke={pal.dark} strokeWidth="0.7" />
                  <rect x="63" y="89" width="13" height="11" rx="2.4" fill={pal.base2} stroke={pal.dark} strokeWidth="0.7" />
                  <path d="M24 92 H37 M63 92 H76" stroke={pal.dark} strokeWidth="0.8" opacity="0.6" />
                </>
              )}
              {era === 'modern' && (
                <>
                  <path d="M32 75 Q50 69 68 75 L70 100 H30Z" fill={pal.vest} stroke={pal.dark} strokeWidth="1.2" />
                  <rect x="35" y="89" width="11" height="11" rx="2.2" fill={pal.base2} stroke={pal.dark} strokeWidth="0.8" />
                  <rect x="48" y="89" width="11" height="11" rx="2.2" fill={pal.base2} stroke={pal.dark} strokeWidth="0.8" />
                  <rect x="35" y="78" width="18" height="7" rx="2" fill={pal.base2} opacity="0.9" />
                  <rect x="63" y="78" width="6" height="10" rx="1.6" fill="#1a2026" />
                  <line x1="66.5" y1="78" x2="68" y2="66" stroke="#1a2026" strokeWidth="1.2" />
                  {faction === 'crisis' && (
                    <>
                      <path d="M33 84 H67" stroke={pal.trim} strokeWidth="2" />
                      <path d="M24 82 L30 77" stroke={pal.trim} strokeWidth="3.4" strokeLinecap="round" />
                    </>
                  )}
                </>
              )}

              {/* collar + shirt */}
              <path d="M39 69 L50 81 L61 69 L57 65 L50 73 L43 65Z" fill={pal.base2} />
              <path d="M45 68 L50 80 L55 68Z" fill={pal.base3} opacity="0.72" />
              {era === 'ww1' && (
                <>
                  <rect x="40.5" y="68.5" width="4" height="7" rx="1" fill={pal.trim} transform="rotate(24 42.5 72)" />
                  <rect x="55.5" y="68.5" width="4" height="7" rx="1" fill={pal.trim} transform="rotate(-24 57.5 72)" />
                </>
              )}

              {/* unit mark patch on the shoulder */}
              <FactionMark faction={faction} era={era} x={25} y={86} s={0.72} />

              {/* face */}
              <ellipse cx="50" cy="45" rx="15.5" ry="17" fill={pal.skin} />
              <path d="M38 54 Q50 64.5 62 54 Q58 62.5 50 63.5 Q42 62.5 38 54Z" fill="#000" opacity="0.08" />
              {faction === 'crisis' && era === 'modern' ? (
                <>
                  <path d="M40 51 Q50 48 60 51 L58 61 Q50 65 42 61Z" fill="#242a35" stroke="#0d1015" strokeWidth="0.9" />
                  <path d="M44 54 H56 M45 58 H55" stroke="#3e4756" strokeWidth="1" />
                </>
              ) : (
                <>
                  <ellipse cx="43.5" cy="45" rx="1.8" ry="2" fill="#261d16" />
                  <ellipse cx="56.5" cy="45" rx="1.8" ry="2" fill="#261d16" />
                  <circle cx="44.1" cy="44.4" r="0.55" fill="#fff" opacity="0.8" />
                  <circle cx="57.1" cy="44.4" r="0.55" fill="#fff" opacity="0.8" />
                  <path d="M40.5 41.5 Q43.5 40.2 46.5 41.3 M53.5 41.3 Q56.5 40.2 59.5 41.5" stroke="#3b2a1d" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  <path d="M50 45.5 L48.8 51.5 L51.3 51.5" stroke={pal.skinDark} strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M46.2 56.4 Q50 57.8 53.8 56.4" stroke="#6a3d2c" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  {era !== 'modern' && <path d="M39 51 Q42 53.2 44.5 51" stroke="#5f4633" strokeWidth="1.6" fill="none" opacity="0.25" strokeLinecap="round" />}
                </>
              )}

              {/* headgear */}
              <Headgear faction={faction} era={era} pal={pal} />

              {/* infantry weapon + arm */}
              {type === 'infantry' && (
                <>
                  <path d="M81 87 Q86 95 73 92" stroke={pal.base} strokeWidth="9" fill="none" strokeLinecap="round" />
                  {era === 'ww1' && (
                    <>
                      <line x1="66" y1="97" x2="78" y2="47" stroke={pal.weaponWood} strokeWidth="5" strokeLinecap="round" />
                      <line x1="75" y1="59" x2="85" y2="25" stroke={pal.weaponMetal} strokeWidth="2.1" strokeLinecap="round" />
                      <line x1="66" y1="97" x2="72" y2="74" stroke={pal.weaponWood} strokeWidth="5.2" strokeLinecap="round" />
                      <line x1="70.5" y1="75" x2="75" y2="59" stroke="#8f643d" strokeWidth="3.4" strokeLinecap="round" />
                      <circle cx="74.2" cy="66.5" r="1.7" fill="#c9a646" />
                      <circle cx="79.8" cy="40" r="1.3" fill={pal.weaponMetal} />
                    </>
                  )}
                  {era === 'ww2' && (
                    <>
                      <line x1="66" y1="97" x2="81" y2="52" stroke={pal.weaponWood} strokeWidth="4.8" strokeLinecap="round" />
                      <line x1="74" y1="73" x2="85" y2="45" stroke={pal.weaponMetal} strokeWidth="2.6" strokeLinecap="round" />
                      <line x1="77" y1="62" x2="88" y2="35" stroke={pal.weaponMetal} strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M77 63 L72 73 L76 74 L81 64Z" fill={pal.weaponMetal} />
                      <circle cx="74.5" cy="71" r="1.8" fill="#c9a646" />
                    </>
                  )}
                  {era === 'modern' && (
                    <>
                      <line x1="66" y1="97" x2="79" y2="62" stroke="#181c21" strokeWidth="5" strokeLinecap="round" />
                      <line x1="76" y1="70" x2="86" y2="45" stroke="#22272d" strokeWidth="3" strokeLinecap="round" />
                      <line x1="82" y1="55" x2="90" y2="35" stroke="#181c21" strokeWidth="1.8" strokeLinecap="round" />
                      <rect x="75" y="49" width="4.2" height="12" rx="1.3" fill="#14181d" transform="rotate(20 77 55)" />
                      <rect x="80" y="47" width="7.5" height="4.2" rx="1.6" fill="#14181d" transform="rotate(20 84 49)" />
                      <circle cx="84.8" cy="49.4" r="1.1" fill="#74c4d4" opacity="0.8" />
                      <rect x="68" y="82" width="5" height="7" rx="1.2" fill="#12161a" opacity="0.9" />
                    </>
                  )}
                  <circle cx="71" cy="86" r="4.2" fill={pal.skin} stroke={pal.skinDark} strokeWidth="0.8" />
                </>
              )}

              {/* healer satchel + arm */}
              {type === 'healer' && (
                <>
                  <path d="M82 86 Q84 94 67 87" stroke={pal.base} strokeWidth="9" fill="none" strokeLinecap="round" />
                  <path d="M63 73 L69 70 L83 89" stroke={pal.straps} strokeWidth="3" fill="none" opacity="0.85" />
                  <rect x="61" y="73" width="27" height="25" rx="5.5" fill="#ddd6c6" stroke="#6c6658" strokeWidth="1.5" />
                  <path d="M62 74 H87 V83 Q75 88.5 62 83Z" fill="#b9b09a" />
                  <rect x="71" y="79.5" width="7" height="5.5" rx="1.3" fill="#8b7b58" />
                  <rect x="72.5" y="88.5" width="8.5" height="3.2" rx="1" fill="#1f9d61" />
                  <rect x="75.2" y="85.8" width="3.1" height="8.6" rx="1" fill="#1f9d61" />
                  <circle cx="63.5" cy="82" r="4.2" fill={pal.skin} stroke={pal.skinDark} strokeWidth="0.8" />
                </>
              )}
            </g>

            {/* horse for pre-modern cavalry */}
            {isCavalry && (
              <g>
                <path
                  d="M57 100 C58 85 64 69 72 58 L85 66 C83 80 83 91 87 100Z"
                  fill={horseLook.coat}
                  stroke="#1e1713"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path d="M72 57 C66 65 62 79 59 94 L66 92 C68 79 72 68 78 61Z" fill={horseLook.mane} />
                <path d="M70 45 L74 35 L78 45Z" fill={horseLook.coat} stroke="#1e1713" strokeWidth="1" strokeLinejoin="round" />
                <path d="M82 43 L87 34 L89 44Z" fill={horseLook.coat} stroke="#1e1713" strokeWidth="1" strokeLinejoin="round" />
                <path d="M70 45 L74 39 L76.5 45Z" fill="#c98d80" opacity="0.55" />
                <path
                  d="M68 50 C71 41 81 38 90 44 C96 48 96 56 92 61 C88 64 82 62 78 58 C74 55 69 56 68 50Z"
                  fill={horseLook.coat}
                  stroke="#1e1713"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path d="M70 49 C74 43 82 41 89 45 C85 46 78 47 73 53Z" fill="#fff" opacity="0.08" />
                <circle cx="88" cy="49" r="1.9" fill="#f6efe2" />
                <circle cx="88.4" cy="49.2" r="1.05" fill="#1b1410" />
                <circle cx="93" cy="57.5" r="1.1" fill="#1f1612" />
                <path d="M76 45 L88 61 M84 42 L80 61 M89 50 L94 55" stroke={pal.trim} strokeWidth="1.6" fill="none" />
                <circle cx="85" cy="63" r="2" fill="#d8b35a" />
              </g>
            )}
          </>
        )}
      </g>

      {/* type-coloured rim */}
      <circle cx="50" cy="50" r="47.5" fill="none" stroke={pal.typeColor} strokeWidth="3.2" />
      {isHealer && (
        <g>
          <circle cx="20" cy="82" r="9" fill="#1f935f" stroke="#f6f2e7" strokeWidth="1.8" />
          <path d="M20 77.4 V86.6 M15.4 82 H24.6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
});
