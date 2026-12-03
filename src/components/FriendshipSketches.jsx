import React from 'react';

/**
 * Hand-drawn pencil sketch + soft pastel watercolor SVG illustrations
 * for scenes where bespoke vector sketch art blends seamlessly with the
 * watercolor friendship diary aesthetic.
 */

function PaperDefs({ idPrefix }) {
  return (
    <defs>
      <filter id={`${idPrefix}-pencil`} x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
      </filter>
      <radialGradient id={`${idPrefix}-pinkWash`} cx="35%" cy="40%" r="55%">
        <stop offset="0%" stopColor="#F6DDE7" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#F6DDE7" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-lavWash`} cx="70%" cy="35%" r="55%">
        <stop offset="0%" stopColor="#E8DDF2" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#E8DDF2" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-greenWash`} cx="50%" cy="85%" r="55%">
        <stop offset="0%" stopColor="#DDE8D5" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#DDE8D5" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-sunsetSky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E8DDF2" />
        <stop offset="52%" stopColor="#F6DDE7" />
        <stop offset="100%" stopColor="#FFF5EF" />
      </linearGradient>
    </defs>
  );
}

/** Scene 2: Boy playfully teasing his female best friend with a cupcake out of reach */
export function BoyTeasingSketch() {
  return (
    <svg viewBox="0 0 480 360" width="100%" height="100%" role="img" aria-label="Boy teasing his female best friend">
      <PaperDefs idPrefix="tease" />
      <rect width="480" height="360" fill="#FFF5EF" />
      <circle cx="140" cy="140" r="150" fill="url(#tease-pinkWash)" />
      <circle cx="340" cy="120" r="145" fill="url(#tease-lavWash)" />
      <ellipse cx="240" cy="315" rx="190" ry="50" fill="url(#tease-greenWash)" />

      {/* Decorative sketchy sunflowers & cherry blossoms */}
      <g opacity="0.85" stroke="#5A331C" strokeWidth="1.2">
        <g transform="translate(62, 66)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse key={a} cx="0" cy="-16" rx="5" ry="10" fill="#FFE082" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="8" fill="#8D5B4C" />
        </g>
        <g transform="translate(418, 72)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-12" rx="6" ry="9" fill="#F6DDE7" stroke="#F45B91" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="4.5" fill="#F45B91" />
        </g>
      </g>

      {/* Main pencil sketch characters */}
      <g filter="url(#tease-pencil)" stroke="#4A2C3A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Boy (left) playfully holding cupcake up */}
        <g transform="translate(125, 92)">
          {/* Hair & Head */}
          <path d="M28 24 C25 6, 62 4, 66 26 C69 16, 56 8, 38 14 C30 16, 26 22, 28 24 Z" fill="#3B2A32" />
          <ellipse cx="47" cy="38" rx="19" ry="22" fill="#F5D3C4" />
          {/* Mischievous eyes & cheeky grin */}
          <path d="M38 35 Q41 32 44 35" />
          <path d="M51 35 Q54 32 57 35" />
          <path d="M40 46 Q48 53 56 44" />
          {/* Shirt & playful posture */}
          <path d="M26 62 L68 62 L74 148 L20 148 Z" fill="#DDE8D5" />
          <path d="M28 148 L26 205 M66 148 L68 205" strokeWidth="3" />
          {/* Raised arm holding cupcake high */}
          <path d="M68 68 Q94 45 104 20" strokeWidth="3" />
          <circle cx="105" cy="18" r="5" fill="#F5D3C4" />
          {/* Cupcake! */}
          <path d="M96 6 L114 6 L111 17 L99 17 Z" fill="#E8DDF2" />
          <path d="M94 6 C94 -5, 116 -5, 116 6 Z" fill="#F45B91" />
          <circle cx="105" cy="-4" r="3" fill="#8D183D" />
          {/* Other hand on pocket */}
          <path d="M24 68 Q10 98 22 122" strokeWidth="3" />
          {/* Comic tease lines */}
          <path d="M84 -10 L90 -18 M120 -6 L128 -12" stroke="#F45B91" strokeWidth="1.8" />
        </g>

        {/* Girl (right) hands on hips, playful annoyed-amused expression */}
        <g transform="translate(272, 108)">
          {/* Long hair + flower clip */}
          <path d="M18 32 C14 10, 62 8, 60 36 C64 56, 68 82, 58 96 L18 94 C10 74, 14 50, 18 32 Z" fill="#3B2A32" />
          <circle cx="56" cy="24" r="5.5" fill="#F45B91" stroke="#FFF" strokeWidth="1" />
          <ellipse cx="38" cy="38" rx="18" ry="21" fill="#F5D3C4" />
          {/* Raised eyebrow + annoyed pout trying not to smile */}
          <path d="M26 29 L33 32" />
          <path d="M43 31 L50 28" />
          <circle cx="30" cy="36" r="1.8" fill="#4A2C3A" />
          <circle cx="46" cy="36" r="1.8" fill="#4A2C3A" />
          <path d="M33 47 Q38 44 44 47" />
          {/* Cute pastel kurti */}
          <path d="M20 62 L56 62 L64 142 L12 142 Z" fill="#F6DDE7" />
          {/* Hands on hips */}
          <path d="M20 68 Q2 92 16 112" strokeWidth="2.8" />
          <path d="M56 68 Q74 92 60 112" strokeWidth="2.8" />
          <path d="M26 142 L26 190 M50 142 L50 190" strokeWidth="2.8" />
          {/* Funny comic puff */}
          <text x="64" y="18" fontSize="14" fill="#8D183D" stroke="none" fontFamily="Poppins, sans-serif" fontWeight="700">
            😤😂
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Scene 4: Both doubling over laughing at a funny spilled ice cream / snack incident */
export function FunnyIncidentSketch() {
  return (
    <svg viewBox="0 0 480 360" width="100%" height="100%" role="img" aria-label="Friends laughing at a funny incident">
      <PaperDefs idPrefix="laugh" />
      <rect width="480" height="360" fill="#FFF5EF" />
      <circle cx="150" cy="160" r="160" fill="url(#laugh-lavWash)" />
      <circle cx="330" cy="145" r="160" fill="url(#laugh-pinkWash)" />
      <ellipse cx="240" cy="312" rx="200" ry="52" fill="url(#laugh-greenWash)" />

      {/* Watercolor flower doodles */}
      <g opacity="0.85">
        <circle cx="62" cy="70" r="18" fill="#F6DDE7" />
        <circle cx="422" cy="75" r="20" fill="#E8DDF2" />
        <circle cx="404" cy="275" r="16" fill="#F6DDE7" />
      </g>

      <g filter="url(#laugh-pencil)" stroke="#4A2C3A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Cafe table in center with toppled ice cream cup */}
        <path d="M185 225 L295 225" strokeWidth="3" />
        <path d="M240 225 L240 296 M212 296 L268 296" strokeWidth="2.6" />
        {/* Fallen ice cream cone on table */}
        <path d="M226 218 L244 205 L248 220 Z" fill="#FFE0B2" />
        <circle cx="255" cy="216" r="8" fill="#F45B91" />
        <path d="M250 224 Q262 228 270 223" stroke="#F45B91" />

        {/* Boy (left) doubled over laughing */}
        <g transform="translate(86, 108)">
          <path d="M30 22 C32 4, 68 8, 66 28 C58 18, 40 16, 30 22 Z" fill="#3B2A32" />
          <ellipse cx="48" cy="38" rx="18" ry="20" fill="#F5D3C4" transform="rotate(14 48 38)" />
          {/* Squinted laughing eyes & wide laugh */}
          <path d="M39 34 Q43 29 47 34" />
          <path d="M51 35 Q55 30 59 35" />
          <path d="M41 44 Q49 54 57 43 Z" fill="#8D183D" />
          <path d="M22 62 L64 66 L54 138 L14 132 Z" fill="#E8DDF2" />
          {/* Pointing & holding stomach */}
          <path d="M62 72 Q90 66 105 84" strokeWidth="2.8" />
          <path d="M24 74 Q36 100 50 96" strokeWidth="2.8" />
          <path d="M24 134 L18 188 M48 136 L44 188" strokeWidth="2.8" />
        </g>

        {/* Girl (right) laughing uncontrollably */}
        <g transform="translate(300, 108)">
          <path d="M22 30 C18 8, 62 6, 62 34 C66 56, 66 80, 56 92 L20 90 C14 70, 16 48, 22 30 Z" fill="#3B2A32" />
          <ellipse cx="40" cy="38" rx="18" ry="20" fill="#F5D3C4" transform="rotate(-12 40 38)" />
          <path d="M29 35 Q33 30 37 35" />
          <path d="M43 34 Q47 29 51 34" />
          <path d="M32 44 Q40 54 48 43 Z" fill="#8D183D" />
          <path d="M22 64 L60 60 L66 136 L16 138 Z" fill="#F6DDE7" />
          <path d="M22 72 Q-4 72 -14 86" strokeWidth="2.8" />
          <path d="M58 70 Q70 96 46 102" strokeWidth="2.8" />
          <path d="M28 138 L28 188 M52 136 L54 188" strokeWidth="2.8" />
        </g>

        {/* Laugh sparkles */}
        <text x="208" y="88" fontSize="18" fill="#8D183D" stroke="none" fontFamily="Dancing Script, cursive" fontWeight="700">
          Hahaha!! 😂
        </text>
      </g>
    </svg>
  );
}

/** Scene 5: Both enjoying a peaceful pastel sunset side-by-side on a terrace wall */
export function PeacefulSunsetSketch() {
  return (
    <svg viewBox="0 0 480 360" width="100%" height="100%" role="img" aria-label="Friends enjoying a peaceful sunset">
      <PaperDefs idPrefix="sunset" />
      <rect width="480" height="360" fill="url(#sunset-sunsetSky)" />

      {/* Glowing pastel sun on horizon */}
      <circle cx="240" cy="182" r="56" fill="#FFE8C2" opacity="0.88" />
      <circle cx="240" cy="182" r="78" fill="#FFD4E2" opacity="0.4" />

      {/* Soft distant hills */}
      <path d="M0 232 Q120 190 245 218 Q365 245 480 202 L480 360 L0 360 Z" fill="#E8DDF2" opacity="0.85" />
      <path d="M0 248 Q160 218 300 246 Q410 264 480 235 L480 360 L0 360 Z" fill="#DDE8D5" opacity="0.72" />

      {/* Floating cherry petals in sunset breeze */}
      {[
        [72, 68],
        [134, 46],
        [340, 56],
        [412, 92],
        [390, 152],
      ].map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="6"
          ry="3.5"
          fill="#F45B91"
          opacity="0.55"
          transform={`rotate(${i * 35} ${x} ${y})`}
        />
      ))}

      <g filter="url(#sunset-pencil)" stroke="#4A2C3A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Terrace wall */}
        <rect x="44" y="246" width="392" height="114" rx="8" fill="#FFF5EF" />
        <line x1="44" y1="264" x2="436" y2="264" stroke="#E8DDF2" strokeWidth="2.5" />

        {/* Boy (left) sitting with relaxed space, back/side view looking at sunset */}
        <g transform="translate(148, 134)">
          <ellipse cx="32" cy="24" rx="16" ry="18" fill="#F5D3C4" />
          <path d="M16 22 C16 4, 48 4, 48 24 C42 18, 22 18, 16 22 Z" fill="#3B2A32" />
          <path d="M12 44 L52 44 L58 112 L8 112 Z" fill="#DDE8D5" />
          <path d="M14 112 L10 145 M48 112 L52 145" strokeWidth="3" />
          {/* Hand resting on wall */}
          <path d="M52 54 Q62 84 62 112" strokeWidth="2.8" />
        </g>

        {/* Girl (right) sitting comfortably beside him with space, flower in hair */}
        <g transform="translate(262, 138)">
          <ellipse cx="30" cy="24" rx="15" ry="17" fill="#F5D3C4" />
          <path d="M14 22 C14 4, 46 4, 46 28 C48 52, 46 74, 34 86 L16 82 C10 62, 10 40, 14 22 Z" fill="#3B2A32" />
          <circle cx="44" cy="22" r="4.5" fill="#F45B91" stroke="#FFF" strokeWidth="1" />
          <path d="M12 44 L48 44 L54 108 L6 108 Z" fill="#F6DDE7" />
          <path d="M16 108 L14 142 M44 108 L46 142" strokeWidth="2.8" />
          {/* Holding warm cup */}
          <path d="M8 54 Q-2 82 10 96" strokeWidth="2.6" />
        </g>
      </g>
    </svg>
  );
}

