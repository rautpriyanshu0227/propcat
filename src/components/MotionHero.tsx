import { useEffect, useState, type FormEvent, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, IndianRupee } from 'lucide-react';
import {
  JAIPUR_LOCALITIES,
  PROPERTIES,
  SAMPLE_DATA_LABEL,
  formatINRCompact,
  type JaipurLocality,
} from '../data/properties';
import { JaipurSkylineScene, LocalityYieldMarquee } from './JaipurSkylineScene';

interface MotionHeroProps {
  onBurst?: (origin: { x: number; y: number }, kind?: 'confetti' | 'sparkle') => void;
}

function useAnimatedCounter(target: number, decimals = 0) {
  const [value, setValue] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((target * eased).toFixed(decimals)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, decimals]);

  return value;
}

export function MotionHero({ onBurst }: MotionHeroProps) {
  const navigate = useNavigate();
  const [locality, setLocality] = useState<JaipurLocality | 'all'>('all');
  const [maxBudgetLakhs, setMaxBudgetLakhs] = useState<number>(600); // 15L to 600L (6Cr)
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  const peakYield = Math.max(...PROPERTIES.map((p) => p.rentalYield));
  const avgYield = Number(
    (PROPERTIES.reduce((sum, p) => sum + p.rentalYield, 0) / PROPERTIES.length).toFixed(2)
  );
  const avgRatePerSqFt = Math.round(
    PROPERTIES.reduce((sum, p) => sum + p.pricePerSqFt, 0) / PROPERTIES.length
  );
  const avgCagr = Number(
    (PROPERTIES.reduce((sum, p) => sum + p.trend5YrCagr, 0) / PROPERTIES.length).toFixed(1)
  );
  const apartmentShare = Math.round(
    (PROPERTIES.filter((p) => p.propertyType === 'Apartment').length / PROPERTIES.length) * 100
  );

  const countAvgYield = useAnimatedCounter(avgYield, 2);
  const countAvgRate = useAnimatedCounter(avgRatePerSqFt, 0);
  const countPeakYield = useAnimatedCounter(peakYield, 2);
  const countAvgCagr = useAnimatedCounter(avgCagr, 1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onBurst?.(
      { x: window.innerWidth / 2, y: Math.min(340, window.innerHeight * 0.45) },
      'confetti'
    );
    const params = new URLSearchParams();
    if (locality !== 'all') params.set('locality', locality);
    if (maxBudgetLakhs < 600) params.set('maxBudget', String(maxBudgetLakhs));
    const qs = params.toString();
    navigate(qs ? `/explore?${qs}` : '/explore');
  };

  const handleCtaClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      key: Date.now(),
    });
  };

  const donutRadius = 24;
  const donutCirc = 2 * Math.PI * donutRadius;
  const donutDash = (apartmentShare / 100) * donutCirc;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF3C4] via-[#FFE6DF] to-[#FFD6E0] border-b border-[#4A2F27]/10 pt-10 pb-14 sm:pt-14 sm:pb-16">
      <div
        aria-hidden="true"
        className="jaipur-jali-bg pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative z-10 max-w-[1152px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Fraunces Headline + Search & Budget Slider */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFBF0]/90 border border-[#E86A92]/30 text-xs font-semibold text-[#E86A92] mb-3.5 shadow-xs">
                <span>
                  <span className="proper-j">J</span>aipur Property Intelligence
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#7A564B]">{SAMPLE_DATA_LABEL}</span>
              </p>

              <h1
                className="font-semibold tracking-tight text-[#4A2F27] leading-[1.08]"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.3rem)', textWrap: 'balance' }}
              >
                See Beyond the Property in <span className="proper-j">J</span>aipur’s Pastel
                Corridors.
              </h1>

              <p className="mt-4 text-base text-[#6A4A40] leading-relaxed max-w-xl">
                Explore curated homes across <span className="proper-j">J</span>aipur’s key
                neighbourhoods from ₹15 Lakh to ₹6 Crore with transparent rental yields and
                5-year price math.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/12 shadow-[0_18px_40px_-20px_rgba(74,47,39,0.22)] p-5 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="hero-locality"
                    className="block text-xs font-semibold text-[#7A564B] mb-1.5"
                  >
                    Locality
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#E86A92] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="hero-locality"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value as JaipurLocality | 'all')}
                      className="w-full h-11 pl-10 pr-4 rounded-full bg-white border border-[#4A2F27]/14 text-sm font-medium text-[#4A2F27] focus:outline-none focus:ring-2 focus:ring-[#E86A92]"
                    >
                      <option value="all">All Jaipur Localities</option>
                      {JAIPUR_LOCALITIES.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    <label htmlFor="hero-budget-slider" className="text-[#7A564B] inline-flex items-center gap-1">
                      <IndianRupee className="w-3.5 h-3.5 text-[#E86A92]" />
                      <span>Max Budget</span>
                    </label>
                    <span className="text-[#E86A92] tabular-nums">
                      Up to {formatINRCompact(maxBudgetLakhs * 100000)}
                    </span>
                  </div>
                  <input
                    id="hero-budget-slider"
                    type="range"
                    min={15}
                    max={600}
                    step={5}
                    value={maxBudgetLakhs}
                    onChange={(e) => {
                      setMaxBudgetLakhs(Number(e.target.value));
                      const rect = e.currentTarget.getBoundingClientRect();
                      const ratio = (Number(e.target.value) - 15) / (600 - 15);
                      onBurst?.(
                        {
                          x: rect.left + ratio * rect.width,
                          y: rect.top + rect.height / 2,
                        },
                        'sparkle'
                      );
                    }}
                    className="jaipur-range w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[10px] font-medium text-[#7A564B] tabular-nums">
                    <span>₹15L</span>
                    <span>₹3Cr</span>
                    <span>₹6Cr</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                onClick={handleCtaClick}
                className="btn-happy w-full h-11 px-6 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(232,106,146,0.6)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A92] focus-visible:ring-offset-2"
              >
                {ripple && (
                  <span
                    key={ripple.key}
                    className="btn-ripple-circle pointer-events-none absolute w-16 h-16 rounded-full bg-white/45"
                    style={{ left: ripple.x, top: ripple.y }}
                  />
                )}
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Maximalist Jaipur Skyline Motion Scene */}
          <div className="lg:col-span-6 space-y-3.5">
            <JaipurSkylineScene variant="hero" />

            {/* Compact Donut & Radial Gauge Preview Row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-full bg-[#FFFBF0]/95 border border-[#4A2F27]/10 px-4 py-2.5 flex items-center gap-3 shadow-xs">
                <svg width="46" height="46" viewBox="0 0 60 60" className="shrink-0 -rotate-90" aria-hidden="true">
                  <circle cx="30" cy="30" r={donutRadius} fill="none" stroke="#FFD6E0" strokeWidth="7" />
                  <circle
                    cx="30"
                    cy="30"
                    r={donutRadius}
                    fill="none"
                    stroke="#E86A92"
                    strokeWidth="7"
                    strokeDasharray={`${donutDash} ${donutCirc}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#4A2F27] tabular-nums">
                    {apartmentShare}% Apartments
                  </div>
                  <div className="text-[11px] text-[#7A564B] truncate">Homes, Villas &amp; Plots</div>
                </div>
              </div>

              <div className="rounded-full bg-[#FFFBF0]/95 border border-[#4A2F27]/10 px-4 py-2.5 flex items-center gap-3 shadow-xs">
                <svg width="46" height="46" viewBox="0 0 60 60" className="shrink-0 -rotate-90" aria-hidden="true">
                  <circle cx="30" cy="30" r={donutRadius} fill="none" stroke="#FFF3C4" strokeWidth="7" />
                  <circle
                    cx="30"
                    cy="30"
                    r={donutRadius}
                    fill="none"
                    stroke="#E86A92"
                    strokeWidth="7"
                    strokeDasharray={`${(peakYield / 7) * donutCirc} ${donutCirc}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#E86A92] tabular-nums">
                    Up to {peakYield}% Yield
                  </div>
                  <div className="text-[11px] text-[#7A564B] truncate">₹15L – ₹6Cr Range</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Marquee of Locality Yields */}
        <LocalityYieldMarquee />

        {/* 4 Oval Animated KPI Stat Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="bg-[#FFFBF0] rounded-full border border-[#4A2F27]/10 shadow-[0_10px_26px_-18px_rgba(74,47,39,0.2)] px-6 py-4 text-center">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#4A2F27] tabular-nums">
              {countAvgYield.toFixed(2)}%
            </div>
            <div className="mt-0.5 text-xs text-[#7A564B]">Avg. rental yield</div>
          </div>

          <div className="bg-[#FFFBF0] rounded-full border border-[#4A2F27]/10 shadow-[0_10px_26px_-18px_rgba(74,47,39,0.2)] px-6 py-4 text-center">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#4A2F27] tabular-nums">
              ₹{countAvgRate.toLocaleString('en-IN')}
            </div>
            <div className="mt-0.5 text-xs text-[#7A564B]">Avg. rate / sq ft</div>
          </div>

          <div className="bg-[#FFFBF0] rounded-full border border-[#4A2F27]/10 shadow-[0_10px_26px_-18px_rgba(74,47,39,0.2)] px-6 py-4 text-center">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#E86A92] tabular-nums">
              {countPeakYield.toFixed(2)}%
            </div>
            <div className="mt-0.5 text-xs text-[#7A564B]">Peak rental yield</div>
          </div>

          <div className="bg-[#FFFBF0] rounded-full border border-[#4A2F27]/10 shadow-[0_10px_26px_-18px_rgba(74,47,39,0.2)] px-6 py-4 text-center">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#4A2F27] tabular-nums">
              {countAvgCagr.toFixed(1)}%
            </div>
            <div className="mt-0.5 text-xs text-[#7A564B]">Avg. 5-yr growth</div>
          </div>
        </div>
      </div>
    </section>
  );
}
