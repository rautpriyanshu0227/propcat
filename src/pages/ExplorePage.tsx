import { useEffect, useMemo, useState, type ChangeEvent, type MouseEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, RotateCcw, Dices, Sparkles, ArrowRight, Heart } from 'lucide-react';
import {
  JAIPUR_LOCALITIES,
  PROPERTIES,
  PROPERTY_TYPES,
  SAMPLE_DATA_LABEL,
  formatINRCompact,
  formatINRExact,
  type JaipurLocality,
  type MoodTag,
  type PropertyMetrics,
  type PropertyType,
} from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { SleepyCatEmptyState } from '../components/SleepyCatEmptyState';
import { notifyTypingActivity } from '../components/HappyEffects';

export type SortOption = 'yield-desc' | 'score-desc' | 'price-asc' | 'price-desc' | 'cagr-desc';

interface ExplorePageProps {
  savedIds: string[];
  compareIds: [string, string];
  onToggleSave: (id: string, origin?: { x: number; y: number }) => void;
  onAddToCompare: (id: string) => void;
  onBurst: (origin: { x: number; y: number }, kind?: 'confetti' | 'sparkle') => void;
}

const MOOD_QUIZ_OPTIONS: Array<{
  mood: MoodTag;
  title: string;
  caption: string;
}> = [
  {
    mood: 'High Yield',
    title: 'Steady Cash Flow',
    caption: 'Strong monthly rent relative to ticket price',
  },
  {
    mood: 'Fast Growth',
    title: 'Growth Horizon',
    caption: 'Rapid 5-year appreciation corridors',
  },
  {
    mood: 'Family Calm',
    title: 'Peaceful Family Nest',
    caption: 'Schools, parks & established neighbourhoods',
  },
  {
    mood: 'Luxury Heritage',
    title: 'Royal Pink City Vibe',
    caption: 'C-Scheme, penthouses & timeless villas',
  },
  {
    mood: 'Starter Budget',
    title: 'Smart First Step',
    caption: 'Accessible entry tickets under ₹65L',
  },
];

