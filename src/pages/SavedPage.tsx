import { Link } from 'react-router-dom';
import { ArrowRight, Trash2 } from 'lucide-react';
import { PROPERTIES, SAMPLE_DATA_LABEL } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { SleepyCatEmptyState } from '../components/SleepyCatEmptyState';

interface SavedPageProps {
  savedIds: string[];
  compareIds: [string, string];
  onToggleSave: (id: string, origin?: { x: number; y: number }) => void;
  onAddToCompare: (id: string) => void;
  onClearSaved: () => void;
}

export function SavedPage({
  savedIds,
  compareIds,
  onToggleSave,
  onAddToCompare,
  onClearSaved,
}: SavedPageProps) {
  const savedProperties = PROPERTIES.filter((prop) => savedIds.includes(prop.id));

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#4A2F27]/12">
          <div>
            <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
              Your Browser Shortlist <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#4A2F27]">
              Saved <span className="proper-j">J</span>aipur Properties
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-[#FFFBF0] border border-[#4A2F27]/10 text-xs font-semibold text-[#7A564B] tabular-nums">
              {savedProperties.length}{' '}
              {savedProperties.length === 1 ? 'property saved' : 'properties saved'}
            </span>
            {savedProperties.length > 0 && (
              <button
                type="button"
                onClick={onClearSaved}
                className="h-10 px-4 rounded-full bg-[#FFFBF0] border border-[#4A2F27]/15 hover:bg-[#FFD6E0]/55 text-xs font-semibold text-[#4A2F27] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5 text-[#E86A92]" />
                <span>Clear all</span>
              </button>
            )}
          </div>
        </div>

        {savedProperties.length === 0 ? (
          <div className="mt-10 bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/12 shadow-sm p-12 sm:p-16 text-center">
            <SleepyCatEmptyState />
            <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-[#4A2F27]">
              Your shortlist is resting quietly
            </h2>
            <p className="mt-2.5 text-sm text-[#7A564B] max-w-md mx-auto leading-relaxed">
              Tap the heart icon on any <span className="proper-j">J</span>aipur home to save it in
              your browser shortlist and trigger a celebratory paw burst.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/explore"
                className="btn-happy px-6 py-2.5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/insights"
                className="px-6 py-2.5 rounded-full bg-white hover:bg-[#FFF3C4]/65 border border-[#4A2F27]/12 text-sm font-semibold text-[#4A2F27] transition-colors"
              >
                View Market Insights
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map((property, idx) => (
              <PropertyCard
                key={property.id}
                property={property}
                revealIndex={idx}
                isSaved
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
