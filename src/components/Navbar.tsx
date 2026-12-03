import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PropCatLogo } from './PropCatLogo';

interface NavbarProps {
  savedCount: number;
  onOpenPurrSight: () => void;
  onLogoClick: () => void;
}

export function Navbar({ savedCount, onOpenPurrSight, onLogoClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
      isActive
        ? 'text-[#E86A92] font-semibold border-[#E86A92]'
        : 'text-[#6A4A40] hover:text-[#E86A92] border-transparent hover:border-[#E86A92]/45'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#FFD6E0]/75 text-[#4A2F27] font-semibold'
        : 'text-[#4A2F27] hover:bg-[#FFF3C4]/65'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FFFBF0]/92 backdrop-blur-md border-b border-[#4A2F27]/10">
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-6">
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            onLogoClick();
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A92] rounded-xl"
          aria-label="PropCat – See Beyond the Property"
        >
          <PropCatLogo showTagline />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/explore" className={linkClass}>
            Explore
          </NavLink>
          <NavLink to="/insights" className={linkClass}>
            Insights
          </NavLink>
          <NavLink to="/compare" className={linkClass}>
            Compare
          </NavLink>
          <NavLink to="/saved" className={linkClass}>
            <span key={savedCount} className="tabular-nums inline-block badge-pop">
              Saved ({savedCount})
            </span>
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPurrSight}
            className="btn-happy hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#E86A92] hover:bg-[#D6557F] rounded-full shadow-[0_8px_20px_-6px_rgba(232,106,146,0.55)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A92] focus-visible:ring-offset-2"
          >
            PurrSight AI
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#4A2F27] hover:bg-[#FFD6E0]/70 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#4A2F27]/10 bg-[#FFFBF0] px-5 py-4 space-y-1.5 shadow-lg">
          <NavLink to="/" end onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Home
          </NavLink>
          <NavLink to="/explore" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Explore
          </NavLink>
          <NavLink to="/insights" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Insights
          </NavLink>
          <NavLink to="/compare" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Compare
          </NavLink>
          <NavLink to="/saved" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            <span className="tabular-nums">Saved ({savedCount})</span>
          </NavLink>
          <NavLink to="/about" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            About
          </NavLink>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPurrSight();
            }}
            className="btn-happy w-full mt-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white bg-[#E86A92] hover:bg-[#D6557F] cursor-pointer"
          >
            Ask PurrSight AI
          </button>
        </div>
      )}
    </header>
  );
}
