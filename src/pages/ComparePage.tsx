import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ArrowLeftRight } from 'lucide-react';
import {
  PROPERTIES,
  SAMPLE_DATA_LABEL,
  formatINRCompact,
  formatINRExact,
  type PropertyMetrics,
} from '../data/properties';

interface ComparePageProps {
  compareIds: [string, string];
  onChangeCompareId: (slot: 0 | 1, propertyId: string) => void;
}

export function ComparePage({ compareIds, onChangeCompareId }: ComparePageProps) {
  const left = PROPERTIES.find((p) => p.id === compareIds[0]) ?? PROPERTIES[0];
  const right = PROPERTIES.find((p) => p.id === compareIds[1]) ?? PROPERTIES[10] ?? PROPERTIES[1];

  const rows: Array<{
    label: string;
    leftValue: string;
    rightValue: string;
    better?: 'left' | 'right' | 'tie';
  }> = [
    {
      label: 'Locality & Configuration',
      leftValue: `${left.locality} · ${left.bhk} BHK`,
      rightValue: `${right.locality} · ${right.bhk} BHK`,
    },
    {
      label: 'Property Format',
      leftValue: left.propertyType,
      rightValue: right.propertyType,
    },
    {
      label: 'Asking Valuation',
      leftValue: formatINRCompact(left.price),
      rightValue: formatINRCompact(right.price),
      better: left.price === right.price ? 'tie' : left.price < right.price ? 'left' : 'right',
    },
    {
      label: 'Super Area',
      leftValue: `${left.areaSqFt.toLocaleString('en-IN')} sq ft`,
      rightValue: `${right.areaSqFt.toLocaleString('en-IN')} sq ft`,
      better:
        left.areaSqFt === right.areaSqFt ? 'tie' : left.areaSqFt > right.areaSqFt ? 'left' : 'right',
    },
    {
      label: 'Rate / sq ft',
      leftValue: `₹${left.pricePerSqFt.toLocaleString('en-IN')}`,
      rightValue: `₹${right.pricePerSqFt.toLocaleString('en-IN')}`,
      better:
        left.pricePerSqFt === right.pricePerSqFt
          ? 'tie'
          : left.pricePerSqFt < right.pricePerSqFt
            ? 'left'
            : 'right',
    },
    {
      label: 'Est. Monthly Rent',
      leftValue: formatINRExact(left.monthlyRent),
      rightValue: formatINRExact(right.monthlyRent),
      better:
        left.monthlyRent === right.monthlyRent
          ? 'tie'
          : left.monthlyRent > right.monthlyRent
            ? 'left'
            : 'right',
    },
    {
      label: 'Gross Rental Yield',
      leftValue: `${left.rentalYield}%`,
      rightValue: `${right.rentalYield}%`,
      better:
        left.rentalYield === right.rentalYield
          ? 'tie'
          : left.rentalYield > right.rentalYield
            ? 'left'
            : 'right',
    },
    {
      label: '5-Year Growth (CAGR)',
      leftValue: `${left.trend5YrCagr}%`,
      rightValue: `${right.trend5YrCagr}%`,
      better:
        left.trend5YrCagr === right.trend5YrCagr
          ? 'tie'
          : left.trend5YrCagr > right.trend5YrCagr
            ? 'left'
            : 'right',
    },
    {
      label: 'PropCat Investment Score',
      leftValue: `${left.investmentScore} / 100`,
      rightValue: `${right.investmentScore} / 100`,
      better:
        left.investmentScore === right.investmentScore
          ? 'tie'
          : left.investmentScore > right.investmentScore
            ? 'left'
            : 'right',
    },
  ];

  const handleSwap = () => {
    const first = left.id;
    const second = right.id;
    onChangeCompareId(0, second);
    onChangeCompareId(1, first);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#4A2F27]/12">
          <div>
            <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
              Side-by-Side Comparison <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#4A2F27]">
              Compare Any Two <span className="proper-j">J</span>aipur Homes
            </h1>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            className="btn-happy h-10 px-5 rounded-full bg-[#FFFBF0] border border-[#4A2F27]/15 hover:bg-[#FFD6E0]/55 text-xs font-semibold text-[#4A2F27] inline-flex items-center gap-1.5 cursor-pointer self-start"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#E86A92]" />
            <span>Swap Selection</span>
          </button>
        </div>

        {/* Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(
            [
              { slot: 0 as const, prop: left, label: 'Property A' },
              { slot: 1 as const, prop: right, label: 'Property B' },
            ] as Array<{ slot: 0 | 1; prop: PropertyMetrics; label: string }>
          ).map(({ slot, prop, label }) => (
            <div
              key={label}
              className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-5 sm:p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor={`compare-select-${slot}`}
                  className="block text-xs font-semibold text-[#E86A92] mb-2"
                >
                  {label}
                </label>
                <select
                  id={`compare-select-${slot}`}
                  value={prop.id}
                  onChange={(e) => onChangeCompareId(slot, e.target.value)}
                  className="w-full h-11 px-4 rounded-full bg-white border border-[#4A2F27]/14 text-sm font-medium text-[#4A2F27] focus:outline-none focus:ring-2 focus:ring-[#E86A92]"
                >
                  {PROPERTIES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title} ({item.locality} · {item.propertyType} · {formatINRCompact(item.price)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <img
                  src={prop.imageUrl}
                  alt={prop.title}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full object-cover shrink-0 bg-[#FFE6DF] border border-[#E86A92]/30"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-[#7A564B] truncate">
                    {prop.microLocation}
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-[#4A2F27] truncate">
                    {prop.title}
                  </div>
                  <Link
                    to={`/property/${prop.id}`}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#E86A92] hover:underline"
                  >
                    <span>Open intelligence report</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#4A2F27]/10 bg-gradient-to-r from-[#FFF3C4]/70 to-[#FFD6E0]/70">
                  <th className="py-4 px-5 text-xs font-semibold text-[#7A564B] w-[32%]">
                    Investment Metric
                  </th>
                  <th className="py-4 px-5 text-sm font-semibold text-[#4A2F27] w-[34%]">
                    {left.title}
                  </th>
                  <th className="py-4 px-5 text-sm font-semibold text-[#4A2F27] w-[34%]">
                    {right.title}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b last:border-b-0 border-[#4A2F27]/8 hover:bg-[#FFF3C4]/30 transition-colors"
                  >
                    <td className="py-4 px-5 text-xs sm:text-sm font-medium text-[#7A564B]">
                      {row.label}
                    </td>

                    <td className="py-4 px-5 text-sm tabular-nums">
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          row.better === 'left'
                            ? 'font-semibold text-[#E86A92]'
                            : 'font-medium text-[#4A2F27]'
                        }`}
                      >
                        <span>{row.leftValue}</span>
                        {row.better === 'left' && (
                          <span className="inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-[#FFD6E0] text-[#4A2F27] text-[11px] font-semibold">
                            <Check className="w-3 h-3 text-[#E86A92]" /> Advantage
                          </span>
                        )}
                      </span>
                    </td>

                    <td className="py-4 px-5 text-sm tabular-nums">
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          row.better === 'right'
                            ? 'font-semibold text-[#E86A92]'
                            : 'font-medium text-[#4A2F27]'
                        }`}
                      >
                        <span>{row.rightValue}</span>
                        {row.better === 'right' && (
                          <span className="inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-[#FFD6E0] text-[#4A2F27] text-[11px] font-semibold">
                            <Check className="w-3 h-3 text-[#E86A92]" /> Advantage
                          </span>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
