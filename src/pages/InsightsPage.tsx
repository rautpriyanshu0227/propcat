import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, TrendingUp, Gauge, Sparkles } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  PieChart,
  Pie,
  ScatterChart,
  Scatter,
  ZAxis,
  Legend,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  JAIPUR_LOCALITIES,
  PROPERTIES,
  PROPERTY_TYPES,
  SAMPLE_DATA_LABEL,
  formatINRCompact,
  formatINRExact,
  getLocalitySnapshots,
  type JaipurLocality,
} from '../data/properties';
import { useInView } from '../utils/useInView';
import { JaipurSkylineScene, LocalityYieldMarquee } from '../components/JaipurSkylineScene';

const LOCALITY_LINE_COLORS: Record<JaipurLocality, string> = {
  'Vaishali Nagar': '#E86A92',
  Mansarovar: '#0B6B4F',
  Jagatpura: '#D97706',
  'Malviya Nagar': '#7C3AED',
  'Tonk Road': '#4A2F27',
  'C-Scheme': '#BE185D',
  'Bani Park': '#0284C7',
  Sodala: '#059669',
  'Ajmer Road': '#EA580C',
  Sitapura: '#9333EA',
};

const DONUT_COLORS = ['#E86A92', '#F4A261', '#0B6B4F', '#8B5CF6', '#D97706'];

interface MapPinConfig {
  locality: JaipurLocality;
  x: number;
  y: number;
  corridorTag: string;
  note: string;
}

const JAIPUR_MAP_PINS: MapPinConfig[] = [
  {
    locality: 'Bani Park',
    x: 245,
    y: 92,
    corridorTag: 'Central Heritage · Collectorate Circle',
    note: 'Leafy avenue pocket close to Jaipur Junction & Sindhi Camp Metro.',
  },
  {
    locality: 'Vaishali Nagar',
    x: 112,
    y: 122,
    corridorTag: 'West Jaipur · Amrapali & Gandhi Path',
    note: 'Family residential anchor with steady low-rise resale liquidity.',
  },
  {
    locality: 'Ajmer Road',
    x: 68,
    y: 196,
    corridorTag: 'Expressway West · Bhankrota & SEZ',
    note: 'Value plots, villas & compact apartments along Delhi–Ajmer corridor.',
  },
  {
    locality: 'Sodala',
    x: 204,
    y: 146,
    corridorTag: 'Central-West · Vivek Vihar Metro',
    note: 'Elevated-road & metro connectivity powering steady 2–3 BHK leasing.',
  },
  {
    locality: 'C-Scheme',
    x: 294,
    y: 126,
    corridorTag: 'Prime Heart · Ashok Marg & Statue Circle',
    note: 'Jaipur’s marquee luxury address with scarcity-protected resale.',
  },
  {
    locality: 'Mansarovar',
    x: 174,
    y: 222,
    corridorTag: 'South-West · Metro Terminal Belt',
    note: 'Accessible ticket sizes paired with strong metro tenant absorption.',
  },
  {
    locality: 'Malviya Nagar',
    x: 378,
    y: 158,
    corridorTag: 'Central-South · JLN Marg & WTP',
    note: 'Blue-chip connectivity hub adjacent to World Trade Park and MNIT.',
  },
  {
    locality: 'Tonk Road',
    x: 312,
    y: 236,
    corridorTag: 'Airport – Durgapura Spine',
    note: 'Strong gross rental yield driven by airport and commercial offices.',
  },
  {
    locality: 'Jagatpura',
    x: 472,
    y: 196,
    corridorTag: 'East Growth Corridor · Mahal Road',
    note: 'Expanding villa and university belt with brisk 5-year appreciation.',
  },
  {
    locality: 'Sitapura',
    x: 376,
    y: 288,
    corridorTag: 'South Industrial & IT Park Spine',
    note: 'Top gross rental yields led by EPIP workforce & student demand.',
  },
];

