// src/components/NavbarChristmasDecor.jsx
import React from 'react';

/**
 * Realistic multi-layered snowbank along the bottom edge of the navbar,
 * complete with an animated Christmas Elf shoveling/clearing the snow.
 */
export const NavbarSnowBottom = () => {
  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[26px] overflow-visible z-10 select-none"
      aria-hidden="true"
    >
      {/* Subtle icy-white ambient glow along the navbar base */}
      <div
        className="absolute inset-x-0 bottom-0 h-[18px] overflow-hidden"
        style={{
          background:
            'linear-gradient(to top, rgba(255, 255, 255, 0.22) 0%, rgba(186, 230, 253, 0.08) 55%, transparent 100%)',
        }}
      />

      {/* Realistic 3-layer organic snowbank SVG */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[18px]"
        viewBox="0 0 1200 36"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Deep cool shadow layer */}
          <linearGradient id="snowDeepGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.85" />
          </linearGradient>

          {/* Mid icy-blue snowdrift layer */}
          <linearGradient id="snowMidGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.96" />
          </linearGradient>

          {/* Top fresh powdery white snow layer */}
          <linearGradient id="snowTopGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="60%" stopColor="#f8fafc" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.96" />
          </linearGradient>

          <filter id="snowSoftShadow" x="-2%" y="-15%" width="104%" height="130%">
            <feDropShadow dx="0" dy="-1" stdDeviation="1.2" floodColor="#ffffff" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Layer 1: Distant deeper snow mounds */}
        <path
          d="M0,36 L0,20 C40,8 85,22 135,15 C185,8 230,23 285,17 C335,12 375,24 415,24 C455,24 480,11 535,16 C590,21 635,9 695,16 C755,23 805,10 865,17 C925,24 975,11 1035,16 C1095,21 1145,10 1200,17 L1200,36 Z"
          fill="url(#snowDeepGrad)"
        />

        {/* Layer 2: Mid powdery drifts */}
        <path
          d="M0,36 L0,24 C35,13 78,24 125,18 C172,12 215,26 268,20 C315,15 352,27 398,27 C445,27 472,14 522,20 C575,26 622,13 678,20 C735,27 788,14 845,21 C902,28 955,14 1012,20 C1070,26 1130,14 1200,22 L1200,36 Z"
          fill="url(#snowMidGrad)"
        />

        {/* Layer 3: Front bright crisp snowbank with subtle cleared dip around x=410..445 */}
        <path
          d="M0,36 L0,27 C28,17 62,27 102,22 C142,17 178,29 225,23 C272,17 312,28 355,24 C378,22 392,31 416,32 C442,32 454,19 485,22 C525,26 565,16 615,24 C665,32 715,18 768,25 C820,32 872,19 928,25 C982,31 1038,18 1095,24 C1140,29 1172,20 1200,25 L1200,36 Z"
          fill="url(#snowTopGrad)"
          filter="url(#snowSoftShadow)"
        />
      </svg>

      {/* Scattered snow frost sparkles */}
      <div className="absolute inset-x-0 bottom-0 h-[18px] overflow-hidden">
        <span className="snow-sparkle" style={{ left: '5%', bottom: '5px', animationDelay: '0s' }} />
        <span className="snow-sparkle" style={{ left: '16%', bottom: '7px', animationDelay: '0.7s' }} />
        <span className="snow-sparkle" style={{ left: '26%', bottom: '4px', animationDelay: '1.3s' }} />
        <span className="snow-sparkle" style={{ left: '49%', bottom: '6px', animationDelay: '0.4s' }} />
        <span className="snow-sparkle" style={{ left: '63%', bottom: '5px', animationDelay: '1.8s' }} />
        <span className="snow-sparkle" style={{ left: '78%', bottom: '7px', animationDelay: '1.0s' }} />
        <span className="snow-sparkle" style={{ left: '91%', bottom: '5px', animationDelay: '0.5s' }} />
      </div>

      {/* Cute Christmas Elf shoveling / clearing the snowbank */}
      <div
        className="elf-cleaner-wrap absolute bottom-[2px] left-[58%] md:left-[34%]"
        aria-hidden="true"
      >
        <div className="relative w-[34px] h-[28px]">
          {/* Flying snow puffs tossed by the Elf's shovel */}
          <span className="elf-snow-puff elf-puff-1" />
          <span className="elf-snow-puff elf-puff-2" />
          <span className="elf-snow-puff elf-puff-3" />

          {/* Elf SVG */}
          <svg
            width="34"
            height="28"
            viewBox="0 0 48 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.7))' }}
          >
            {/* Elf boots */}
            <path d="M13 35 H18 C19 35 19.5 36.5 18 37 H12.5 C11.5 37 11.5 35 13 35 Z" fill="#78350f" />
            <path d="M21 35 H26 C27 35 27.5 36.5 26 37 H20.5 C19.5 37 19.5 35 21 35 Z" fill="#78350f" />

            {/* Striped legs */}
            <rect x="14.5" y="30" width="2.8" height="5" fill="#dc2626" />
            <rect x="21.5" y="30" width="2.8" height="5" fill="#ffffff" />

            {/* Green elf tunic with gold belt */}
            <path
              d="M12 20 C12 17.5 14.5 16 19 16 C23.5 16 26 17.5 26 20 L27 30 H11 L12 20 Z"
              fill="#15803d"
            />
            <rect x="11.5" y="25" width="15" height="2.2" fill="#1f2937" />
            <rect x="17.5" y="24.5" width="3.2" height="3.2" rx="0.5" fill="#facc15" />

            {/* Red & white jagged collar */}
            <path d="M13 17 L16 20 L19 17 L22 20 L25 17 Z" fill="#dc2626" />

            {/* Elf head */}
            <circle cx="19" cy="12.5" r="4.8" fill="#fed7aa" />
            {/* Pointy elf ear */}
            <path d="M14.5 12 L12 10.5 L14.2 14 Z" fill="#fed7aa" />
            {/* Rosy cheek & bright eye */}
            <circle cx="21" cy="13.2" r="0.9" fill="#fb7185" opacity="0.7" />
            <circle cx="21" cy="11.6" r="0.75" fill="#1f2937" />
            <path d="M19.8 14.4 Q21 15.4 22.3 14.3" stroke="#9a3412" strokeWidth="0.8" strokeLinecap="round" fill="none" />

            {/* Pointed green & red elf hat with gold bell */}
            <path d="M13.5 9.5 C14.5 3 21 1.5 25 4 L23.5 9.5 Z" fill="#16a34a" />
            <path d="M13 9 H24.5 C25 9 25 10.8 24 10.8 H13.5 C12.8 10.8 12.8 9 13 9 Z" fill="#dc2626" />
            <circle cx="25.5" cy="4.2" r="1.6" fill="#fde047" />

            {/* Animated arm + snow shovel */}
            <g className="elf-shovel-arm">
              {/* Green sleeve + red mitten */}
              <path d="M22 19 L30 23" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="30.5" cy="23.2" r="2" fill="#dc2626" />

              {/* Wooden shovel handle */}
              <line x1="25" y1="19" x2="36" y2="33" stroke="#b45309" strokeWidth="1.9" strokeLinecap="round" />

              {/* Snow shovel blade with scoop of snow */}
              <path
                d="M34 31 L42 30.5 C43.5 30.5 44 32.5 43.2 35 L35.2 36.2 C34 36.4 33.4 35 34 31 Z"
                fill="#dc2626"
                stroke="#fde68a"
                strokeWidth="0.7"
              />
              {/* Fresh snow on the shovel blade */}
              <path
                d="M34.8 31.2 Q38.5 27.5 42.2 30.8 Z"
                fill="#ffffff"
              />
            </g>
          </svg>
        </div>
      </div>

      <style>{`
        .snow-sparkle {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 9999px;
          background: radial-gradient(circle, #ffffff 0%, #fef08a 65%, transparent 100%);
          box-shadow: 0 0 5px rgba(255, 255, 255, 0.95), 0 0 8px rgba(212, 175, 55, 0.4);
          animation: snowTwinkle 2.6s ease-in-out infinite;
        }
        @keyframes snowTwinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.75); }
          50% { opacity: 1; transform: scale(1.3); }
        }

        .elf-cleaner-wrap {
          animation: elfPatrol 6s ease-in-out infinite alternate;
        }
        .elf-shovel-arm {
          transform-origin: 22px 19px;
          animation: elfShovel 1.15s ease-in-out infinite;
        }
        .elf-snow-puff {
          position: absolute;
          right: -2px;
          bottom: 8px;
          width: 4px;
          height: 4px;
          border-radius: 9999px;
          background: #ffffff;
          box-shadow: 0 0 4px rgba(255, 255, 255, 0.9);
          opacity: 0;
        }
        .elf-puff-1 {
          animation: snowPuff1 1.15s ease-out infinite;
        }
        .elf-puff-2 {
          width: 3px;
          height: 3px;
          animation: snowPuff2 1.15s ease-out 0.12s infinite;
        }
        .elf-puff-3 {
          width: 2.5px;
          height: 2.5px;
          background: #e0f2fe;
          animation: snowPuff3 1.15s ease-out 0.2s infinite;
        }

        @keyframes elfPatrol {
          0% { transform: translateX(-14px); }
          100% { transform: translateX(14px); }
        }
        @keyframes elfShovel {
          0% { transform: rotate(0deg) translateX(0px); }
          40% { transform: rotate(10deg) translateX(2px); }
          65% { transform: rotate(-14deg) translate(-1px, -2px); }
          100% { transform: rotate(0deg) translateX(0px); }
        }
        @keyframes snowPuff1 {
          0%, 45% { opacity: 0; transform: translate(0px, 0px) scale(0.4); }
          65% { opacity: 0.95; transform: translate(6px, -10px) scale(1.1); }
          100% { opacity: 0; transform: translate(14px, -16px) scale(0.3); }
        }
        @keyframes snowPuff2 {
          0%, 45% { opacity: 0; transform: translate(0px, 0px) scale(0.4); }
          70% { opacity: 0.9; transform: translate(10px, -7px) scale(1); }
          100% { opacity: 0; transform: translate(18px, -11px) scale(0.2); }
        }
        @keyframes snowPuff3 {
          0%, 45% { opacity: 0; transform: translate(0px, 0px) scale(0.4); }
          72% { opacity: 0.85; transform: translate(3px, -13px) scale(1); }
          100% { opacity: 0; transform: translate(8px, -19px) scale(0.2); }
        }

        @media (prefers-reduced-motion: reduce) {
          .snow-sparkle { animation: none; opacity: 0.7; }
          .elf-cleaner-wrap, .elf-shovel-arm, .elf-snow-puff { animation: none; }
        }
      `}</style>
    </div>
  );
};

