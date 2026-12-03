import { Link } from 'react-router-dom';
import { PropCatLogo } from './PropCatLogo';
import { SAMPLE_DATA_LABEL } from '../data/properties';

interface FooterProps {
  onLogoClick?: () => void;
}

export function Footer({ onLogoClick }: FooterProps) {
  return (
    <footer className="bg-[#FFFBF0] border-t border-[#4A2F27]/10">
      <div className="block-print-strip h-[18px] w-full opacity-80" aria-hidden="true" />
      <div className="max-w-[1152px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <Link to="/" onClick={onLogoClick} aria-label="PropCat Home">
            <PropCatLogo showTagline />
          </Link>
          <p className="mt-3 text-xs text-[#7A564B] max-w-md leading-relaxed">
            PropCat Jaipur property investment intelligence workspace. Listings, rents, yields, and
            price curves are {SAMPLE_DATA_LABEL.toLowerCase()} generated client-side.
          </p>
          <p className="mt-2 text-xs text-[#6A4A40] tabular-nums">
            <a href="tel:+919829047120" className="hover:text-[#E86A92] transition-colors">
              +91 98290 47120
            </a>{' '}
            <span aria-hidden="true">·</span>{' '}
            <a href="mailto:hello.propcat@gmail.com" className="hover:text-[#E86A92] transition-colors">
              hello.propcat@gmail.com
            </a>{' '}
            <span aria-hidden="true">·</span> @propcat.jaipur
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#6A4A40]">
          <Link to="/" className="hover:text-[#E86A92] transition-colors">
            Home
          </Link>
          <Link to="/explore" className="hover:text-[#E86A92] transition-colors">
            Explore
          </Link>
          <Link to="/insights" className="hover:text-[#E86A92] transition-colors">
            Insights
          </Link>
          <Link to="/compare" className="hover:text-[#E86A92] transition-colors">
            Compare
          </Link>
          <Link to="/saved" className="hover:text-[#E86A92] transition-colors">
            Saved
          </Link>
          <Link to="/about" className="hover:text-[#E86A92] transition-colors">
            About
          </Link>
        </nav>
      </div>
    </footer>
  );
}