export function InsightsPage() {
  const navigate = useNavigate();
  const snapshots = useMemo(() => getLocalitySnapshots(PROPERTIES), []);
  const sortedByYield = useMemo(
    () => [...snapshots].sort((a, b) => b.avgYield - a.avgYield),
    [snapshots]
  );

  const [selectedLocality, setSelectedLocality] = useState<JaipurLocality>('Sitapura');

  const { ref: barRef, inView: barInView } = useInView(0.15);
  const { ref: gaugeRef, inView: gaugeInView } = useInView(0.15);
  const { ref: donutRef, inView: donutInView } = useInView(0.15);

  const avgPortfolioYield = useMemo(() => {
    const total = PROPERTIES.reduce((sum, p) => sum + p.rentalYield, 0);
    return Number((total / PROPERTIES.length).toFixed(2));
  }, []);

  const peakYieldProperty = useMemo(
    () => [...PROPERTIES].sort((a, b) => b.rentalYield - a.rentalYield)[0],
    []
  );

  const typeMixData = useMemo(
    () =>
      PROPERTY_TYPES.map((type) => ({
        name: type,
        value: PROPERTIES.filter((p) => p.propertyType === type).length,
      })),
    []
  );

  const budgetTierData = useMemo(
    () => [
      {
        name: '₹15L – ₹60L',
        value: PROPERTIES.filter((p) => p.price <= 6000000).length,
      },
      {
        name: '₹60L – ₹1.8Cr',
        value: PROPERTIES.filter((p) => p.price > 6000000 && p.price <= 18000000).length,
      },
      {
        name: '₹1.8Cr – ₹6Cr',
        value: PROPERTIES.filter((p) => p.price > 18000000).length,
      },
    ],
    []
  );

  const localityTrendData = useMemo(() => {
    const years = PROPERTIES[0]?.priceHistory.map((pt) => pt.year) ?? [];
    return years.map((year, idx) => {
      const row: Record<string, string | number> = { year };
      for (const locality of JAIPUR_LOCALITIES) {
        const matches = PROPERTIES.filter((p) => p.locality === locality);
        const avg = Math.round(
          matches.reduce((sum, p) => sum + (p.priceHistory[idx]?.pricePerSqFt ?? 0), 0) /
            matches.length
        );
        row[locality] = avg;
      }
      return row;
    });
  }, []);

  const scatterGroups = useMemo(
    () =>
      PROPERTY_TYPES.map((type, idx) => ({
        type,
        color: DONUT_COLORS[idx % DONUT_COLORS.length],
        points: PROPERTIES.filter((p) => p.propertyType === type).map((p) => ({
          id: p.id,
          title: p.title,
          locality: p.locality,
          propertyType: p.propertyType,
          price: p.price,
          priceLakhs: Number((p.price / 100000).toFixed(1)),
          rentalYield: p.rentalYield,
          score: p.investmentScore,
        })),
      })),
    []
  );

  const selectedSnapshot =
    snapshots.find((s) => s.locality === selectedLocality) ?? snapshots[0];
  const selectedPin =
    JAIPUR_MAP_PINS.find((p) => p.locality === selectedLocality) ?? JAIPUR_MAP_PINS[0];

  const radius = 86;
  const arcLength = Math.PI * radius;
  const maxGaugeYield = 7;
  const meanOffset = gaugeInView
    ? arcLength * (1 - Math.min(1, avgPortfolioYield / maxGaugeYield))
    : arcLength;
  const peakOffset = gaugeInView
    ? arcLength * (1 - Math.min(1, peakYieldProperty.rentalYield / maxGaugeYield))
    : arcLength;

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Header + Maximalist Jaipur Skyline Banner */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#4A2F27]/12">
            <div>
              <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
                Market Intelligence <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
              </p>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#4A2F27]">
                <span className="proper-j">J</span>aipur Market Insights
              </h1>
            </div>
            <p className="text-sm text-[#6A4A40] max-w-md leading-relaxed">
              Live analytics across <span className="proper-j">J</span>aipur’s residential
              corridors, property formats, and budgets from ₹15L to ₹6Cr.
            </p>
          </div>

          <JaipurSkylineScene variant="insights" />
          <LocalityYieldMarquee />
        </div>

        {/* Row 1: Sweeping Donut Charts + Radial Yield Gauges */}
        <div ref={donutRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Donut 1: Property Types */}
          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#E86A92]">Portfolio Composition</span>
              <h2 className="mt-1 text-lg font-semibold text-[#4A2F27]">
                Listings by Property Type
              </h2>
            </div>

            <div className="h-[210px] w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={typeMixData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={3}
                    isAnimationActive={donutInView}
                    animationDuration={900}
                  >
                    {typeMixData.map((entry, idx) => (
                      <Cell key={entry.name} fill={DONUT_COLORS[idx % DONUT_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: unknown) => [`${val} listings`, 'Count']}
                    contentStyle={{
                      backgroundColor: '#FFFBF0',
                      border: '1px solid rgba(232,106,146,0.35)',
                      borderRadius: '14px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Donut 2: Budget Tiers */}
          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#E86A92]">Ticket Spread (₹15L–₹6Cr)</span>
              <h2 className="mt-1 text-lg font-semibold text-[#4A2F27]">
                Listings by Budget Band
              </h2>
            </div>

            <div className="h-[210px] w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={budgetTierData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={4}
                    isAnimationActive={donutInView}
                    animationDuration={950}
                  >
                    {budgetTierData.map((entry, idx) => (
                      <Cell key={entry.name} fill={DONUT_COLORS[idx % DONUT_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: unknown) => [`${val} listings`, 'Count']}
                    contentStyle={{
                      backgroundColor: '#FFFBF0',
                      border: '1px solid rgba(232,106,146,0.35)',
                      borderRadius: '14px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Radial Yield Gauges */}
          <div
            ref={gaugeRef}
            className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-[#E86A92]">Radial Yield Gauges</span>
                <h2 className="mt-1 text-lg font-semibold text-[#4A2F27]">
                  Mean vs Peak Yield
                </h2>
              </div>
              <Gauge className="w-5 h-5 text-[#E86A92]" />
            </div>

            <div className="my-2 flex flex-col items-center">
              <svg
                viewBox="0 0 220 132"
                className="w-full max-w-[220px] overflow-visible"
                role="img"
                aria-label={`Mean portfolio yield is ${avgPortfolioYield} percent and peak listing yield is ${peakYieldProperty.rentalYield} percent`}
              >
                <defs>
                  <linearGradient id="raniGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F4A261" />
                    <stop offset="100%" stopColor="#E86A92" />
                  </linearGradient>
                </defs>

                {/* Peak outer track & arc */}
                <path
                  d="M 24 110 A 86 86 0 0 1 196 110"
                  fill="none"
                  stroke="#FFD6E0"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 24 110 A 86 86 0 0 1 196 110"
                  fill="none"
                  stroke="url(#raniGaugeGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={arcLength}
                  strokeDashoffset={peakOffset}
                  className="yield-gauge-arc"
                />

                {/* Mean inner arc */}
                <path
                  d="M 24 110 A 86 86 0 0 1 196 110"
                  fill="none"
                  stroke="#0B6B4F"
                  strokeOpacity="0.85"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={arcLength}
                  strokeDashoffset={meanOffset}
                  className="yield-gauge-arc"
                />

                <text
                  x="110"
                  y="84"
                  textAnchor="middle"
                  className="font-display tabular-nums"
                  fontSize="28"
                  fontWeight="600"
                  fill="#4A2F27"
                >
                  {avgPortfolioYield}%
                </text>
                <text x="110" y="103" textAnchor="middle" fontSize="11" fill="#7A564B">
                  Mean · Peak {peakYieldProperty.rentalYield}%
                </text>
              </svg>
            </div>

            <div className="pt-3 border-t border-[#4A2F27]/10 text-xs flex items-center justify-between">
              <span className="text-[#7A564B]">Leader: {peakYieldProperty.locality}</span>
              <span className="font-semibold text-[#E86A92] tabular-nums">
                {peakYieldProperty.rentalYield}%
              </span>
            </div>
          </div>
        </div>

        {/* Row 2: Locality Yield Bar Chart */}
        <div
          ref={barRef}
          className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#4A2F27]">
                Average Gross Rental Yield by Locality (%)
              </h2>
              <p className="text-xs text-[#7A564B]">
                {SAMPLE_DATA_LABEL} · Computed across <span className="proper-j">J</span>aipur’s active residential corridors
              </p>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-[#FFD6E0]/75 text-xs font-semibold text-[#4A2F27] tabular-nums self-start">
              Top Locality: {sortedByYield[0].locality} ({sortedByYield[0].avgYield}%)
            </span>
          </div>

          <div className="h-[310px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sortedByYield}
                margin={{ top: 10, right: 16, left: -6, bottom: 26 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EEDFD6" vertical={false} />
                <XAxis
                  dataKey="locality"
                  tick={{ fill: '#4A2F27', fontSize: 11, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                  height={54}
                />
                <YAxis
                  domain={[0, 7]}
                  tickFormatter={(val: number) => `${val}%`}
                  tick={{ fill: '#7A564B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255, 214, 224, 0.38)' }}
                  formatter={(value: unknown) => [`${value}%`, 'Avg Gross Yield (Sample)']}
                  contentStyle={{
                    backgroundColor: '#FFFBF0',
                    border: '1px solid rgba(232,106,146,0.35)',
                    borderRadius: '14px',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="avgYield"
                  radius={[12, 12, 0, 0]}
                  maxBarSize={44}
                  isAnimationActive={barInView}
                  animationDuration={850}
                >
                  {sortedByYield.map((entry, index) => (
                    <Cell
                      key={entry.locality}
                      fill={
                        entry.locality === selectedLocality
                          ? '#E86A92'
                          : index === 0
                            ? '#D6557F'
                            : '#F4A261'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 3: 5-Year Locality Price Trends */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#4A2F27] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#E86A92]" />
                <span>Locality Price Trends (2022–2026 ₹ / sq ft)</span>
              </h2>
              <p className="text-xs text-[#7A564B] mt-0.5">
                {SAMPLE_DATA_LABEL} · Average capital rate per sq ft across <span className="proper-j">J</span>aipur corridors
              </p>
            </div>
          </div>

          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={localityTrendData}
                margin={{ top: 10, right: 18, left: 6, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EEDFD6" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#4A2F27', fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[2200, 11000]}
                  tickFormatter={(val: number) => `₹${val.toLocaleString('en-IN')}`}
                  tick={{ fill: '#7A564B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={76}
                />
                <Tooltip
                  formatter={(value: unknown, name: unknown) => [
                    `₹${Number(value).toLocaleString('en-IN')} / sq ft`,
                    String(name),
                  ]}
                  contentStyle={{
                    backgroundColor: '#FFFBF0',
                    border: '1px solid rgba(232,106,146,0.35)',
                    borderRadius: '14px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                {JAIPUR_LOCALITIES.map((locality) => (
                  <Line
                    key={locality}
                    type="monotone"
                    dataKey={locality}
                    stroke={LOCALITY_LINE_COLORS[locality]}
                    strokeWidth={locality === selectedLocality ? 3.2 : 1.9}
                    dot={{ r: 3, strokeWidth: 1.4, fill: '#FFFBF0' }}
                    activeDot={{ r: 5.5 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 3b: Interactive Price vs. Yield Opportunity Matrix */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#4A2F27] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E86A92]" />
                <span>Price vs. Rental Yield Opportunity Matrix</span>
              </h2>
              <p className="text-xs text-[#7A564B] mt-0.5">
                {SAMPLE_DATA_LABEL} · Bubble size reflects Investment Score. Click any property dot to open its report
              </p>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-[#FFF3C4] text-xs font-semibold text-[#4A2F27] self-start">
              Interactive Scatter Matrix
            </span>
          </div>

          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 14, right: 20, bottom: 10, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEDFD6" />
                <XAxis
                  type="number"
                  dataKey="priceLakhs"
                  name="Price"
                  domain={[0, 620]}
                  tickFormatter={(val: number) =>
                    val >= 100 ? `₹${(val / 100).toFixed(1)}Cr` : `₹${val}L`
                  }
                  tick={{ fill: '#7A564B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="number"
                  dataKey="rentalYield"
                  name="Gross Yield"
                  domain={[2.8, 7.2]}
                  tickFormatter={(val: number) => `${val}%`}
                  tick={{ fill: '#7A564B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={52}
                />
                <ZAxis type="number" dataKey="score" range={[70, 260]} name="Score" />
                <Tooltip
                  cursor={{ strokeDasharray: '4 4', stroke: '#E86A92' }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const item = payload[0]?.payload as {
                      title: string;
                      locality: string;
                      propertyType: string;
                      price: number;
                      rentalYield: number;
                      score: number;
                    };
                    if (!item) return null;
                    return (
                      <div className="rounded-2xl bg-[#FFFBF0] border border-[#E86A92]/40 px-3.5 py-2.5 shadow-md text-xs text-[#4A2F27] space-y-1">
                        <div className="font-semibold text-[#4A2F27]">{item.title}</div>
                        <div className="text-[#7A564B]">
                          {item.locality} · {item.propertyType}
                        </div>
                        <div className="tabular-nums font-medium">
                          {formatINRCompact(item.price)} ·{' '}
                          <span className="text-[#E86A92] font-semibold">{item.rentalYield}% yield</span> ·{' '}
                          Score {item.score}/100
                        </div>
                        <div className="text-[11px] font-semibold text-[#E86A92]">
                          Click dot to open report →
                        </div>
                      </div>
                    );
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                {scatterGroups.map((group) => (
                  <Scatter
                    key={group.type}
                    name={group.type}
                    data={group.points}
                    fill={group.color}
                    fillOpacity={0.85}
                    stroke="#FFFBF0"
                    strokeWidth={1.5}
                    className="cursor-pointer"
                    onClick={(point: { payload?: { id?: string }; id?: string }) => {
                      const targetId = point?.payload?.id ?? point?.id;
                      if (targetId) {
                        navigate(`/property/${targetId}`);
                      }
                    }}
                  />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 4: Schematic Jaipur Pin Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-[#4A2F27]">
                  <span className="proper-j">J</span>aipur Corridor Pin Map
                </h2>
                <p className="text-xs text-[#7A564B]">
                  Click any corridor pin to inspect its sample benchmark summary
                </p>
              </div>
              <span className="text-[11px] font-medium text-[#7A564B]">Schematic Map</span>
            </div>

            <div className="relative rounded-3xl border border-[#4A2F27]/10 bg-gradient-to-br from-[#FFF3C4]/65 via-[#FFFBF0] to-[#FFD6E0]/65 overflow-hidden">
              <svg
                viewBox="0 0 560 330"
                className="w-full h-auto block"
                role="img"
                aria-label="Schematic Jaipur corridor map with clickable locality pins"
              >
                <path
                  d="M0 64 Q150 28 310 52 T560 36 L560 0 L0 0 Z"
                  fill="#E86A92"
                  fillOpacity="0.14"
                />
                <circle cx="304" cy="54" r="28" fill="#FFD6E0" fillOpacity="0.85" />
                <text x="304" y="58" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#4A2F27">
                  Walled Pink City
                </text>

                <path
                  d="M44 188 Q186 116 320 144 T512 198"
                  fill="none"
                  stroke="#E86A92"
                  strokeOpacity="0.32"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M286 72 L366 312"
                  fill="none"
                  stroke="#F4A261"
                  strokeOpacity="0.65"
                  strokeWidth="3"
                />
                <path
                  d="M72 222 Q220 198 378 156 T508 112"
                  fill="none"
                  stroke="#4A2F27"
                  strokeOpacity="0.14"
                  strokeWidth="2"
                />

                {JAIPUR_MAP_PINS.map((pin) => {
                  const active = pin.locality === selectedLocality;
                  return (
                    <g
                      key={pin.locality}
                      transform={`translate(${pin.x}, ${pin.y})`}
                      onClick={() => setSelectedLocality(pin.locality)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${pin.locality}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLocality(pin.locality);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {active && (
                        <circle cx="0" cy="0" r="20" fill="#E86A92" fillOpacity="0.22" />
                      )}
                      <circle
                        cx="0"
                        cy="0"
                        r={active ? 10 : 7.5}
                        fill={active ? '#E86A92' : '#FFFBF0'}
                        stroke="#4A2F27"
                        strokeWidth={active ? 2.5 : 1.6}
                      />
                      <g transform="translate(0, -16)">
                        <rect
                          x="-48"
                          y="-14"
                          width="96"
                          height="18"
                          rx="9"
                          fill={active ? '#E86A92' : '#FFFBF0'}
                          stroke={active ? '#E86A92' : 'rgba(74,47,39,0.18)'}
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="-2"
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="600"
                          fill={active ? '#FFFFFF' : '#4A2F27'}
                        >
                          {pin.locality}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Locality Summary Card */}
          <div className="lg:col-span-5 bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E86A92]">
                <MapPin className="w-4 h-4" />
                <span>{selectedPin.corridorTag}</span>
              </div>

              <h3 className="mt-2 text-2xl font-semibold text-[#4A2F27]">
                {selectedSnapshot.locality}
              </h3>

              <p className="mt-2 text-sm text-[#6A4A40] leading-relaxed">{selectedPin.note}</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-full bg-[#FFF3C4]/65 border border-[#4A2F27]/8 p-3.5 text-center">
                  <div className="text-[11px] font-medium text-[#7A564B]">Avg Gross Yield</div>
                  <div className="mt-0.5 text-lg font-semibold text-[#E86A92] tabular-nums">
                    {selectedSnapshot.avgYield}%
                  </div>
                </div>
                <div className="rounded-full bg-[#FFD6E0]/55 border border-[#4A2F27]/8 p-3.5 text-center">
                  <div className="text-[11px] font-medium text-[#7A564B]">Avg Rate / sq ft</div>
                  <div className="mt-0.5 text-lg font-semibold text-[#4A2F27] tabular-nums">
                    ₹{selectedSnapshot.avgPricePerSqFt.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="rounded-full bg-white border border-[#4A2F27]/8 p-3.5 text-center">
                  <div className="text-[11px] font-medium text-[#7A564B]">Avg Monthly Rent</div>
                  <div className="mt-0.5 text-base font-semibold text-[#4A2F27] tabular-nums">
                    {formatINRExact(selectedSnapshot.avgMonthlyRent)}
                  </div>
                </div>
                <div className="rounded-full bg-white border border-[#4A2F27]/8 p-3.5 text-center">
                  <div className="text-[11px] font-medium text-[#7A564B]">Avg Score</div>
                  <div className="mt-0.5 text-base font-semibold text-[#4A2F27] tabular-nums">
                    {selectedSnapshot.avgScore} / 100
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#4A2F27]/10 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {JAIPUR_LOCALITIES.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setSelectedLocality(loc)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                      loc === selectedLocality
                        ? 'bg-[#E86A92] text-white'
                        : 'bg-white text-[#7A564B] hover:text-[#4A2F27] border border-[#4A2F27]/10'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>

              <Link
                to={`/explore?locality=${encodeURIComponent(selectedSnapshot.locality)}`}
                className="btn-happy w-full px-5 py-2.5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <span>Explore {selectedSnapshot.locality} Homes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
