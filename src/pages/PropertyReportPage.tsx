import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  GitCompareArrows,
  Calculator,
  Wallet,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  PROPERTIES,
  SAMPLE_DATA_LABEL,
  formatINRCompact,
  formatINRExact,
} from '../data/properties';
import { SleepyCatEmptyState } from '../components/SleepyCatEmptyState';

interface PropertyReportPageProps {
  savedIds: string[];
  compareIds: [string, string];
  onToggleSave: (id: string, origin?: { x: number; y: number }) => void;
  onAddToCompare: (id: string) => void;
}

export function PropertyReportPage({
  savedIds,
  compareIds,
  onToggleSave,
  onAddToCompare,
}: PropertyReportPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const property = PROPERTIES.find((p) => p.id === id);

  if (!property) {
    return (
      <section className="py-20">
        <div className="max-w-[1152px] mx-auto px-5 sm:px-8">
          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/12 p-12 text-center shadow-sm">
            <SleepyCatEmptyState />
            <h1 className="mt-4 text-2xl font-semibold text-[#4A2F27]">Property Report Not Found</h1>
            <p className="mt-2 text-sm text-[#7A564B] max-w-md mx-auto">
              We could not locate that listing in our Jaipur property index.
            </p>
            <Link
              to="/explore"
              className="btn-happy mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Explore</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isSaved = savedIds.includes(property.id);
  const isInCompare = compareIds.includes(property.id);

  // Radial gauge arc for Investment Score
  const scoreRadius = 42;
  const scoreCircumference = 2 * Math.PI * scoreRadius;
  const scoreDash = (property.investmentScore / 100) * scoreCircumference;

  // Interactive Cash-Flow & EMI Explorer (Illustrative 8.65% p.a. rate)
  const annualRate = 8.65;
  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const downPaymentAmount = Math.round(property.price * (downPaymentPct / 100));
  const loanAmount = Math.max(0, property.price - downPaymentAmount);
  const compoundFactor = Math.pow(1 + monthlyRate, totalMonths);
  const estimatedEmi =
    loanAmount > 0 && compoundFactor > 1
      ? Math.round((loanAmount * monthlyRate * compoundFactor) / (compoundFactor - 1))
      : 0;
  const rentCoveragePct =
    estimatedEmi > 0 ? Math.min(200, Math.round((property.monthlyRent / estimatedEmi) * 100)) : 100;
  const netYieldAfterUpkeep = Number((property.rentalYield * 0.92).toFixed(2));

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8 space-y-8">
        {/* Breadcrumb + Top Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#4A2F27]/12">
          <div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E86A92] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Explore</span>
            </Link>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#4A2F27]">
              {property.title}
            </h1>
            <p className="mt-1 text-xs font-medium text-[#7A564B]">
              Property Intelligence Report <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onToggleSave(property.id, {
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              className={`h-11 px-5 rounded-full text-sm font-semibold inline-flex items-center gap-2 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-[#FFD6E0] border-[#E86A92]/40 text-[#4A2F27]'
                  : 'bg-[#FFFBF0] border-[#4A2F27]/15 text-[#4A2F27] hover:bg-[#FFD6E0]/50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#E86A92] text-[#E86A92]' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isInCompare) onAddToCompare(property.id);
                navigate('/compare');
              }}
              className="btn-happy h-11 px-5 rounded-full text-sm font-semibold bg-[#E86A92] hover:bg-[#D6557F] text-white inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>{isInCompare ? 'View in Compare' : 'Compare Property'}</span>
            </button>
          </div>
        </div>

        {/* Hero Split with Jharokha Arch Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 p-3 bg-[#FFFBF0] rounded-[32px] border border-[#4A2F27]/10 shadow-sm flex">
            <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden jharokha-arch-frame border border-[#E86A92]/30 bg-[#FFE6DF]">
              <img
                src={property.imageUrl}
                alt={`${property.title} exterior in ${property.locality}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFFBF0] rounded-[32px] border border-[#4A2F27]/10 shadow-[0_12px_30px_-18px_rgba(74,47,39,0.18)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#7A564B]">
                <MapPin className="w-3.5 h-3.5 text-[#E86A92]" />
                <span>{property.microLocation}</span>
              </div>
              <div className="mt-1.5 text-xs font-semibold text-[#E86A92]">
                {property.propertyType} <span aria-hidden="true">·</span> {property.bhk} BHK{' '}
                <span aria-hidden="true">·</span> {property.areaSqFt.toLocaleString('en-IN')} sq ft
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#6A4A40] leading-relaxed">
                {property.summary}
              </p>
              <div className="mt-4 text-xs text-[#7A564B]">
                Mood profile:{' '}
                <span className="font-semibold text-[#4A2F27]">
                  {property.moodTags.join(' · ')}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#4A2F27]/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-full bg-gradient-to-b from-[#FFF3C4]/70 to-white border border-[#4A2F27]/8 px-4 py-3 text-center">
                <div className="text-[11px] text-[#7A564B]">Valuation</div>
                <div className="text-base font-semibold text-[#4A2F27] tabular-nums">
                  {formatINRCompact(property.price)}
                </div>
                <div className="text-[10px] text-[#7A564B] tabular-nums">
                  {formatINRExact(property.price)}
                </div>
              </div>

              <div className="rounded-full bg-gradient-to-b from-[#FFD6E0]/60 to-white border border-[#4A2F27]/8 px-4 py-3 text-center">
                <div className="text-[11px] text-[#7A564B]">Rate / sq ft</div>
                <div className="text-base font-semibold text-[#4A2F27] tabular-nums">
                  ₹{property.pricePerSqFt.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-[#7A564B] tabular-nums">
                  {property.areaSqFt.toLocaleString('en-IN')} sq ft
                </div>
              </div>

              <div className="rounded-full bg-gradient-to-b from-[#FFF3C4]/65 to-[#FFD6E0]/55 border border-[#E86A92]/25 px-4 py-3 text-center">
                <div className="text-[11px] text-[#7A564B]">Est. Rent</div>
                <div className="text-base font-semibold text-[#E86A92] tabular-nums">
                  {formatINRExact(property.monthlyRent)}
                </div>
                <div className="text-[10px] text-[#7A564B] tabular-nums">
                  {formatINRExact(property.annualRent)} / yr
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Yield Formula + Radial Investment Score */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#E86A92]">
                  Gross Rental Yield ({SAMPLE_DATA_LABEL})
                </div>
                <div className="font-display mt-1 text-4xl font-semibold text-[#4A2F27] tabular-nums">
                  {property.rentalYield}%
                </div>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#FFD6E0] text-[#E86A92] flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" />
              </span>
            </div>

            <div className="mt-5 pt-4 border-t border-[#4A2F27]/10 text-xs text-[#6A4A40] space-y-1.5">
              <div className="font-semibold text-[#4A2F27]">
                Formula: Rental Yield = (Annual Rent ÷ Price) × 100
              </div>
              <div className="tabular-nums text-[#7A564B]">
                ({formatINRExact(property.annualRent)} ÷ {formatINRExact(property.price)}) × 100 ={' '}
                <span className="font-semibold text-[#E86A92]">{property.rentalYield}%</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#E86A92]">
                  PropCat Investment Score
                </div>
                <div className="font-display mt-1 text-4xl font-semibold text-[#4A2F27] tabular-nums">
                  {property.investmentScore}
                  <span className="text-lg font-medium text-[#7A564B]"> / 100</span>
                </div>
                <div className="mt-1 text-xs font-semibold text-[#7A564B] tabular-nums">
                  5-Yr CAGR: +{property.trend5YrCagr}%
                </div>
              </div>

              <svg width="102" height="102" viewBox="0 0 104 104" className="shrink-0 -rotate-90" aria-hidden="true">
                <circle cx="52" cy="52" r={scoreRadius} fill="none" stroke="#FFD6E0" strokeWidth="10" />
                <circle
                  cx="52"
                  cy="52"
                  r={scoreRadius}
                  fill="none"
                  stroke="#E86A92"
                  strokeWidth="10"
                  strokeDasharray={`${scoreDash} ${scoreCircumference}`}
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-[#4A2F27]/10 text-xs text-[#6A4A40] space-y-1.5">
              <div className="font-semibold text-[#4A2F27]">
                Formula: Yield (40) + 5-Yr Growth (30) + Connectivity (30)
              </div>
              <div className="tabular-nums text-[#7A564B]">
                Yield {property.yieldPoints}/40 + Growth {property.growthPoints}/30 + Connectivity{' '}
                {property.connectivityScore}/30 ={' '}
                <span className="font-semibold text-[#E86A92]">
                  {property.investmentScore}/100
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Cash-Flow & EMI Explorer */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#4A2F27] flex items-center gap-2">
                <Wallet className="w-5 h-5 text-[#E86A92]" />
                <span>Interactive Cash-Flow &amp; EMI Explorer</span>
              </h2>
              <p className="text-xs text-[#7A564B] mt-0.5">
                Illustrative sample math · Adjust down payment &amp; tenure at {annualRate}% p.a. sample rate
              </p>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-[#FFF3C4] text-xs font-semibold text-[#4A2F27] tabular-nums self-start">
              Net Yield (after 8% upkeep): {netYieldAfterUpkeep}%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="rounded-2xl bg-white/80 border border-[#4A2F27]/10 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#4A2F27] mb-2.5">
                <label htmlFor="emi-downpayment-range">Down Payment</label>
                <span className="text-[#E86A92] tabular-nums">
                  {downPaymentPct}% ({formatINRCompact(downPaymentAmount)})
                </span>
              </div>
              <input
                id="emi-downpayment-range"
                type="range"
                min={15}
                max={50}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="jaipur-range w-full cursor-pointer"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#7A564B] tabular-nums">
                <span>15%</span>
                <span>35%</span>
                <span>50%</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 border border-[#4A2F27]/10 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#4A2F27] mb-2.5">
                <label htmlFor="emi-tenure-range">Loan Tenure</label>
                <span className="text-[#E86A92] tabular-nums">{tenureYears} Years</span>
              </div>
              <input
                id="emi-tenure-range"
                type="range"
                min={10}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="jaipur-range w-full cursor-pointer"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#7A564B] tabular-nums">
                <span>10 yrs</span>
                <span>20 yrs</span>
                <span>30 yrs</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-full bg-gradient-to-b from-[#FFF3C4]/65 to-white border border-[#4A2F27]/8 px-4 py-3 text-center">
              <div className="text-[11px] text-[#7A564B]">Loan Amount</div>
              <div className="text-sm sm:text-base font-semibold text-[#4A2F27] tabular-nums">
                {formatINRCompact(loanAmount)}
              </div>
            </div>
            <div className="rounded-full bg-gradient-to-b from-[#FFD6E0]/60 to-white border border-[#4A2F27]/8 px-4 py-3 text-center">
              <div className="text-[11px] text-[#7A564B]">Est. Monthly EMI</div>
              <div className="text-sm sm:text-base font-semibold text-[#E86A92] tabular-nums">
                {formatINRExact(estimatedEmi)}
              </div>
            </div>
            <div className="rounded-full bg-gradient-to-b from-[#FFF3C4]/65 to-[#FFD6E0]/50 border border-[#E86A92]/20 px-4 py-3 text-center">
              <div className="text-[11px] text-[#7A564B]">Rent Covers EMI</div>
              <div className="text-sm sm:text-base font-semibold text-[#4A2F27] tabular-nums">
                {rentCoveragePct}%
              </div>
            </div>
            <div className="rounded-full bg-white border border-[#4A2F27]/8 px-4 py-3 text-center">
              <div className="text-[11px] text-[#7A564B]">Monthly Gap</div>
              <div className="text-sm sm:text-base font-semibold text-[#4A2F27] tabular-nums">
                {estimatedEmi > property.monthlyRent
                  ? `-${formatINRExact(estimatedEmi - property.monthlyRent)}`
                  : `+${formatINRExact(property.monthlyRent - estimatedEmi)}`}
              </div>
            </div>
          </div>
        </div>

        {/* 5-Year Price Trend Chart */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#4A2F27]">
                5-Year Price Trend (₹ / sq ft)
              </h2>
              <p className="text-xs text-[#7A564B]">
                {SAMPLE_DATA_LABEL} · Historical trajectory from 2022 to 2026
              </p>
            </div>
            <div className="px-3.5 py-1 rounded-full bg-[#FFD6E0]/75 text-xs font-semibold text-[#4A2F27] tabular-nums self-start">
              5-Yr CAGR: +{property.trend5YrCagr}% / yr
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={property.priceHistory}
                margin={{ top: 10, right: 16, left: 4, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="reportPastelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E86A92" stopOpacity={0.34} />
                    <stop offset="95%" stopColor="#FFF3C4" stopOpacity={0.08} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEDFD6" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#7A564B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={['dataMin - 400', 'dataMax + 300']}
                  tickFormatter={(val: number) => `₹${val.toLocaleString('en-IN')}`}
                  tick={{ fill: '#7A564B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={74}
                />
                <Tooltip
                  formatter={(value: unknown) => [
                    `₹${Number(value).toLocaleString('en-IN')} / sq ft`,
                    'Rate (Sample)',
                  ]}
                  contentStyle={{
                    backgroundColor: '#FFFBF0',
                    border: '1px solid rgba(232,106,146,0.35)',
                    borderRadius: '16px',
                    fontSize: '12px',
                    color: '#4A2F27',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="pricePerSqFt"
                  stroke="#E86A92"
                  strokeWidth={2.8}
                  fill="url(#reportPastelGrad)"
                  activeDot={{ r: 5.5, fill: '#E86A92', stroke: '#FFFBF0', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
          <h2 className="text-lg sm:text-xl font-semibold text-[#4A2F27] mb-4">Nearby Amenities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {property.amenities.map((amenity) => (
              <div
                key={amenity.name}
                className="py-2.5 border-b border-[#4A2F27]/10 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-medium text-[#4A2F27]">{amenity.name}</div>
                  <div className="text-xs text-[#7A564B]">{amenity.category}</div>
                </div>
                <div className="px-3 py-1 rounded-full bg-[#FFF3C4] text-xs font-semibold text-[#4A2F27] tabular-nums shrink-0">
                  {amenity.distance}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pros & Risks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-[#4A2F27] mb-3.5 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0B6B4F]" />
              <span>Investment Strengths</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#6A4A40] leading-relaxed">
              {property.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E86A92] shrink-0" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-[#4A2F27] mb-3.5 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D97706]" />
              <span>Key Risks to Watch</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#6A4A40] leading-relaxed">
              {property.risks.map((risk) => (
                <li key={risk} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