/** Scene 6 (Finale): Boy and girl best friends giving an enthusiastic high-five in a blooming garden */
export function HighFiveSketch() {
  return (
    <svg viewBox="0 0 480 340" width="100%" height="100%" role="img" aria-label="Boy and girl best friends giving a high-five">
      <PaperDefs idPrefix="hi5" />
      <rect width="480" height="340" fill="#FFF5EF" />
      <circle cx="150" cy="140" r="155" fill="url(#hi5-pinkWash)" />
      <circle cx="330" cy="140" r="155" fill="url(#hi5-lavWash)" />
      <ellipse cx="240" cy="300" rx="205" ry="52" fill="url(#hi5-greenWash)" />

      {/* Blooming sunflowers & peonies around them */}
      <g opacity="0.9">
        <g transform="translate(64, 250)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse key={a} cx="0" cy="-14" rx="4.5" ry="9" fill="#FFD166" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="7" fill="#7C4A2D" />
        </g>
        <g transform="translate(418, 246)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-12" rx="6" ry="9" fill="#F6DDE7" stroke="#F45B91" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="4.5" fill="#F45B91" />
        </g>
      </g>

      <g filter="url(#hi5-pencil)" stroke="#4A2C3A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* High-five sparkle burst at center top (240, 86) */}
        <path
          d="M240 52 L240 66 M215 64 L226 74 M265 64 L254 74 M208 88 L222 88 M272 88 L258 88"
          stroke="#F45B91"
          strokeWidth="2.4"
        />

        {/* Boy (left) jumping/reaching up for high-five */}
        <g transform="translate(116, 98)">
          <path d="M28 22 C28 4, 64 4, 66 26 C56 14, 38 14, 28 22 Z" fill="#3B2A32" />
          <ellipse cx="47" cy="36" rx="18" ry="20" fill="#F5D3C4" />
          <path d="M38 34 Q42 30 45 34 M51 34 Q55 30 58 34" />
          <path d="M40 44 Q48 52 56 44" />
          <path d="M26 60 L66 60 L72 134 L20 134 Z" fill="#DDE8D5" />
          {/* Raised high-five arm meeting at center */}
          <path d="M66 64 Q96 26 118 -8" strokeWidth="3.2" />
          <circle cx="120" cy="-10" r="6" fill="#F5D3C4" />
          <path d="M24 68 Q6 90 16 112" strokeWidth="2.8" />
          <path d="M30 134 L26 190 M60 134 L66 188" strokeWidth="3" />
        </g>

        {/* Girl (right) reaching up for high-five */}
        <g transform="translate(274, 102)">
          <path d="M18 28 C16 6, 58 6, 58 32 C62 52, 62 76, 52 88 L18 86 C12 66, 12 46, 18 28 Z" fill="#3B2A32" />
          <circle cx="52" cy="22" r="5" fill="#F45B91" stroke="#FFF" strokeWidth="1" />
          <ellipse cx="36" cy="36" rx="17" ry="19" fill="#F5D3C4" />
          <path d="M27 34 Q30 30 34 34 M40 34 Q43 30 47 34" />
          <path d="M29 44 Q37 52 45 44" />
          <path d="M18 58 L54 58 L62 132 L12 132 Z" fill="#F6DDE7" />
          {/* Raised high-five arm meeting boy's hand */}
          <path d="M18 62 Q-14 24 -34 -12" strokeWidth="3.2" />
          <circle cx="-36" cy="-14" r="6" fill="#F5D3C4" />
          <path d="M54 64 Q72 88 64 110" strokeWidth="2.8" />
          <path d="M24 132 L22 186 M48 132 L52 186" strokeWidth="2.8" />
        </g>
      </g>
    </svg>
  );
}
