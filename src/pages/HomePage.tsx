import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { MotionHero } from '../components/MotionHero';
import { PropertyCard } from '../components/PropertyCard';
import { JaipuriOrnamentDivider } from '../components/HappyEffects';
import {
  PROPERTIES,
  SAMPLE_DATA_LABEL,
  getLocalitySnapshots,
  formatINRExact,
} from '../data/properties';

interface HomePageProps {
  savedIds: string[];
  compareIds: [string, string];
  onToggleSave: (id: string, origin?: { x: number; y: number }) => void;
  onAddToCompare: (id: string) => void;
  onBurst: (origin: { x: number; y: number }, kind?: 'confetti' | 'sparkle') => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Filter Homes & Moods',
    detail:
      'Slide your budget across ₹15 Lakh–₹6 Crore, filter across Jaipur neighbourhoods, property types, and BHK plans, or roll Lucky Property.',
  },
  {
    num: '02',
    title: 'Inspect Yield & Risk Math',
    detail:
      'Open any listing to inspect Gross Rental Yield = (Annual Rent ÷ Price) × 100, a 5-year rate trend, nearby transit, and transparent scoring.',
  },
  {
    num: '03',
    title: 'Compare & Ask PurrSight AI',
    detail:
      'Compare any two homes side by side, shortlist favourites with happy paw bursts, or ask PurrSight AI for instant market insights.',
  },
];

export function HomePage({
  savedIds,
  compareIds,
  onToggleSave,
  onAddToCompare,
  onBurst,
}: HomePageProps) {
  const featured = [
    [...PROPERTIES].sort((a, b) => b.rentalYield - a.rentalYield)[0],
    [...PROPERTIES].sort((a, b) => b.investmentScore - a.investmentScore)[0],
    PROPERTIES.find((p) => p.locality === 'C-Scheme') ?? PROPERTIES[PROPERTIES.length - 1],
  ];

  const localitySnapshots = getLocalitySnapshots(PROPERTIES);

  return (
    <div>
      <MotionHero onBurst={onBurst} />

      {/* Featured Properties */}
      <section className="py-16 sm:py-20 bg-[#FFFBF0]/75">
        <div className="max-w-[1152px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#4A2F27]/10">
            <div>
              <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
                Featured Residences <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4A2F27]">
                Highlighted <span className="proper-j">J</span>aipur Homes
              </h2>
            </div>

            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD6E0]/70 hover:bg-[#FFD6E0] text-xs sm:text-sm font-semibold text-[#4A2F27] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View all properties</span>
              <ArrowRight className="w-4 h-4 text-[#E86A92]" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((property, idx) => (
              <PropertyCard
                key={property.id}
                property={property}
                revealIndex={idx}
                isSaved={savedIds.includes(property.id)}
                isInCompare={compareIds.includes(property.id)}
                onToggleSave={onToggleSave}
                onAddToCompare={onAddToCompare}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="py-2 bg-[#FFFBF0]/75">
        <JaipuriOrnamentDivider />
      </div>

      {/* How PropCat Works in 3 Steps */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#FFF3C4]/55 via-[#FFFBF0] to-[#FFD6E0]/45 border-y border-[#4A2F27]/10">
        <div className="max-w-[1152px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl pb-8 border-b border-[#4A2F27]/10">
            <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
              How PropCat Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4A2F27]">
              Three Calm Steps Before You Commit Capital
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-[0_12px_30px_-18px_rgba(74,47,39,0.18)] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-[#FFD6E0]/75 font-display text-lg font-semibold text-[#E86A92]">
                    {step.num}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#4A2F27]">{step.title}</h3>
                  <p className="mt-2.5 text-sm text-[#6A4A40] leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jaipur Localities Strip */}
      <section className="py-16 sm:py-20 bg-[#FFFBF0]/80">
        <div className="max-w-[1152px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#4A2F27]/10">
            <div>
              <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
                <span className="proper-j">J</span>aipur Micro-Markets{' '}
                <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4A2F27]">
                Browse by <span className="proper-j">J</span>aipur Locality
              </h2>
            </div>

            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF3C4] hover:bg-[#FFD6E0]/70 text-xs sm:text-sm font-semibold text-[#4A2F27] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Open Market Insights</span>
              <ArrowRight className="w-4 h-4 text-[#E86A92]" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {localitySnapshots.map((loc) => (
              <Link
                key={loc.locality}
                to={`/explore?locality=${encodeURIComponent(loc.locality)}`}
                className="group bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-[0_10px_26px_-18px_rgba(74,47,39,0.18)] hover:border-[#E86A92]/45 hover:shadow-[0_18px_38px_-18px_rgba(232,106,146,0.28)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 transition-all duration-200 p-5 flex flex-col justify-between gap-3.5"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E86A92]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {loc.propertyCount} {loc.propertyCount === 1 ? 'listing' : 'listings'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-[#4A2F27] group-hover:text-[#E86A92] transition-colors">
                    {loc.locality}
                  </h3>
                </div>

                <div className="pt-3 border-t border-[#4A2F27]/10 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#7A564B]">Avg Yield</span>
                    <span className="font-semibold text-[#E86A92] tabular-nums">{loc.avgYield}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#7A564B]">Avg Rate</span>
                    <span className="font-medium text-[#4A2F27] tabular-nums">
                      ₹{loc.avgPricePerSqFt.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#7A564B]">Avg Rent</span>
                    <span className="font-medium text-[#4A2F27] tabular-nums">
                      {formatINRExact(loc.avgMonthlyRent)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Closing CTA */}
      <section className="py-14 sm:py-18 bg-gradient-to-b from-[#FFFBF0]/80 to-[#FFD6E0]/50">
        <div className="max-w-[1152px] mx-auto px-5 sm:px-8">
          <div className="rounded-[32px] bg-gradient-to-br from-[#FFF3C4]/85 via-[#FFFBF0] to-[#FFD6E0]/85 border border-[#E86A92]/25 shadow-[0_18px_44px_-22px_rgba(232,106,146,0.3)] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#E86A92] mb-2">
                Transparent <span className="proper-j">J</span>aipur Research
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4A2F27]">
                Ready to spot a purr-fect yield opportunity?
              </h2>
              <p className="mt-2.5 text-sm text-[#6A4A40] leading-relaxed">
                Explore curated <span className="proper-j">J</span>aipur residences, take the Mood
                Match quiz, or compare any two homes side by side.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/explore"
                className="btn-happy px-6 py-3 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shadow-[0_10px_24px_-8px_rgba(232,106,146,0.55)]"
              >
                <span>Explore Listings</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/compare"
                className="btn-happy px-6 py-3 rounded-full bg-[#FFFBF0] hover:bg-white text-[#4A2F27] border border-[#4A2F27]/15 text-sm font-semibold whitespace-nowrap"
              >
                Compare Two Homes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
