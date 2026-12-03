import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8">
        <div className="max-w-xl mx-auto bg-[#FFFBF0] rounded-[32px] border border-[#E86A92]/30 shadow-[0_18px_44px_-22px_rgba(74,47,39,0.22)] p-10 sm:p-12 text-center">
          <div className="mx-auto w-36 h-28 flex items-center justify-center" aria-hidden="true">
            <svg width="140" height="106" viewBox="0 0 140 106" fill="none">
              {/* Jharokha Arch Backdrop */}
              <path
                d="M28 92 V46 Q70 8 112 46 V92 Z"
                fill="#FFD6E0"
                fillOpacity="0.65"
                stroke="#E86A92"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              {/* Curious Black Cat Peeking Over Ledge */}
              <path
                d="M46 90 C45 64 50 56 50 42 L62 54 H78 L90 42 C90 56 95 64 94 90 Z"
                fill="#1B1F1D"
              />
              <path d="M53 53 L53 46 L59 52 Z" fill="#FFD6E0" />
              <path d="M87 53 L87 46 L81 52 Z" fill="#FFD6E0" />
              <circle cx="61" cy="68" r="4.5" fill="#9AF0CE" />
              <circle cx="61.5" cy="68" r="2" fill="#141816" />
              <circle cx="79" cy="68" r="4.5" fill="#9AF0CE" />
              <circle cx="79.5" cy="68" r="2" fill="#141816" />
              <path d="M68 74 H72 L70 77 Z" fill="#E86A92" />
              <text x="104" y="32" fontSize="18" fontWeight="700" fill="#E86A92">
                ?
              </text>
              <line x1="20" y1="92" x2="120" y2="92" stroke="#4A2F27" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          <p className="mt-2 text-xs font-semibold text-[#E86A92] tracking-wide">
            404 · Rooftop Detour
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#4A2F27]">
            Even our rooftop cat couldn’t spot this page
          </h1>
          <p className="mt-3 text-sm text-[#6A4A40] leading-relaxed">
            The address you followed doesn’t match any of our <span className="proper-j">J</span>
            aipur listings or market dashboards. Let’s head back to sunny ground.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="btn-happy px-6 py-2.5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back Home</span>
            </Link>
            <Link
              to="/explore"
              className="px-6 py-2.5 rounded-full bg-white hover:bg-[#FFF3C4] border border-[#4A2F27]/15 text-sm font-semibold text-[#4A2F27] inline-flex items-center gap-2 transition-colors"
            >
              <Compass className="w-4 h-4 text-[#E86A92]" />
              <span>Explore Properties</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
