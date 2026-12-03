import { useState, type MouseEvent } from 'react';
import { PROPERTIES, getLocalitySnapshots } from '../data/properties';

const MARIGOLD_PETALS = [
  { left: '12%', top: '8%', delay: '0s', duration: '10.5s', color: '#F59E0B' },
  { left: '26%', top: '14%', delay: '2.1s', duration: '11.4s', color: '#FBBF24' },
  { left: '42%', top: '6%', delay: '4.2s', duration: '10.8s', color: '#E86A92' },
  { left: '58%', top: '12%', delay: '1.3s', duration: '11.8s', color: '#F59E0B' },
  { left: '74%', top: '9%', delay: '3.4s', duration: '10.2s', color: '#FB923C' },
  { left: '88%', top: '15%', delay: '5.1s', duration: '11.2s', color: '#E86A92' },
];

const STARS = [
  { cx: 56, cy: 36, r: 2.1, delay: '0s' },
  { cx: 142, cy: 26, r: 1.8, delay: '0.8s' },
  { cx: 248, cy: 42, r: 2.2, delay: '1.5s' },
  { cx: 364, cy: 28, r: 1.7, delay: '2.1s' },
  { cx: 446, cy: 38, r: 2.3, delay: '0.4s' },
  { cx: 582, cy: 34, r: 1.9, delay: '1.2s' },
];

