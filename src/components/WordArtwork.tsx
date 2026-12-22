import React from 'react';

interface WordArtworkProps {
  artworkKey: string;
  className?: string;
}

export const WordArtwork: React.FC<WordArtworkProps> = ({ artworkKey, className = 'w-20 h-20' }) => {
  switch (artworkKey) {
    case 'cat':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="52" r="34" fill="#FFF7ED" />
          {/* Ears */}
          <path d="M24 44 L20 18 L42 32 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <path d="M72 44 L76 18 L54 32 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 39 L24 25 L36 33 Z" fill="#FDBA74" />
          <path d="M70 39 L72 25 L60 33 Z" fill="#FDBA74" />
          {/* Face */}
          <ellipse cx="48" cy="54" rx="28" ry="24" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
          {/* Stripes */}
          <path d="M48 31 V39 M41 33 L43 39 M55 33 L53 39" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="37" cy="51" r="4.5" fill="#1E293B" />
          <circle cx="59" cy="51" r="4.5" fill="#1E293B" />
          <circle cx="38.5" cy="49.5" r="1.5" fill="#FFFFFF" />
          <circle cx="60.5" cy="49.5" r="1.5" fill="#FFFFFF" />
          {/* Cheeks */}
          <ellipse cx="30" cy="59" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.7" />
          <ellipse cx="66" cy="59" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.7" />
          {/* Nose & Mouth */}
          <polygon points="48,57 44,53 52,53" fill="#EC4899" />
          <path d="M48 57 Q44 63 40 60 M48 57 Q52 63 56 60" fill="none" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M16 53 L28 55 M16 60 L28 59 M80 53 L68 55 M80 60 L68 59" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'dog':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="52" r="34" fill="#FEF3C7" />
          {/* Floppy ears */}
          <ellipse cx="22" cy="49" rx="10" ry="19" transform="rotate(14 22 49)" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          <ellipse cx="74" cy="49" rx="10" ry="19" transform="rotate(-14 74 49)" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          {/* Head */}
          <ellipse cx="48" cy="50" rx="25" ry="24" fill="#D97706" stroke="#451A03" strokeWidth="3" />
          {/* Muzzle */}
          <ellipse cx="48" cy="59" rx="14" ry="11" fill="#FEF3C7" />
          {/* Eyes */}
          <circle cx="38" cy="45" r="4.5" fill="#1E293B" />
          <circle cx="58" cy="45" r="4.5" fill="#1E293B" />
          <circle cx="39.5" cy="43.5" r="1.5" fill="#FFFFFF" />
          <circle cx="59.5" cy="43.5" r="1.5" fill="#FFFFFF" />
          {/* Nose & happy tongue */}
          <ellipse cx="48" cy="55" rx="6" ry="4.5" fill="#1E293B" />
          <path d="M48 60 V64 M42 64 Q48 69 54 64" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M45 65 Q48 74 51 65" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
        </svg>
      );

    case 'bird':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="50" r="34" fill="#E0F2FE" />
          {/* Tail */}
          <path d="M24 56 L10 48 L15 62 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx="48" cy="54" rx="25" ry="21" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="3" />
          {/* Belly */}
          <ellipse cx="52" cy="60" rx="15" ry="12" fill="#BAE6FD" />
          {/* Wing */}
          <path d="M35 50 Q48 42 54 58 Q42 65 35 50 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          {/* Crest */}
          <path d="M48 33 Q52 22 57 31 Q62 24 62 34" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          {/* Eye */}
          <circle cx="60" cy="46" r="4" fill="#0F172A" />
          <circle cx="61.5" cy="44.5" r="1.4" fill="#FFFFFF" />
          {/* Beak */}
          <polygon points="71,48 84,52 71,57" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'fish':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFEFF" />
          {/* Bubbles */}
          <circle cx="78" cy="30" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <circle cx="84" cy="20" r="2.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          {/* Tail */}
          <path d="M26 50 L11 35 L15 50 L11 65 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx="52" cy="50" rx="26" ry="19" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
          {/* Stripes */}
          <path d="M44 32 Q49 50 44 68 M55 32 Q60 50 55 68" fill="none" stroke="#FFFFFF" strokeWidth="5" opacity="0.85" />
          {/* Eye */}
          <circle cx="66" cy="46" r="4.2" fill="#0F172A" />
          <circle cx="67.5" cy="44.5" r="1.4" fill="#FFFFFF" />
          {/* Smile */}
          <path d="M68 55 Q72 57 75 54" fill="none" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'frog':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="52" r="34" fill="#ECFDF5" />
          {/* Eye bumps */}
          <circle cx="33" cy="34" r="11" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
          <circle cx="63" cy="34" r="11" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
          {/* Face */}
          <ellipse cx="48" cy="55" rx="29" ry="22" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
          {/* Belly/chin */}
          <ellipse cx="48" cy="64" rx="20" ry="11" fill="#BBF7D0" />
          {/* Eyes */}
          <circle cx="33" cy="34" r="6" fill="#FFFFFF" />
          <circle cx="63" cy="34" r="6" fill="#FFFFFF" />
          <circle cx="34" cy="34" r="3.2" fill="#0F172A" />
          <circle cx="64" cy="34" r="3.2" fill="#0F172A" />
          {/* Cheeks & Wide Smile */}
          <ellipse cx="29" cy="54" rx="5" ry="3" fill="#FDA4AF" opacity="0.8" />
          <ellipse cx="67" cy="54" rx="5" ry="3" fill="#FDA4AF" opacity="0.8" />
          <path d="M32 56 Q48 68 64 56" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'duck':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="50" r="34" fill="#EFF6FF" />
          {/* Water wave */}
          <path d="M18 72 Q33 66 48 72 Q63 78 78 72" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          {/* Body */}
          <path d="M22 56 Q24 72 48 72 Q70 72 72 56 Q72 46 60 48 Q46 50 38 46 Q24 44 22 56 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
          {/* Head */}
          <circle cx="60" cy="38" r="15" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
          {/* Wing */}
          <path d="M35 55 Q48 52 52 63 Q38 66 35 55 Z" fill="#EAB308" stroke="#A16207" strokeWidth="2.4" />
          {/* Eye */}
          <circle cx="64" cy="35" r="3.5" fill="#0F172A" />
          <circle cx="65.2" cy="33.8" r="1.2" fill="#FFFFFF" />
          {/* Beak */}
          <path d="M73 37 Q86 38 85 43 Q84 47 73 45 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.4" />
        </svg>
      );

    case 'hello':
    case 'bye':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="36" fill={artworkKey === 'hello' ? '#DCFCE7' : '#E0E7FF'} />
          {/* Waving Hand */}
          <path
            d="M36 68 V38 A4.5 4.5 0 0 1 45 38 V50 V31 A4.5 4.5 0 0 1 54 31 V50 V34 A4.5 4.5 0 0 1 63 34 V52 V42 A4.5 4.5 0 0 1 71 42 V58 C71 70 61 77 49 77 C39 77 33 72 28 63 L24 55 A4.5 4.5 0 0 1 32 50 L36 58 Z"
            fill="#FDE68A"
            stroke="#B45309"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Motion arcs */}
          <path d="M21 36 Q18 28 24 22" fill="none" stroke={artworkKey === 'hello' ? '#16A34A' : '#4F46E5'} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M74 28 Q80 34 78 42" fill="none" stroke={artworkKey === 'hello' ? '#16A34A' : '#4F46E5'} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'red':
    case 'blue':
    case 'yellow':
    case 'green':
    case 'orange':
    case 'purple': {
      const palette: Record<string, { fill: string; stroke: string; shine: string }> = {
        red: { fill: '#EF4444', stroke: '#991B1B', shine: '#FCA5A5' },
        blue: { fill: '#3B82F6', stroke: '#1E40AF', shine: '#93C5FD' },
        yellow: { fill: '#FACC15', stroke: '#A16207', shine: '#FEF08A' },
        green: { fill: '#22C55E', stroke: '#166534', shine: '#86EFAC' },
        orange: { fill: '#F97316', stroke: '#9A3412', shine: '#FDBA74' },
        purple: { fill: '#A855F7', stroke: '#6B21A8', shine: '#D8B4FE' },
      };
      const c = palette[artworkKey];
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          {/* Playful paint splash / crayon drop */}
          <path
            d="M48 16 C64 34 76 46 76 59 C76 74 64 84 48 84 C32 84 20 74 20 59 C20 46 32 34 48 16 Z"
            fill={c.fill}
            stroke={c.stroke}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M36 56 Q36 44 45 36" fill="none" stroke={c.shine} strokeWidth="5" strokeLinecap="round" />
          <circle cx="35" cy="65" r="3" fill={c.shine} />
        </svg>
      );
    }

    case 'num1':
    case 'num2':
    case 'num3':
    case 'num4':
    case 'num5': {
      const numMap: Record<string, { n: string; bg: string; border: string; fg: string; dots: number }> = {
        num1: { n: '1', bg: '#FEE2E2', border: '#EF4444', fg: '#B91C1C', dots: 1 },
        num2: { n: '2', bg: '#DBEAFE', border: '#3B82F6', fg: '#1D4ED8', dots: 2 },
        num3: { n: '3', bg: '#FEF9C3', border: '#EAB308', fg: '#A16207', dots: 3 },
        num4: { n: '4', bg: '#DCFCE7', border: '#22C55E', fg: '#15803D', dots: 4 },
        num5: { n: '5', bg: '#F3E8FF', border: '#A855F7', fg: '#7E22CE', dots: 5 },
      };
      const item = numMap[artworkKey];
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect x="14" y="12" width="68" height="72" rx="18" fill={item.bg} stroke={item.border} strokeWidth="3.5" />
          <text
            x="48"
            y="55"
            textAnchor="middle"
            fontFamily="Nunito, sans-serif"
            fontWeight="900"
            fontSize="40"
            fill={item.fg}
          >
            {item.n}
          </text>
          <g>
            {Array.from({ length: item.dots }).map((_, idx) => {
              const spacing = 11;
              const startX = 48 - ((item.dots - 1) * spacing) / 2;
              return <circle key={idx} cx={startX + idx * spacing} cy="72" r="3.6" fill={item.border} />;
            })}
          </g>
        </svg>
      );
    }

    case 'apple':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="50" r="35" fill="#FEF2F2" />
          <path d="M48 28 Q50 18 56 16" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M51 24 Q64 16 68 25 Q60 32 51 24 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
          <path
            d="M48 33 C34 27 20 38 22 56 C24 73 36 82 48 79 C60 82 72 73 74 56 C76 38 62 27 48 33 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3"
          />
          <path d="M33 45 Q31 54 35 61" fill="none" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'banana':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEFCE8" />
          <path
            d="M24 62 C36 74 64 72 75 44 C78 36 75 26 70 22 L66 26 C67 36 58 55 34 57 L24 62 Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M68 20 L74 24" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 64 Q56 64 67 44" fill="none" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'milk':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#EFF6FF" />
          <path d="M31 24 H65 L61 76 H35 Z" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="3" strokeLinejoin="round" />
          <path d="M33 38 H63 L60 74 H36 Z" fill="#F1F5F9" />
          <path d="M33 38 Q48 43 63 38" fill="none" stroke="#93C5FD" strokeWidth="3" />
          {/* Straw */}
          <path d="M54 38 L61 15 L71 17" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'water':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#E0F2FE" />
          <path
            d="M48 18 C64 38 72 49 72 60 C72 73 61 82 48 82 C35 82 24 73 24 60 C24 49 32 38 48 18 Z"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="3"
          />
          <path d="M36 58 Q36 48 44 38" fill="none" stroke="#E0F2FE" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'bread':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEF3C7" />
          <path
            d="M22 48 C18 32 32 22 48 22 C64 22 78 32 74 48 L70 74 H26 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M29 48 C27 37 36 30 48 30 C60 30 69 37 67 48 L64 68 H32 Z"
            fill="#FEF3C7"
          />
          <circle cx="42" cy="46" r="2.2" fill="#D97706" opacity="0.5" />
          <circle cx="55" cy="54" r="2.5" fill="#D97706" opacity="0.5" />
          <circle cx="45" cy="60" r="2" fill="#D97706" opacity="0.5" />
        </svg>
      );

    case 'cake':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="50" r="35" fill="#FDF2F8" />
          {/* Candle */}
          <rect x="45" y="18" width="6" height="16" rx="2" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <path d="M48 10 Q52 15 48 19 Q44 15 48 10 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="1.8" />
          {/* Cake base */}
          <rect x="24" y="36" width="48" height="36" rx="8" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
          {/* Frosting */}
          <path d="M24 44 Q30 52 36 44 Q42 52 48 44 Q54 52 60 44 Q66 52 72 44 V38 Q72 34 66 34 H30 Q24 34 24 38 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" />
          {/* Middle cream */}
          <rect x="26" y="56" width="44" height="5" fill="#FFFFFF" />
        </svg>
      );

    case 'pizza':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FFF7ED" />
          {/* Crust */}
          <path d="M22 30 Q48 16 74 30 L70 38 Q48 26 26 38 Z" fill="#D97706" stroke="#78350F" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Cheese slice */}
          <path d="M26 37 Q48 27 70 37 L48 80 Z" fill="#FACC15" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
          {/* Pepperoni & basil */}
          <circle cx="43" cy="45" r="5" fill="#EF4444" />
          <circle cx="55" cy="50" r="4.5" fill="#EF4444" />
          <circle cx="47" cy="62" r="4.5" fill="#EF4444" />
          <ellipse cx="52" cy="40" rx="3" ry="1.8" fill="#22C55E" />
        </svg>
      );

    case 'ice_cream':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FDF2F8" />
          {/* Cone */}
          <polygon points="34,48 62,48 48,84" fill="#F59E0B" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
          <path d="M40 58 L54 58 M43 68 L52 68" stroke="#B45309" strokeWidth="2" />
          {/* Scoops */}
          <circle cx="38" cy="42" r="13" fill="#F472B6" stroke="#9D174D" strokeWidth="2.8" />
          <circle cx="58" cy="42" r="13" fill="#67E8F9" stroke="#0E7490" strokeWidth="2.8" />
          <circle cx="48" cy="29" r="13" fill="#FEF08A" stroke="#A16207" strokeWidth="2.8" />
          {/* Cherry */}
          <circle cx="48" cy="15" r="4.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
        </svg>
      );

    case 'mom':
    case 'dad':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill={artworkKey === 'mom' ? '#FCE7F3' : '#DBEAFE'} />
          {/* Shoulders */}
          <path
            d="M24 80 C24 64 34 58 48 58 C62 58 72 64 72 80"
            fill={artworkKey === 'mom' ? '#EC4899' : '#2563EB'}
            stroke={artworkKey === 'mom' ? '#9D174D' : '#1E3A8A'}
            strokeWidth="3"
          />
          {/* Hair back for mom */}
          {artworkKey === 'mom' && (
            <ellipse cx="48" cy="42" rx="22" ry="20" fill="#78350F" />
          )}
          {/* Head */}
          <circle cx="48" cy="40" r="16" fill="#FDE68A" stroke="#92400E" strokeWidth="2.8" />
          {/* Hair top */}
          <path
            d={artworkKey === 'mom' ? 'M32 36 Q48 20 64 36 Q56 29 48 31 Q40 29 32 36 Z' : 'M33 34 Q48 18 63 34 Q55 26 48 28 Q40 26 33 34 Z'}
            fill="#451A03"
          />
          {/* Eyes & Smile */}
          <circle cx="42" cy="40" r="2.5" fill="#0F172A" />
          <circle cx="54" cy="40" r="2.5" fill="#0F172A" />
          <path d="M43 47 Q48 52 53 47" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'house':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFDF5" />
          {/* Roof */}
          <polygon points="18,48 48,20 78,48" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
          {/* Walls */}
          <rect x="26" y="47" width="44" height="31" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="3" />
          {/* Door */}
          <rect x="42" y="57" width="12" height="21" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          {/* Window */}
          <rect x="30" y="54" width="9" height="9" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <rect x="57" y="54" width="9" height="9" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        </svg>
      );

    case 'book':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#EEF2FF" />
          <path d="M20 30 Q34 24 48 32 V72 Q34 64 20 70 Z" fill="#FFFFFF" stroke="#4338CA" strokeWidth="3" strokeLinejoin="round" />
          <path d="M76 30 Q62 24 48 32 V72 Q62 64 76 70 Z" fill="#E0E7FF" stroke="#4338CA" strokeWidth="3" strokeLinejoin="round" />
          <path d="M27 42 H41 M27 51 H41 M55 42 H69 M55 51 H69" stroke="#818CF8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'sun':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="36" fill="#FEFCE8" />
          {/* Rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="48"
              y1="14"
              x2="48"
              y2="23"
              stroke="#F59E0B"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 48 48)`}
            />
          ))}
          <circle cx="48" cy="48" r="20" fill="#FACC15" stroke="#D97706" strokeWidth="3" />
          <circle cx="41" cy="45" r="2.6" fill="#78350F" />
          <circle cx="55" cy="45" r="2.6" fill="#78350F" />
          <path d="M42 53 Q48 58 54 53" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'moon':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#1E293B" />
          <path
            d="M58 24 C42 26 30 39 32 55 C34 70 48 79 64 74 C51 72 44 61 45 48 C46 36 52 28 58 24 Z"
            fill="#FDE047"
            stroke="#CA8A04"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="67" cy="34" r="3" fill="#FEF08A" />
          <circle cx="72" cy="49" r="2" fill="#FEF08A" />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEF9C3" />
          <polygon
            points="48,16 57,36 79,38 62,53 67,75 48,64 29,75 34,53 17,38 39,36"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="46" r="2.6" fill="#713F12" />
          <circle cx="54" cy="46" r="2.6" fill="#713F12" />
          <path d="M43 54 Q48 58 53 54" fill="none" stroke="#713F12" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'eyes':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#EFF6FF" />
          <ellipse cx="33" cy="50" rx="13" ry="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="63" cy="50" rx="13" ry="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <circle cx="35" cy="51" r="7" fill="#3B82F6" />
          <circle cx="65" cy="51" r="7" fill="#3B82F6" />
          <circle cx="35" cy="51" r="3.5" fill="#0F172A" />
          <circle cx="65" cy="51" r="3.5" fill="#0F172A" />
          <circle cx="37.5" cy="48.5" r="2" fill="#FFFFFF" />
          <circle cx="67.5" cy="48.5" r="2" fill="#FFFFFF" />
          <path d="M23 33 Q33 27 42 32 M54 32 Q63 27 73 33" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'nose':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FFF7ED" />
          <path d="M46 24 C42 42 35 50 35 59 C35 67 42 71 49 71 C58 71 63 66 63 59 C63 53 58 49 54 49" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="61" r="2.8" fill="#B45309" />
          <circle cx="54" cy="61" r="2.8" fill="#B45309" />
        </svg>
      );

    case 'hand':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEF3C7" />
          <path
            d="M34 68 V36 A4.5 4.5 0 0 1 43 36 V49 V29 A4.5 4.5 0 0 1 52 29 V49 V32 A4.5 4.5 0 0 1 61 32 V51 V40 A4.5 4.5 0 0 1 69 40 V57 C69 69 59 77 47 77 C37 77 31 71 26 62 L23 54 A4.5 4.5 0 0 1 31 49 L34 57 Z"
            fill="#FDBA74"
            stroke="#9A3412"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'foot':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FFF1F2" />
          <path
            d="M42 26 C35 28 32 39 34 52 C36 65 40 76 50 76 C59 76 62 67 59 58 C57 50 61 42 58 32 C56 25 48 24 42 26 Z"
            fill="#FDBA74"
            stroke="#9A3412"
            strokeWidth="3"
          />
          <circle cx="38" cy="22" r="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.4" />
          <circle cx="46.5" cy="19.5" r="3.6" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="53.5" cy="21" r="3.2" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="59.5" cy="24.5" r="2.8" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
        </svg>
      );

    case 'hat':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEF2F2" />
          <path d="M27 56 C27 34 36 25 48 25 C60 25 69 34 69 56 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <rect x="27" y="48" width="42" height="8" fill="#FACC15" stroke="#991B1B" strokeWidth="2.5" />
          <ellipse cx="48" cy="58" rx="34" ry="8" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
        </svg>
      );

    case 'shirt':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFDF5" />
          <path
            d="M34 24 L20 34 L27 46 L34 42 V72 H62 V42 L69 46 L76 34 L62 24 Q48 33 34 24 Z"
            fill="#22C55E"
            stroke="#166534"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="35" y="47" width="26" height="6" fill="#FACC15" />
          <rect x="35" y="58" width="26" height="6" fill="#FFFFFF" />
        </svg>
      );

    case 'shoes':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#EFF6FF" />
          <path
            d="M20 62 L24 38 H42 L50 50 C60 51 74 52 76 62 V68 H20 Z"
            fill="#3B82F6"
            stroke="#1E3A8A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="20" y="63" width="56" height="6" rx="2" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
          <path d="M43 46 L49 44 M46 51 L52 49" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'coat':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEFCE8" />
          <path
            d="M34 26 L18 46 L26 52 L33 44 L29 76 H67 L63 44 L70 52 L78 46 L62 26 Q48 33 34 26 Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="48" y1="30" x2="48" y2="76" stroke="#A16207" strokeWidth="2.8" />
          <circle cx="43" cy="44" r="2.5" fill="#A16207" />
          <circle cx="43" cy="56" r="2.5" fill="#A16207" />
          <circle cx="43" cy="67" r="2.5" fill="#A16207" />
        </svg>
      );

    case 'bag':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#EEF2FF" />
          <path d="M39 27 C39 18 57 18 57 27" fill="none" stroke="#3730A3" strokeWidth="4" strokeLinecap="round" />
          <rect x="25" y="27" width="46" height="48" rx="14" fill="#6366F1" stroke="#312E81" strokeWidth="3" />
          <rect x="33" y="47" width="30" height="20" rx="6" fill="#A5B4FC" stroke="#312E81" strokeWidth="2.5" />
          <line x1="35" y1="53" x2="61" y2="53" stroke="#312E81" strokeWidth="2.5" />
        </svg>
      );

    case 'pencil':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEFCE8" />
          <g transform="rotate(-38 48 48)">
            <rect x="24" y="40" width="44" height="16" rx="2" fill="#FACC15" stroke="#854D0E" strokeWidth="3" />
            <rect x="16" y="40" width="10" height="16" rx="3" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
            <polygon points="68,40 82,48 68,56" fill="#FDE68A" stroke="#854D0E" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="77,45 82,48 77,51" fill="#1E293B" />
          </g>
        </svg>
      );

    case 'ball':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFDF5" />
          <circle cx="48" cy="48" r="27" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <polygon points="48,37 58,44 54,56 42,56 38,44" fill="#1E293B" />
          <path d="M48 37 V21 M58 44 L73 39 M54 56 L64 70 M42 56 L32 70 M38 44 L23 39" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case 'car':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEF2F2" />
          <path d="M24 50 L32 32 H64 L72 50 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M35 36 H61 L66 48 H30 Z" fill="#BAE6FD" stroke="#991B1B" strokeWidth="2.2" />
          <rect x="16" y="48" width="64" height="17" rx="7" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <circle cx="31" cy="66" r="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="65" cy="66" r="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="31" cy="66" r="3.2" fill="#E2E8F0" />
          <circle cx="65" cy="66" r="3.2" fill="#E2E8F0" />
        </svg>
      );

    case 'bike':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#E0F2FE" />
          <circle cx="28" cy="60" r="13" fill="none" stroke="#0F172A" strokeWidth="4" />
          <circle cx="68" cy="60" r="13" fill="none" stroke="#0F172A" strokeWidth="4" />
          <path d="M28 60 L44 39 H60 L68 60 M44 39 L48 60 L28 60 M60 39 L63 31 H71" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="38" y1="36" x2="48" y2="36" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'toy':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEF3C7" />
          <circle cx="31" cy="29" r="8" fill="#B45309" stroke="#78350F" strokeWidth="2.8" />
          <circle cx="65" cy="29" r="8" fill="#B45309" stroke="#78350F" strokeWidth="2.8" />
          <circle cx="48" cy="41" r="17" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="48" cy="66" rx="18" ry="15" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="48" cy="45" rx="7" ry="5" fill="#FEF3C7" />
          <circle cx="42" cy="37" r="2.5" fill="#1E293B" />
          <circle cx="54" cy="37" r="2.5" fill="#1E293B" />
          <circle cx="48" cy="43" r="2.4" fill="#451A03" />
          <path d="M38 56 H58 L48 64 Z" fill="#EF4444" />
        </svg>
      );

    case 'tree':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFDF5" />
          <rect x="42" y="54" width="12" height="26" rx="3" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          <circle cx="34" cy="45" r="15" fill="#22C55E" stroke="#166534" strokeWidth="3" />
          <circle cx="62" cy="45" r="15" fill="#22C55E" stroke="#166534" strokeWidth="3" />
          <circle cx="48" cy="31" r="17" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
        </svg>
      );

    case 'flower':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FDF2F8" />
          <line x1="48" y1="48" x2="48" y2="80" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="58" cy="67" rx="9" ry="5" transform="rotate(-25 58 67)" fill="#4ADE80" stroke="#166534" strokeWidth="2.5" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx="48"
              cy="28"
              r="9"
              fill="#F472B6"
              stroke="#9D174D"
              strokeWidth="2.5"
              transform={`rotate(${deg} 48 42)`}
            />
          ))}
          <circle cx="48" cy="42" r="9" fill="#FACC15" stroke="#A16207" strokeWidth="2.8" />
        </svg>
      );

    case 'mountain':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#E0F2FE" />
          <polygon points="15,74 44,24 73,74" fill="#64748B" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="44,24 35,40 42,37 47,42 53,40" fill="#FFFFFF" />
          <polygon points="44,74 64,40 83,74" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );

    case 'cloud':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#E0F2FE" />
          <path
            d="M28 64 H68 C75 64 80 58 80 52 C80 46 75 41 69 40 C67 30 58 24 48 24 C38 24 30 31 28 40 C22 41 17 46 17 52 C17 59 22 64 28 64 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'rain':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#E0F2FE" />
          <path
            d="M28 52 H68 C74 52 78 48 78 42 C78 37 74 33 68 32 C66 24 58 19 48 19 C39 19 31 25 29 33 C23 34 19 38 19 43 C19 48 23 52 28 52 Z"
            fill="#94A3B8"
            stroke="#334155"
            strokeWidth="3"
          />
          <path d="M33 61 L29 73 M48 61 L44 75 M63 61 L59 73" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'snow':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#E0F2FE" />
          {[0, 60, 120].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 48 48)`}>
              <line x1="48" y1="20" x2="48" y2="76" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
              <path d="M41 28 L48 34 L55 28 M41 68 L48 62 L55 68" fill="none" stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" />
            </g>
          ))}
          <circle cx="48" cy="48" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
        </svg>
      );

    case 'rainbow':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#E0F2FE" />
          <path d="M18 66 A30 30 0 0 1 78 66" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <path d="M24 66 A24 24 0 0 1 72 66" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
          <path d="M30 66 A18 18 0 0 1 66 66" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
          <path d="M36 66 A12 12 0 0 1 60 66" fill="none" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'run':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FFF7ED" />
          <circle cx="56" cy="26" r="8" fill="#F97316" stroke="#9A3412" strokeWidth="2.8" />
          <path d="M51 35 L43 52 L57 59 L54 74 M43 52 L28 60 M50 38 L66 44 M46 40 L32 37" fill="none" stroke="#EA580C" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 46 H27 M15 54 H25" stroke="#FDBA74" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'jump':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFDF5" />
          <circle cx="48" cy="24" r="8" fill="#10B981" stroke="#065F46" strokeWidth="2.8" />
          <path d="M48 33 V52 M48 37 L30 27 M48 37 L66 27 M48 52 L34 65 M48 52 L62 65" fill="none" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 77 Q48 72 62 77" fill="none" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'swim':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFEFF" />
          <circle cx="62" cy="36" r="8" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.8" />
          <path d="M28 50 L50 42 L68 48 M46 43 L56 26" fill="none" stroke="#0284C7" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 62 Q30 55 42 62 Q54 69 66 62 Q74 58 80 62" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M22 72 Q34 66 46 72 Q58 78 74 72" fill="none" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'sing':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#F5F3FF" />
          <path d="M40 62 V28 L68 22 V56" fill="none" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="33" cy="63" rx="9" ry="7" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="2.8" />
          <ellipse cx="61" cy="57" rx="9" ry="7" fill="#EC4899" stroke="#9D174D" strokeWidth="2.8" />
        </svg>
      );

    case 'play':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEFCE8" />
          <rect x="22" y="48" width="24" height="24" rx="5" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <rect x="50" y="48" width="24" height="24" rx="5" fill="#3B82F6" stroke="#1E40AF" strokeWidth="3" />
          <rect x="36" y="22" width="24" height="24" rx="5" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
        </svg>
      );

    case 'sleep':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#1E293B" />
          <path d="M28 34 H44 L28 50 H44" fill="none" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M52 24 H64 L52 36 H64" fill="none" stroke="#93C5FD" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 56 H68 L50 74 H68" fill="none" stroke="#C4B5FD" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'read':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#ECFDF5" />
          <path d="M18 32 Q33 26 48 34 V72 Q33 64 18 70 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
          <path d="M78 32 Q63 26 48 34 V72 Q63 64 78 70 Z" fill="#D1FAE5" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="48" cy="21" r="6" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
        </svg>
      );

    case 'trophy':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="35" fill="#FEF9C3" />
          <path d="M30 24 H66 V42 C66 54 58 61 48 61 C38 61 30 54 30 42 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
          <path d="M30 30 H20 C20 42 25 46 31 46 M66 30 H76 C76 42 71 46 65 46" fill="none" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
          <rect x="44" y="61" width="8" height="12" fill="#EAB308" stroke="#A16207" strokeWidth="2.8" />
          <rect x="33" y="73" width="30" height="7" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
        </svg>
      );

    case 'happy':
    default:
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="34" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
          <circle cx="36" cy="42" r="4" fill="#1E293B" />
          <circle cx="60" cy="42" r="4" fill="#1E293B" />
          <ellipse cx="29" cy="51" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.65" />
          <ellipse cx="67" cy="51" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.65" />
          <path d="M33 55 Q48 70 63 55" fill="none" stroke="#1E293B" strokeWidth="3.8" strokeLinecap="round" />
        </svg>
      );
  }
};
