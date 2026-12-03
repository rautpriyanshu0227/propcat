import { useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowUpRight, GitCompareArrows, Building2 } from 'lucide-react';
import {
  formatINRCompact,
  formatINRExact,
  type PropertyMetrics,
} from '../data/properties';
import { useInView } from '../utils/useInView';

interface PropertyCardProps {
  property: PropertyMetrics;
  isSaved: boolean;
  isInCompare: boolean;
  revealIndex?: number;
  onToggleSave: (id: string, origin?: { x: number; y: number }) => void;
  onAddToCompare: (id: string) => void;
}

function PropertyImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#FFF3C4] via-[#FFD6E0] to-[#FFFBF0] flex flex-col items-center justify-center p-6 text-center">
        <Building2 className="w-8 h-8 text-[#E86A92] mb-2" />
        <span className="text-sm font-medium text-[#4A2F27]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      loading="lazy"
    />
  );
}

export function PropertyCard({
  property,
  isSaved,
  isInCompare,
  revealIndex = 0,
  onToggleSave,
  onAddToCompare,
}: PropertyCardProps) {
  const navigate = useNavigate();
  const { ref, inView } = useInView(0.08);

  const handleOpen = () => {
    navigate(`/property/${property.id}`);
  };

  const handleSave = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleSave(property.id, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  const handleCompare = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isInCompare) {
      navigate('/compare');
      return;
    }
    onAddToCompare(property.id);
  };

  return (
    <article
      ref={ref}
      onClick={handleOpen}
      style={{
        animationDelay: `${Math.min(revealIndex, 8) * 55}ms`,
      }}
      className={`group property-card-sheen bg-[#FFFBF0] rounded-[28px] border border-[#4A2F27]/10 shadow-[0_12px_30px_-18px_rgba(74,47,39,0.18)] hover:border-[#E86A92]/45 hover:shadow-[0_22px_46px_-18px_rgba(232,106,146,0.28)] transition-all duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0 overflow-hidden flex flex-col cursor-pointer ${
        inView ? 'stagger-card-reveal opacity-100' : 'opacity-0'
      }`}
    >
      {/* Jharokha Arch Photo Frame */}
      <div className="p-3 pb-0">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#FFE6DF] jharokha-arch-frame border border-[#E86A92]/25">
          <PropertyImage
            src={property.imageUrl}
            alt={`${property.title} in ${property.locality}, Jaipur`}
            title={property.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A2F27]/25 via-transparent to-transparent pointer-events-none" />

          <button
            type="button"
            onClick={handleSave}
            aria-label={isSaved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#FFFBF0]/95 hover:bg-white shadow-sm flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A92]"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isSaved ? 'fill-[#E86A92] text-[#E86A92]' : 'text-[#4A2F27]'
              }`}
            />
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#E86A92] flex items-center gap-1.5 truncate">
            <span>{property.locality}</span>
            <span aria-hidden="true">·</span>
            <span>{property.propertyType}</span>
            <span aria-hidden="true">·</span>
            <span>{property.bhk} BHK</span>
          </div>

          <h3 className="mt-1.5 text-lg font-semibold text-[#4A2F27] group-hover:text-[#E86A92] transition-colors">
            {property.title}
          </h3>

          <p className="mt-1 text-xs text-[#7A564B] truncate">
            {property.microLocation} · {property.areaSqFt.toLocaleString('en-IN')} sq ft
          </p>
        </div>

        {/* Oval Stat Badges Row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-full bg-gradient-to-b from-[#FFF3C4]/65 to-[#FFFBF0] border border-[#4A2F27]/8 px-2.5 py-2 text-center">
            <div className="text-[10px] font-medium text-[#7A564B]">Price</div>
            <div className="text-xs sm:text-sm font-semibold text-[#4A2F27] tabular-nums">
              {formatINRCompact(property.price)}
            </div>
          </div>
          <div className="rounded-full bg-gradient-to-b from-[#FFD6E0]/55 to-[#FFFBF0] border border-[#4A2F27]/8 px-2.5 py-2 text-center">
            <div className="text-[10px] font-medium text-[#7A564B]">Est. Rent</div>
            <div className="text-xs sm:text-sm font-semibold text-[#4A2F27] tabular-nums">
              {formatINRExact(property.monthlyRent)}
            </div>
          </div>
          <div className="rounded-full bg-gradient-to-b from-[#FFF3C4]/65 to-[#FFD6E0]/45 border border-[#E86A92]/20 px-2.5 py-2 text-center">
            <div className="text-[10px] font-medium text-[#7A564B]">Yield</div>
            <div className="text-xs sm:text-sm font-semibold text-[#E86A92] tabular-nums">
              {property.rentalYield}%
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-[#4A2F27]/10 flex items-center justify-between gap-2">
          <div className="text-xs font-medium text-[#7A564B] tabular-nums">
            Score{' '}
            <span className="font-semibold text-[#4A2F27]">
              {property.investmentScore}/100
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCompare}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isInCompare
                  ? 'bg-[#FFD6E0] text-[#4A2F27]'
                  : 'text-[#7A564B] hover:text-[#4A2F27] hover:bg-[#FFF3C4]/70'
              }`}
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
              <span>{isInCompare ? 'In Compare' : 'Compare'}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              className="btn-happy px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#E86A92] hover:bg-[#D6557F] text-white inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Report</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