/**
 * 3D-shaded Santa riding his classic crimson & gold sleigh
 * along a tilted 3D golden stardust ring around the HT logo.
 */
export const SantaSleighLogoOrbit = ({ children }) => {
  return (
    <div className="relative flex items-center justify-center h-14 w-14 flex-shrink-0">
      {/* Back half of the tilted 3D golden orbital ring (behind HT logo) */}
      <svg
        className="pointer-events-none absolute -inset-3 w-[80px] h-[80px] z-0"
        viewBox="0 0 80 80"
        aria-hidden="true"
        style={{ transform: 'rotate(-8deg)' }}
      >
        <path
          d="M 5,40 A 35,20 0 0,1 75,40"
          fill="none"
          stroke="rgba(212, 175, 55, 0.35)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
      </svg>

      {/* HT Logo centered at z-10 */}
      <div className="relative z-10 flex items-center justify-center h-full w-full">
        {children}
      </div>

      {/* Front half of the tilted 3D golden orbital ring (in front of HT logo) */}
      <svg
        className="pointer-events-none absolute -inset-3 w-[80px] h-[80px] z-[15]"
        viewBox="0 0 80 80"
        aria-hidden="true"
        style={{ transform: 'rotate(-8deg)' }}
      >
        <defs>
          <linearGradient id="frontRingGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#fef08a" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M 75,40 A 35,20 0 0,1 5,40"
          fill="none"
          stroke="url(#frontRingGrad)"
          strokeWidth="1.4"
        />
      </svg>

      {/* 3D-styled Santa + Classic Sleigh orbiting around the HT logo */}
      <div
        className="santa-sleigh-orbit pointer-events-none absolute left-1/2 top-1/2"
        aria-hidden="true"
      >
        <div className="santa-sleigh-glide relative">
          <svg
            width="38"
            height="27"
            viewBox="0 0 64 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.85))' }}
          >
            <defs>
              {/* 3D Sleigh side panel gradient */}
              <linearGradient id="sleigh3DRed" x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#f87171" />
                <stop offset="28%" stopColor="#dc2626" />
                <stop offset="72%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>

              {/* Dark interior cavity for 3D depth */}
              <linearGradient id="sleighInterior" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#450a0a" />
                <stop offset="100%" stopColor="#1c0404" />
              </linearGradient>

              {/* Beveled 3D gold trim gradient */}
              <linearGradient id="sleigh3DGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="35%" stopColor="#facc15" />
                <stop offset="70%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#92400e" />
              </linearGradient>

              {/* Far runner darker bronze-gold for 3D depth */}
              <linearGradient id="sleighBackGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>

              {/* 3D Santa coat shading */}
              <radialGradient id="santa3DCoat" cx="0.35" cy="0.3" r="0.75">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="65%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </radialGradient>

              {/* 3D Santa face shading */}
              <radialGradient id="santa3DFace" cx="0.35" cy="0.3" r="0.75">
                <stop offset="0%" stopColor="#ffedd5" />
                <stop offset="65%" stopColor="#fdba74" />
                <stop offset="100%" stopColor="#ea580c" />
              </radialGradient>

              {/* Warm lantern aura */}
              <radialGradient id="sleigh3DLantern" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="35%" stopColor="#fef08a" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Magic golden stardust trail */}
            <circle cx="4" cy="29" r="1.4" fill="#fef08a" opacity="0.9" />
            <circle cx="8" cy="33" r="1" fill="#ffffff" opacity="0.8" />
            <circle cx="2" cy="34" r="0.8" fill="#facc15" opacity="0.7" />

            {/* Far/back golden runner (offset slightly up-right for 3D perspective) */}
            <path
              d="M15 35.5 L14 31 M37 35.5 L38 31"
              stroke="url(#sleighBackGold)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M11 35 C13 36.8 16 36.5 19 36.5 H45 C50 36.5 53.5 33.8 54 30.5 C54.3 29 52.5 28.8 51.8 30"
              stroke="url(#sleighBackGold)"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Sleigh 3D dark interior lip (visible behind Santa & gifts) */}
            <path
              d="M11 20 C14 17 20 22 28 22 H40 C44 22 47 19 49 17.5 L47 26 H14 Z"
              fill="url(#sleighInterior)"
            />

            {/* 3D Toy sack & wrapped gifts tucked inside the sleigh */}
            <path d="M12 22 C11 14 17 11 22 14.5 C24 16 23 22 20 23 Z" fill="#92400e" stroke="#d97706" strokeWidth="0.8" />
            {/* 3D Green gift box (top + front face) */}
            <polygon points="16,13 21.5,11.5 24,13.5 18.5,15" fill="#4ade80" />
            <rect x="16" y="13" width="6" height="6" rx="0.6" fill="#16a34a" stroke="#fde68a" strokeWidth="0.7" />
            <path d="M19 13 V19 M16 16 H22" stroke="#fde047" strokeWidth="0.9" />
            {/* 3D Blue gift box */}
            <rect x="12.5" y="16" width="5" height="5" rx="0.6" fill="#2563eb" stroke="#fde68a" strokeWidth="0.6" />

            {/* 3D-shaded Santa sitting in the sleigh */}
            <path d="M25 23 C25 16 35.5 16 35.5 23 Z" fill="url(#santa3DCoat)" />
            {/* Santa white fur collar */}
            <ellipse cx="30.2" cy="17.8" rx="4.2" ry="1.3" fill="#f8fafc" />
            {/* Santa head */}
            <circle cx="30.5" cy="13.2" r="4" fill="url(#santa3DFace)" />
            {/* 3D Fluffy white beard */}
            <path d="M27 14 C27.2 18.8 33.8 18.8 34 14 C32.3 15.6 28.7 15.6 27 14 Z" fill="#ffffff" />
            {/* Rosy cheek & eye */}
            <circle cx="32.2" cy="12.6" r="0.65" fill="#1f2937" />
            <circle cx="32.8" cy="13.8" r="0.8" fill="#fb7185" opacity="0.55" />
            {/* 3D Santa Hat */}
            <path d="M26 10.6 C27 4.8 33 3.6 35 7.5 L33.8 10.6 Z" fill="url(#santa3DCoat)" />
            <rect x="25.6" y="9.8" width="9" height="2.2" rx="1.1" fill="#ffffff" />
            <circle cx="24.8" cy="7.2" r="1.7" fill="#ffffff" />

            {/* Main 3D Crimson Sleigh Side Body */}
            <path
              d="M9.5 21 C9.5 17.5 12 17 15 18 C18.5 19 21 23 28 23 H39 C43 23 46 19.5 49 17.2 C51.5 15.5 54 17.5 52 21 C49.5 25 47.5 31 43 32.5 H16.5 C12 32.5 9.5 27.5 9.5 21 Z"
              fill="url(#sleigh3DRed)"
              stroke="#fca5a5"
              strokeWidth="0.7"
            />

            {/* 3D Beveled Gold Top Rim & Side Filigree */}
            <path
              d="M11 18.2 C15 18.2 18.5 23.2 28 23.2 H39.2 C43.5 23.2 46.8 19.2 50 17.5"
              stroke="url(#sleigh3DGold)"
              strokeWidth="1.9"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M17 28.5 C23 26.5 32 29.5 40 27.5"
              stroke="url(#sleigh3DGold)"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />

            {/* Near/front 3D Golden Runner & Struts */}
            <line x1="19" y1="32.5" x2="17.5" y2="38.5" stroke="url(#sleigh3DGold)" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="39.5" y1="32.5" x2="41" y2="38.5" stroke="url(#sleigh3DGold)" strokeWidth="2.1" strokeLinecap="round" />
            <path
              d="M8.5 37 C11 39.5 14 39 17 39 H47 C52.5 39 56.5 35.8 57 32 C57.4 30 54.8 29.6 54 31.4"
              stroke="url(#sleigh3DGold)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Glowing Golden Bow Lantern */}
            <circle cx="52" cy="17.2" r="5.5" fill="url(#sleigh3DLantern)" />
            <circle cx="52" cy="17.2" r="1.7" fill="#fef9c3" />
          </svg>
        </div>
      </div>

      <style>{`
        .santa-sleigh-orbit {
          animation: santaSleighOrbit 6s linear infinite;
          will-change: transform, z-index, opacity;
        }
        .santa-sleigh-glide {
          animation: santaSleighGlide 0.75s ease-in-out infinite alternate;
        }
        @keyframes santaSleighGlide {
          0% { transform: translateY(0px) rotate(-3deg); }
          100% { transform: translateY(-2px) rotate(2deg); }
        }
        /* Tilted 3D elliptical orbit — clears the HT logo so sleigh is always visible */
        @keyframes santaSleighOrbit {
          0% {
            transform: translate(-50%, -50%) translate(0px, 21px) scale(1.06) scaleX(1);
            z-index: 20;
            opacity: 1;
          }
          18% {
            transform: translate(-50%, -50%) translate(21px, 12px) scale(0.98) scaleX(1);
            z-index: 20;
            opacity: 1;
          }
          24.8% {
            transform: translate(-50%, -50%) translate(25px, -2px) scale(0.9) scaleX(1);
            z-index: 16;
            opacity: 0.98;
          }
          25.2% {
            transform: translate(-50%, -50%) translate(25px, -4px) scale(0.88) scaleX(-1);
            z-index: 5;
            opacity: 0.95;
          }
          36% {
            transform: translate(-50%, -50%) translate(19px, -18px) scale(0.8) scaleX(-1);
            z-index: 5;
            opacity: 0.92;
          }
          50% {
            transform: translate(-50%, -50%) translate(0px, -22px) scale(0.76) scaleX(-1);
            z-index: 5;
            opacity: 0.9;
          }
          64% {
            transform: translate(-50%, -50%) translate(-19px, -17px) scale(0.8) scaleX(-1);
            z-index: 5;
            opacity: 0.92;
          }
          74.8% {
            transform: translate(-50%, -50%) translate(-25px, -1px) scale(0.88) scaleX(-1);
            z-index: 5;
            opacity: 0.95;
          }
          75.2% {
            transform: translate(-50%, -50%) translate(-25px, 1px) scale(0.9) scaleX(1);
            z-index: 16;
            opacity: 0.98;
          }
          82% {
            transform: translate(-50%, -50%) translate(-21px, 13px) scale(0.98) scaleX(1);
            z-index: 20;
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) translate(0px, 21px) scale(1.06) scaleX(1);
            z-index: 20;
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .santa-sleigh-orbit {
            animation: none;
            transform: translate(-50%, -50%) translate(0px, 16px) scale(1);
            z-index: 20;
          }
          .santa-sleigh-glide {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};
