import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Calculator,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Copy,
  Check,
} from 'lucide-react';
import { SAMPLE_DATA_LABEL } from '../data/properties';

const COMING_SOON_CITIES = [
  {
    city: 'Udaipur',
    corridors: 'Fatehpura · Sukher · Hiran Magri',
    status: 'Q3 Sample Release',
  },
  {
    city: 'Jodhpur',
    corridors: 'Shastri Nagar · Pal Road · Sardarpura',
    status: 'Research Mapping',
  },
  {
    city: 'Kota',
    corridors: 'Talwandi · Kunhari · Rajeev Gandhi Nagar',
    status: 'Yield Benchmarking',
  },
  {
    city: 'Indore',
    corridors: 'Vijay Nagar · Super Corridor · Nipania',
    status: 'Early Preview',
  },
];

export function AboutPage() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = (field: 'phone' | 'email', text: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1800);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-2xl pb-6 border-b border-[#4A2F27]/12">
          <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-2">
            About PropCat <span aria-hidden="true">·</span> {SAMPLE_DATA_LABEL}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#4A2F27]">
            See Beyond the Property Brochure
          </h1>
          <p className="mt-3 text-base text-[#6A4A40] leading-relaxed">
            PropCat is a charming, client-side real estate intelligence explorer built around one
            clear promise: residential buyers deserve transparent yield math and locality context
            before committing capital.
          </p>
        </div>

        {/* Problem & Idea */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-8">
            <div className="w-11 h-11 rounded-full bg-[#FFD6E0] text-[#E86A92] flex items-center justify-center mb-4">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#4A2F27]">The Problem</h2>
            <p className="mt-3 text-sm sm:text-base text-[#6A4A40] leading-relaxed">
              Most listing portals push glossy brochures while burying basic cash-flow math. Buyers
              comparing a ₹24L apartment in Sitapura against a ₹3.25 Cr residence in C-Scheme rarely
              get consistent side-by-side rental yield clarity.
            </p>
          </div>

          <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-8">
            <div className="w-11 h-11 rounded-full bg-[#FFF3C4] text-[#4A2F27] flex items-center justify-center mb-4">
              <Calculator className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#4A2F27]">The PropCat Idea</h2>
            <p className="mt-3 text-sm sm:text-base text-[#6A4A40] leading-relaxed">
              Every <span className="proper-j">J</span>aipur listing exposes its formula openly:
              Gross Rental Yield = (Annual Rent ÷ Price) × 100, a 5-year rate curve, nearby
              transit, and transparent Investment Score weights—no login or backend required.
            </p>
          </div>
        </div>

        {/* Contact & Socials */}
        <div className="bg-[#FFFBF0] rounded-3xl border border-[#4A2F27]/10 shadow-sm p-6 sm:p-8 space-y-5">
          <div className="pb-4 border-b border-[#4A2F27]/10">
            <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-1">
              Contact &amp; Socials
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#4A2F27]">
              Reach Out to PropCat
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Mobile Number */}
            <div className="rounded-2xl bg-gradient-to-b from-[#FFF3C4]/55 to-white border border-[#4A2F27]/10 p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-full bg-[#FFD6E0] text-[#E86A92] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', '+91 98290 47120')}
                  className="px-2.5 py-1 rounded-full bg-[#FFFBF0] border border-[#4A2F27]/12 text-[11px] font-semibold text-[#4A2F27] hover:border-[#E86A92]/45 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3 h-3 text-[#0B6B4F]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div>
                <div className="text-xs font-medium text-[#7A564B]">Mobile No.</div>
                <a
                  href="tel:+919829047120"
                  className="mt-0.5 block text-sm sm:text-base font-semibold text-[#4A2F27] hover:text-[#E86A92] tabular-nums transition-colors"
                >
                  +91 98290 47120
                </a>
              </div>
            </div>

            {/* Contact Gmail */}
            <div className="rounded-2xl bg-gradient-to-b from-[#FFD6E0]/50 to-white border border-[#4A2F27]/10 p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-full bg-[#FFF3C4] text-[#4A2F27] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', 'hello.propcat@gmail.com')}
                  className="px-2.5 py-1 rounded-full bg-[#FFFBF0] border border-[#4A2F27]/12 text-[11px] font-semibold text-[#4A2F27] hover:border-[#E86A92]/45 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3 h-3 text-[#0B6B4F]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div>
                <div className="text-xs font-medium text-[#7A564B]">Contact Email</div>
                <a
                  href="mailto:hello.propcat@gmail.com"
                  className="mt-0.5 block text-sm sm:text-base font-semibold text-[#4A2F27] hover:text-[#E86A92] break-all transition-colors"
                >
                  hello.propcat@gmail.com
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="rounded-2xl bg-gradient-to-b from-[#FFD6E0]/45 to-white border border-[#4A2F27]/10 p-4 flex flex-col justify-between gap-3">
              <div className="w-9 h-9 rounded-full bg-[#FFD6E0] text-[#E86A92] flex items-center justify-center shrink-0">
                <Instagram className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-medium text-[#7A564B]">Instagram</div>
                <div className="mt-0.5 text-sm sm:text-base font-semibold text-[#4A2F27]">
                  @propcat.jaipur
                </div>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="rounded-2xl bg-gradient-to-b from-[#FFF3C4]/45 to-white border border-[#4A2F27]/10 p-4 flex flex-col justify-between gap-3">
              <div className="w-9 h-9 rounded-full bg-[#FFF3C4] text-[#4A2F27] flex items-center justify-center shrink-0">
                <Linkedin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-medium text-[#7A564B]">LinkedIn</div>
                <div className="mt-0.5 text-sm sm:text-base font-semibold text-[#4A2F27]">
                  PropCat Jaipur
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon Cities */}
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF3C4]/80 via-[#FFFBF0] to-[#FFD6E0]/80 border border-[#E86A92]/25 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#4A2F27]/10">
            <div>
              <p className="text-xs font-semibold text-[#E86A92] tracking-wide mb-1.5">
                Roadmap Beyond <span className="proper-j">J</span>aipur
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#4A2F27]">
                Coming Soon Cities
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFBF0] text-xs sm:text-sm font-semibold text-[#E86A92] hover:bg-white whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Browse active listings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMING_SOON_CITIES.map((item) => (
              <div
                key={item.city}
                className="bg-[#FFFBF0] rounded-2xl border border-[#4A2F27]/10 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#4A2F27] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E86A92]" />
                    <span>{item.city}</span>
                  </h3>
                  <p className="mt-1.5 text-xs text-[#7A564B] leading-relaxed">{item.corridors}</p>
                </div>
                <div className="pt-2.5 border-t border-[#4A2F27]/10 text-[11px] font-semibold text-[#E86A92]">
                  {item.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