export function JaipurSkylineScene({ variant = 'hero' }: { variant?: 'hero' | 'insights' }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const peakYield = Math.max(...PROPERTIES.map((p) => p.rentalYield));
  const avgCagr = Number(
    (PROPERTIES.reduce((s, p) => s + p.trend5YrCagr, 0) / PROPERTIES.length).toFixed(1)
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className={`relative rounded-[28px] bg-gradient-to-b from-[#FFF3C4] via-[#FFE2DC] to-[#FFD6E0] border border-[#4A2F27]/12 shadow-[0_22px_50px_-24px_rgba(74,47,39,0.28)] overflow-hidden ${
        variant === 'hero' ? 'aspect-[16/10]' : 'h-[260px] sm:h-[310px]'
      }`}
    >
      {/* Rolling Sunrise-to-Sunset Glow */}
      <div
        aria-hidden="true"
        className="hero-sunrise-sweep pointer-events-none absolute -top-20 -left-16 w-[135%] h-[290px]"
        style={{
          background:
            'radial-gradient(ellipse 56% 66% at 50% 42%, rgba(255, 224, 130, 0.72) 0%, rgba(255, 182, 193, 0.45) 45%, rgba(232, 106, 146, 0.16) 72%, rgba(255, 243, 196, 0) 88%)',
        }}
      />

      {/* Subtle Jali Overlay */}
      <div
        aria-hidden="true"
        className="jaipur-jali-bg pointer-events-none absolute inset-0 opacity-35"
      />

      {/* Floating Marigold Petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
        {MARIGOLD_PETALS.map((p, idx) => (
          <span
            key={idx}
            className="marigold-petal absolute block rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: '8px',
              height: '5px',
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Orbiting Oval Data Bubbles */}
      <div
        aria-hidden="true"
        className="orbit-bubble-a hidden sm:flex absolute top-3.5 left-3.5 z-30 px-3.5 py-1.5 rounded-full bg-[#FFFBF0]/92 border border-[#E86A92]/30 shadow-sm items-center gap-1.5 text-[11px] font-semibold text-[#4A2F27] transition-transform duration-200"
        style={{ transform: `translate3d(${(tilt.x * -6).toFixed(1)}px, ${(tilt.y * -4).toFixed(1)}px, 0)` }}
      >
        <span className="text-[#E86A92] tabular-nums">{peakYield}%</span>
        <span>Peak Yield</span>
      </div>

      <div
        aria-hidden="true"
        className="orbit-bubble-b hidden sm:flex absolute top-3.5 right-3.5 z-30 px-3.5 py-1.5 rounded-full bg-[#FFFBF0]/92 border border-[#E86A92]/30 shadow-sm items-center gap-1.5 text-[11px] font-semibold text-[#4A2F27] transition-transform duration-200"
        style={{ transform: `translate3d(${(tilt.x * 6).toFixed(1)}px, ${(tilt.y * -4).toFixed(1)}px, 0)` }}
      >
        <span className="text-[#E86A92] tabular-nums">+{avgCagr}%</span>
        <span>5-Yr CAGR</span>
      </div>

      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMax slice"
        className="relative z-10 w-full h-full transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${(tilt.x * 5).toFixed(1)}px, ${(tilt.y * 3).toFixed(1)}px, 0) scale(1.02)`,
        }}
        fill="none"
        role="img"
        aria-label="Maximalist animated Jaipur skyline featuring Hawa Mahal, Nahargarh fort, modern towers, kites, hot-air balloon, twinkling stars, lighting windows, and a rooftop black cat"
      >
        <defs>
          <linearGradient id="jaipurSunOrb" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="100%" stopColor="#F4A261" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Twinkling Stars */}
        {STARS.map((s, idx) => (
          <g
            key={idx}
            className="sky-star"
            style={{ animationDelay: s.delay, transformOrigin: `${s.cx}px ${s.cy}px` }}
          >
            <circle cx={s.cx} cy={s.cy} r={s.r} fill="#FFFBF0" />
          </g>
        ))}

        {/* Warm Sun */}
        <circle cx="512" cy="88" r="38" fill="url(#jaipurSunOrb)" />
        <circle cx="512" cy="88" r="56" fill="#FFF3C4" fillOpacity="0.34" />

        {/* Hot-Air Balloon */}
        <g className="hero-balloon-float">
          <g transform="translate(152, 54)">
            <ellipse cx="18" cy="18" rx="14" ry="17" fill="#E86A92" />
            <path d="M18 1 C11 6 11 29 18 35 C25 29 25 6 18 1 Z" fill="#FFF3C4" />
            <path d="M18 1 C15 6 15 29 18 35 C21 29 21 6 18 1 Z" fill="#F4A261" />
            <line x1="12" y1="33" x2="15" y2="41" stroke="#4A2F27" strokeWidth="1" />
            <line x1="24" y1="33" x2="21" y2="41" stroke="#4A2F27" strokeWidth="1" />
            <rect x="14" y="41" width="8" height="6" rx="1.5" fill="#7A564B" />
          </g>
        </g>

        {/* Flying Kites */}
        <g className="hero-kite-a" transform="translate(306, 48)">
          <path d="M12 0 L24 13 L12 28 L0 13 Z" fill="#E86A92" stroke="#FFFBF0" strokeWidth="1" />
          <path d="M12 0 L12 28 M0 13 L24 13" stroke="#FFF3C4" strokeWidth="1" />
          <path d="M12 28 L9 34 L15 34 Z" fill="#F59E0B" />
          <path d="M12 34 Q8 46 14 58" stroke="#7A564B" strokeOpacity="0.45" strokeWidth="0.9" />
        </g>

        <g className="hero-kite-b" transform="translate(378, 66)">
          <path d="M9 0 L18 10 L9 22 L0 10 Z" fill="#F59E0B" stroke="#FFFBF0" strokeWidth="1" />
          <path d="M9 0 L9 22 M0 10 L18 10" stroke="#FFFBF0" strokeWidth="0.9" />
          <path d="M9 22 L6 27 L12 27 Z" fill="#E86A92" />
          <path d="M9 27 Q13 38 7 49" stroke="#7A564B" strokeOpacity="0.45" strokeWidth="0.9" />
        </g>

        {/* Layer 1 (Parallax Slow): Aravalli Hills & Nahargarh Fort Silhouette */}
        <g className="skyline-parallax-slow">
          <path
            d="M-20 264 Q110 184 240 226 T490 198 T660 236 V360 H-20 Z"
            fill="#F2B8C8"
            fillOpacity="0.55"
          />
          {/* Nahargarh Fort Wall & Bastions */}
          <path
            d="M44 218 H134 V196 H148 V218 H162 V190 H188 V218 H206 V250 H44 Z"
            fill="#E39BB0"
            fillOpacity="0.65"
          />
          <path d="M164 190 Q175 174 186 190 Z" fill="#D9829B" fillOpacity="0.7" />
        </g>

        {/* Layer 2 (Parallax Mid): Modern Jaipur Towers & Hawa Mahal */}
        <g className="skyline-parallax-mid">
          {/* Left Modern Glass Tower */}
          <rect
            x="22"
            y="146"
            width="62"
            height="214"
            rx="6"
            fill="#F9D2BC"
            stroke="#4A2F27"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <rect x="34" y="164" width="12" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '0.3s' }} />
          <rect x="56" y="164" width="12" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '1.8s' }} />
          <rect x="34" y="190" width="12" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '3.2s' }} />
          <rect x="56" y="190" width="12" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '4.6s' }} />

          {/* Right Modern High-Rise */}
          <rect
            x="502"
            y="108"
            width="94"
            height="252"
            rx="8"
            fill="#F7C7C0"
            stroke="#4A2F27"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <rect x="518" y="98" width="62" height="10" rx="3" fill="#E86A92" fillOpacity="0.55" />
          <rect x="520" y="128" width="20" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '1.4s' }} />
          <rect x="556" y="128" width="20" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '3.8s' }} />
          <rect x="520" y="156" width="20" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '5.2s' }} />
          <rect x="556" y="156" width="20" height="14" rx="2" className="hero-window-glow" style={{ animationDelay: '0.7s' }} />

          {/* Iconic Hawa Mahal Tiered Silhouette behind foreground haveli */}
          <g transform="translate(274, 82)">
            <rect x="20" y="54" width="136" height="90" fill="#F29CB4" stroke="#4A2F27" strokeOpacity="0.24" strokeWidth="1.1" />
            <rect x="38" y="32" width="100" height="24" fill="#F5ACBF" stroke="#4A2F27" strokeOpacity="0.22" strokeWidth="1.1" />
            <rect x="60" y="14" width="56" height="20" fill="#F7BACB" stroke="#4A2F27" strokeOpacity="0.22" strokeWidth="1.1" />
            {/* Crown domes */}
            <path d="M62 14 Q74 0 86 14 Z" fill="#E86A92" />
            <path d="M90 14 Q102 0 114 14 Z" fill="#E86A92" />
            <path d="M40 32 Q50 19 60 32 Z" fill="#E86A92" fillOpacity="0.85" />
            <path d="M116 32 Q126 19 136 32 Z" fill="#E86A92" fillOpacity="0.85" />
            {/* Tiny Hawa Mahal jharokhas lighting up */}
            {[46, 66, 86, 106, 126].map((wx, i) => (
              <path
                key={wx}
                d={`M${wx} 74 V62 Q${wx + 4} 57 ${wx + 8} 62 V74 Z`}
                className="hero-window-glow"
                style={{ animationDelay: `${0.5 * i}s` }}
              />
            ))}
            {[54, 78, 102].map((wx, i) => (
              <path
                key={wx}
                d={`M${wx} 50 V40 Q${wx + 4} 36 ${wx + 8} 40 V50 Z`}
                className="hero-window-glow"
                style={{ animationDelay: `${1.2 + 0.7 * i}s` }}
              />
            ))}
          </g>
        </g>

        {/* Layer 3: Foreground Sandstone Haveli with Parapet at y = 170 */}
        <g>
          <rect
            x="108"
            y="170"
            width="366"
            height="190"
            rx="4"
            fill="#F9C5B9"
            stroke="#4A2F27"
            strokeOpacity="0.24"
            strokeWidth="1.4"
          />
          <rect
            x="102"
            y="170"
            width="378"
            height="9"
            rx="3"
            fill="#E86A92"
            fillOpacity="0.72"
            stroke="#4A2F27"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />

          {/* Rooftop Chhatri Pavilion */}
          <path d="M416 170 V142 H454 V170" fill="#FFE8DF" stroke="#4A2F27" strokeOpacity="0.24" strokeWidth="1.2" />
          <path d="M412 142 Q435 114 458 142 Z" fill="#E86A92" stroke="#4A2F27" strokeOpacity="0.28" strokeWidth="1.2" />
          <circle cx="435" cy="121" r="3" fill="#FFF3C4" />

          {/* Glowing Jharokha Windows */}
          {[132, 196, 260, 324, 388].map((wx, idx) => (
            <path
              key={wx}
              d={`M${wx} 246 V210 Q${wx + 16} 190 ${wx + 32} 210 V246 Z`}
              className="hero-window-glow"
              style={{ animationDelay: `${idx * 1.1}s` }}
            />
          ))}

          {/* Ground Colonnade Arches */}
          <path
            d="M132 360 V284 Q148 264 164 284 V360 M196 360 V284 Q212 264 228 284 V360 M260 360 V284 Q276 264 292 284 V360 M324 360 V284 Q340 264 356 284 V360 M388 360 V284 Q404 264 420 284 V360"
            fill="#E86A92"
            fillOpacity="0.34"
            stroke="#4A2F27"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
        </g>

        {/* Walking & Sitting Rooftop Black Cat along y = 170 parapet */}
        <g className="rooftop-cat-travel">
          <g className="rooftop-cat-walk-vis">
            <path d="M8 14 Q2 8 6 4" stroke="#1B1F1D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <g transform="translate(11, 17)">
              <line x1="0" y1="0" x2="-2" y2="7" stroke="#1B1F1D" strokeWidth="2.2" strokeLinecap="round" className="rooftop-leg-a" />
            </g>
            <g transform="translate(14, 17)">
              <line x1="0" y1="0" x2="2" y2="7" stroke="#1B1F1D" strokeWidth="2.2" strokeLinecap="round" className="rooftop-leg-b" />
            </g>
            <g transform="translate(21, 17)">
              <line x1="0" y1="0" x2="2" y2="7" stroke="#1B1F1D" strokeWidth="2.2" strokeLinecap="round" className="rooftop-leg-a" />
            </g>
            <g transform="translate(23, 17)">
              <line x1="0" y1="0" x2="-1.5" y2="7" stroke="#1B1F1D" strokeWidth="2.2" strokeLinecap="round" className="rooftop-leg-b" />
            </g>
            <ellipse cx="16.5" cy="14.5" rx="7.5" ry="4.2" fill="#1B1F1D" />
            <circle cx="24" cy="10.5" r="4.2" fill="#1B1F1D" />
            <path d="M21.2 8 L22.2 4.2 L24.5 7 Z" fill="#1B1F1D" />
            <path d="M24.5 7 L26.6 4.2 L27.3 8 Z" fill="#1B1F1D" />
            <circle cx="25.8" cy="10" r="0.95" fill="#9AF0CE" />
          </g>

          <g className="rooftop-cat-sit-vis">
            <g transform="translate(12, 21)">
              <path
                d="M0 0 Q-8 -2 -7 -10 Q-6 -14 -3 -13"
                stroke="#1B1F1D"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
                className="rooftop-tail-flick"
              />
            </g>
            <path d="M12 24 C11 16 14 12 18 12 C21 12 22.5 16 22 24 Z" fill="#1B1F1D" />
            <rect x="18.5" y="21.5" width="4.5" height="2.5" rx="1.2" fill="#1B1F1D" />
            <circle cx="19" cy="9.5" r="4.3" fill="#1B1F1D" />
            <path d="M15.8 7 L16.6 3.2 L19 6.1 Z" fill="#1B1F1D" />
            <path d="M19.2 6.1 L21.4 3.2 L22.2 7 Z" fill="#1B1F1D" />
            <circle cx="17.8" cy="9.2" r="0.95" fill="#9AF0CE" />
            <circle cx="20.6" cy="9.2" r="0.95" fill="#9AF0CE" />
          </g>
        </g>

        {/* Soft Marigold & Mint Foliage Bushes */}
        <g opacity="0.9">
          <circle cx="84" cy="346" r="24" fill="#BDE7D1" />
          <circle cx="108" cy="352" r="18" fill="#9FD8BC" />
          <circle cx="496" cy="346" r="24" fill="#BDE7D1" />
          <circle cx="522" cy="352" r="18" fill="#9FD8BC" />
        </g>
      </svg>
    </div>
  );
}

export function LocalityYieldMarquee() {
  const snapshots = getLocalitySnapshots(PROPERTIES);
  const items = [...snapshots, ...snapshots];

  return (
    <div
      aria-label="Scrolling ticker of Jaipur locality gross rental yields"
      className="w-full overflow-hidden rounded-full bg-[#FFFBF0]/90 border border-[#E86A92]/25 py-2 shadow-sm"
    >
      <div className="locality-marquee-track gap-6 px-4">
        {items.map((loc, idx) => (
          <div
            key={`${loc.locality}-${idx}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#4A2F27] whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#E86A92]" aria-hidden="true" />
            <span className="font-semibold">{loc.locality}</span>
            <span className="text-[#E86A92] font-semibold tabular-nums">{loc.avgYield}% yield</span>
            <span className="text-[#7A564B] tabular-nums">
              · ₹{loc.avgPricePerSqFt.toLocaleString('en-IN')}/sq ft
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