export function ExplorePage({
  savedIds,
  compareIds,
  onToggleSave,
  onAddToCompare,
  onBurst,
}: ExplorePageProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialLocality = (() => {
    const raw = searchParams.get('locality');
    return raw && JAIPUR_LOCALITIES.includes(raw as JaipurLocality)
      ? (raw as JaipurLocality)
      : 'all';
  })();

  const initialMaxBudget = (() => {
    const raw = Number(searchParams.get('maxBudget'));
    if (Number.isFinite(raw) && raw >= 15 && raw <= 600) return raw;
    return 600;
  })();

  const [searchQuery, setSearchQuery] = useState('');
  const [localityFilter, setLocalityFilter] = useState<JaipurLocality | 'all'>(initialLocality);
  const [bhkFilter, setBhkFilter] = useState<'all' | 1 | 2 | 3 | 4 | 5>('all');
  const [typeFilter, setTypeFilter] = useState<PropertyType | 'all'>('all');
  const [maxBudgetLakhs, setMaxBudgetLakhs] = useState<number>(initialMaxBudget);
  const [sortBy, setSortBy] = useState<SortOption>('yield-desc');
  const [selectedMood, setSelectedMood] = useState<MoodTag | 'all'>('all');
  const [diceSpinning, setDiceSpinning] = useState(false);
  const [luckyProperty, setLuckyProperty] = useState<PropertyMetrics | null>(null);

  useEffect(() => {
    const rawLoc = searchParams.get('locality');
    const nextLoc =
      rawLoc && JAIPUR_LOCALITIES.includes(rawLoc as JaipurLocality)
        ? (rawLoc as JaipurLocality)
        : 'all';
    const rawBudget = Number(searchParams.get('maxBudget'));
    const nextBudget =
      Number.isFinite(rawBudget) && rawBudget >= 15 && rawBudget <= 600 ? rawBudget : 600;

    setLocalityFilter(nextLoc);
    setMaxBudgetLakhs(nextBudget);
  }, [searchParams]);

  const fireFilterBurst = (el?: HTMLElement | null) => {
    if (el) {
      const rect = el.getBoundingClientRect();
      onBurst({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }, 'confetti');
    } else {
      onBurst({ x: window.innerWidth / 2, y: 240 }, 'confetti');
    }
  };

  const updateLocality = (loc: JaipurLocality | 'all', el?: HTMLElement | null) => {
    setLocalityFilter(loc);
    fireFilterBurst(el);
    const next = new URLSearchParams(searchParams);
    if (loc === 'all') next.delete('locality');
    else next.set('locality', loc);
    setSearchParams(next, { replace: true });
  };

  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setMaxBudgetLakhs(val);
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (val - 15) / (600 - 15);
    onBurst(
      {
        x: rect.left + ratio * rect.width,
        y: rect.top + rect.height / 2,
      },
      'sparkle'
    );
  };

  const resetFilters = (e?: MouseEvent<HTMLButtonElement>) => {
    setSearchQuery('');
    setLocalityFilter('all');
    setBhkFilter('all');
    setTypeFilter('all');
    setMaxBudgetLakhs(600);
    setSortBy('yield-desc');
    setSelectedMood('all');
    setLuckyProperty(null);
    setSearchParams({}, { replace: true });
    if (e) fireFilterBurst(e.currentTarget);
  };

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const maxPrice = maxBudgetLakhs * 100000;

    const list = PROPERTIES.filter((prop) => {
      if (localityFilter !== 'all' && prop.locality !== localityFilter) return false;
      if (bhkFilter !== 'all' && prop.bhk !== bhkFilter) return false;
      if (typeFilter !== 'all' && prop.propertyType !== typeFilter) return false;
      if (prop.price > maxPrice) return false;
      if (selectedMood !== 'all' && !prop.moodTags.includes(selectedMood)) return false;

      if (q) {
        const haystack =
          `${prop.title} ${prop.locality} ${prop.microLocation} ${prop.propertyType} ${prop.bhk} bhk ${prop.moodTags.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'yield-desc') return b.rentalYield - a.rentalYield;
      if (sortBy === 'score-desc') return b.investmentScore - a.investmentScore;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.trend5YrCagr - a.trend5YrCagr;
    });
  }, [searchQuery, localityFilter, bhkFilter, typeFilter, maxBudgetLakhs, selectedMood, sortBy]);

  const handleLuckyRoll = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setDiceSpinning(true);
    onBurst({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }, 'confetti');
    const pool = filteredProperties.length > 0 ? filteredProperties : PROPERTIES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    window.setTimeout(() => {
      setLuckyProperty(pick);
      setDiceSpinning(false);
    }, 280);
  };

  const bhkOptions: Array<{ label: string; value: 'all' | 1 | 2 | 3 | 4 | 5 }> = [
    { label: 'All BHK', value: 'all' },
    { label: '1 BHK', value: 1 },
    { label: '2 BHK', value: 2 },
    { label: '3 BHK', value: 3 },
    { label: '4 BHK', value: 4 },
    { label: '5 BHK', value: 5 },
  ];

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    localityFilter !== 'all' ||
    bhkFilter !== 'all' ||
    typeFilter !== 'all' ||
    maxBudgetLakhs < 600 ||
    selectedMood !== 'all';

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8 space-y-7">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#4A2F27]/12">
          <div>
            <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
              Property Explorer <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#4A2F27]">
              Explore <span className="proper-j">J</span>aipur Properties
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleLuckyRoll}
              className="btn-happy h-11 px-5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-[0_10px_24px_-8px_rgba(232,106,146,0.55)] cursor-pointer whitespace-nowrap"
            >
              <Dices className={`w-4 h-4 transition-transform duration-300 ${diceSpinning ? 'rotate-180 scale-110' : ''}`} />
              <span>Lucky Property</span>
            </button>
          </div>
        </div>

        {/* Lucky Property Spotlight */}
        {luckyProperty && (
          <div className="rounded-3xl bg-gradient-to-r from-[#FFF3C4] via-[#FFFBF0] to-[#FFD6E0] border-2 border-[#E86A92]/40 p-5 sm:p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-5 page-fade-up">
            <div className="flex items-center gap-4">
              <img
                src={luckyProperty.imageUrl}
                alt={luckyProperty.title}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-full object-cover border-2 border-[#E86A92]/40 shrink-0"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E86A92]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Lucky Cat Roll Pick</span>
                </div>
                <h2 className="text-xl font-semibold text-[#4A2F27] mt-0.5">
                  {luckyProperty.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#6A4A40] tabular-nums">
                  {luckyProperty.locality} · {luckyProperty.propertyType} · {luckyProperty.bhk} BHK ·{' '}
                  {formatINRCompact(luckyProperty.price)} · {luckyProperty.rentalYield}% yield
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  onToggleSave(luckyProperty.id, {
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                  });
                }}
                className="h-10 px-4 rounded-full bg-[#FFFBF0] border border-[#4A2F27]/15 text-xs font-semibold text-[#4A2F27] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    savedIds.includes(luckyProperty.id) ? 'fill-[#E86A92] text-[#E86A92]' : ''
                  }`}
                />
                <span>{savedIds.includes(luckyProperty.id) ? 'Saved' : 'Save'}</span>
              </button>
              <Link
                to={`/property/${luckyProperty.id}`}
                className="btn-happy h-10 px-5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Open Report</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Mood Match Interactive Quiz */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/12 p-5 sm:p-6 shadow-[0_12px_30px_-18px_rgba(74,47,39,0.16)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-lg font-semibold text-[#4A2F27]">
                Mood Match · What’s Your <span className="proper-j">J</span>aipur Buying Mood?
              </h2>
              <p className="text-xs text-[#7A564B]">
                Pick a mood to filter listings tailored to your goal, or select All Moods.
              </p>
            </div>
            {selectedMood !== 'all' && (
              <button
                type="button"
                onClick={(e) => {
                  setSelectedMood('all');
                  fireFilterBurst(e.currentTarget);
                }}
                className="text-xs font-semibold text-[#E86A92] hover:underline cursor-pointer self-start"
              >
                Clear mood ({selectedMood})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {MOOD_QUIZ_OPTIONS.map((opt) => {
              const active = selectedMood === opt.mood;
              return (
                <button
                  key={opt.mood}
                  type="button"
                  onClick={(e) => {
                    const next = active ? 'all' : opt.mood;
                    setSelectedMood(next);
                    fireFilterBurst(e.currentTarget);
                  }}
                  className={`text-left px-4 py-3 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E86A92] border-[#E86A92] text-white shadow-sm'
                      : 'bg-white border-[#4A2F27]/10 text-[#4A2F27] hover:bg-[#FFD6E0]/45'
                  }`}
                >
                  <div className="text-xs font-semibold">{opt.title}</div>
                  <div
                    className={`mt-0.5 text-[11px] leading-snug ${
                      active ? 'text-[#FFF3C4]' : 'text-[#7A564B]'
                    }`}
                  >
                    {opt.caption}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Filter Bar + Budget Slider (15L–6Cr) */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/12 p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(74,47,39,0.18)] space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[#E86A92] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  notifyTypingActivity();
                  if (e.target.value.length === 1 || e.target.value.length % 4 === 0) {
                    fireFilterBurst(e.currentTarget);
                  }
                }}
                placeholder="Search title, locality, or type..."
                aria-label="Search Jaipur property or locality"
                className="w-full h-11 pl-10 pr-4 rounded-full bg-white border border-[#4A2F27]/14 text-sm text-[#4A2F27] placeholder:text-[#967367] focus:outline-none focus:ring-2 focus:ring-[#E86A92]"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={localityFilter}
                onChange={(e) =>
                  updateLocality(e.target.value as JaipurLocality | 'all', e.currentTarget)
                }
                aria-label="Filter by Jaipur locality"
                className="w-full h-11 px-4 rounded-full bg-white border border-[#4A2F27]/14 text-sm font-medium text-[#4A2F27] focus:outline-none focus:ring-2 focus:ring-[#E86A92]"
              >
                <option value="all">All Localities</option>
                {JAIPUR_LOCALITIES.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  fireFilterBurst(e.currentTarget);
                }}
                aria-label="Sort properties"
                className="w-full h-11 px-4 rounded-full bg-white border border-[#4A2F27]/14 text-sm font-medium text-[#4A2F27] focus:outline-none focus:ring-2 focus:ring-[#E86A92]"
              >
                <option value="yield-desc">Sort: Highest Yield</option>
                <option value="score-desc">Sort: Top Score</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="cagr-desc">Fastest Growth</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <label htmlFor="explore-budget-slider" className="text-[#7A564B]">
                  Budget Ceiling
                </label>
                <span className="text-[#E86A92] tabular-nums">
                  {formatINRCompact(maxBudgetLakhs * 100000)}
                </span>
              </div>
              <input
                id="explore-budget-slider"
                type="range"
                min={15}
                max={600}
                step={5}
                value={maxBudgetLakhs}
                onChange={handleSliderChange}
                className="jaipur-range w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[10px] text-[#7A564B] tabular-nums">
                <span>₹15L</span>
                <span>₹3Cr</span>
                <span>₹6Cr</span>
              </div>
            </div>
          </div>

          {/* BHK & Property Type Segmented Pills */}
          <div className="pt-4 border-t border-[#4A2F27]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter by BHK configuration"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-full border border-[#4A2F27]/12"
              >
                {bhkOptions.map((opt) => {
                  const active = bhkFilter === opt.value;
                  return (
                    <button
                      key={String(opt.value)}
                      type="button"
                      onClick={(e) => {
                        setBhkFilter(opt.value);
                        fireFilterBurst(e.currentTarget);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#E86A92] text-white shadow-xs'
                          : 'text-[#7A564B] hover:text-[#4A2F27]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Filter by property type"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-full border border-[#4A2F27]/12"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    setTypeFilter('all');
                    fireFilterBurst(e.currentTarget);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    typeFilter === 'all'
                      ? 'bg-[#4A2F27] text-[#FFFBF0]'
                      : 'text-[#7A564B] hover:text-[#4A2F27]'
                  }`}
                >
                  All Types
                </button>
                {PROPERTY_TYPES.map((t) => {
                  const active = typeFilter === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={(e) => {
                        setTypeFilter(t);
                        fireFilterBurst(e.currentTarget);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#4A2F27] text-[#FFFBF0]'
                          : 'text-[#7A564B] hover:text-[#4A2F27]'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#7A564B] shrink-0">
              <span className="tabular-nums font-medium">
                {filteredProperties.length}{' '}
                {filteredProperties.length === 1 ? 'property' : 'properties'} matched
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#E86A92] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredProperties.length === 0 ? (
          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/12 p-12 text-center shadow-sm">
            <SleepyCatEmptyState />
            <p className="mt-3 text-base font-semibold text-[#4A2F27]">
              No <span className="proper-j">J</span>aipur properties match your current filters
            </p>
            <p className="mt-2 text-sm text-[#7A564B] max-w-md mx-auto">
              Try raising the ₹{formatINRExact(maxBudgetLakhs * 100000).replace('₹', '')} budget
              slider or resetting BHK, type, and mood filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-happy mt-5 px-6 py-2.5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold cursor-pointer"
            >
              Show All Properties
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property, idx) => (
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
        )}
      </div>
    </section>
  );
}
