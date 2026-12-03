import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export function notifyTypingActivity() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('propcat:typing'));
  }
}

/* Top rani-pink scroll progress bar */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#F4A261] via-[#E86A92] to-[#C94C74] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* Cat toast ("Saved, purr-fect choice!") */
export function CatToast({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[96] px-5 py-2.5 rounded-full bg-[#FFFBF0] border-2 border-[#E86A92]/45 shadow-[0_14px_32px_-8px_rgba(74,47,39,0.28)] inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#4A2F27] page-fade-up"
    >
      <svg width="20" height="20" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M8 14 L9.5 4.5 L16 10.5 Z" fill="#1B1F1D" />
        <path d="M28 14 L26.5 4.5 L20 10.5 Z" fill="#1B1F1D" />
        <circle cx="18" cy="19.5" r="10.5" fill="#1B1F1D" />
        <path d="M11.6 19 Q13.8 16.5 16 19" stroke="#9AF0CE" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 19 Q22.2 16.5 24.4 19" stroke="#9AF0CE" strokeWidth="2" strokeLinecap="round" />
        <path d="M16.7 21.5 H19.3 L18 23.1 Z" fill="#E86A92" />
      </svg>
      <span>{message}</span>
    </div>
  );
}

/* Tiny peeking mascot cat with Jaipur investment tips that purrs when clicked */
const MASCOT_TIPS = [
  'Tip: Sitapura & Tonk Road offer the highest sample rental yields in Jaipur.',
  'Tip: Drag the ₹15L–₹6Cr budget slider to watch sparkles & live matches.',
  'Tip: Try the Mood Match quiz on Explore to find your ideal Jaipur home.',
  'Tip: Click any property photo to inspect its 5-year curve and score math.',
  'Secret: Tap the PropCat logo 5 times for a rooftop cat parade!',
];

export function PeekingMascotCat() {
  const [tipIndex, setTipIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [purring, setPurring] = useState(false);
  const [happyEyes, setHappyEyes] = useState(false);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onTyping = () => {
      setHappyEyes(true);
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = window.setTimeout(() => setHappyEyes(false), 950);
    };
    const handleInput = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) onTyping();
    };
    window.addEventListener('input', handleInput, { passive: true });
    window.addEventListener('propcat:typing', onTyping);
    return () => {
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
      window.removeEventListener('input', handleInput);
      window.removeEventListener('propcat:typing', onTyping);
    };
  }, []);

  const handleClick = () => {
    setPurring(true);
    setOpen((prev) => {
      if (prev) setTipIndex((i) => (i + 1) % MASCOT_TIPS.length);
      return true;
    });
    window.setTimeout(() => setPurring(false), 750);
  };

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 flex flex-col items-start gap-2">
      {open && (
        <div className="max-w-[250px] bg-[#FFFBF0] rounded-2xl border border-[#E86A92]/35 shadow-lg p-3 text-xs text-[#4A2F27] page-fade-up">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-semibold text-[#E86A92]">
              {purring ? 'Purrrr~' : 'Jaipur Cat Tip'}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Hide cat tip"
              className="text-[11px] font-semibold text-[#7A564B] hover:text-[#4A2F27] cursor-pointer px-1"
            >
              Hide
            </button>
          </div>
          <p className="leading-relaxed text-[#4A2F27]">{MASCOT_TIPS[tipIndex]}</p>
          <div className="mt-2 flex items-center justify-between gap-2 pt-1.5 border-t border-[#4A2F27]/10">
            <button
              type="button"
              onClick={() => setTipIndex((i) => (i + 1) % MASCOT_TIPS.length)}
              className="text-[11px] font-semibold text-[#E86A92] hover:underline cursor-pointer"
            >
              Next tip
            </button>
            <Link
              to="/explore"
              className="text-[11px] font-semibold text-[#4A2F27] hover:underline"
            >
              Explore homes
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handleClick}
        aria-label="Click PropCat peeking mascot for tips"
        className={`group relative rounded-full bg-[#FFFBF0] border-2 border-[#E86A92]/40 shadow-[0_8px_22px_-6px_rgba(74,47,39,0.28)] px-3 py-1.5 inline-flex items-center gap-2 hover:border-[#E86A92] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A92] ${
          purring ? 'mascot-purr-active' : ''
        }`}
      >
        {purring && (
          <span
            aria-hidden="true"
            className="purr-wave-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#E86A92]"
          />
        )}
        <svg width="26" height="20" viewBox="0 0 40 28" fill="none" aria-hidden="true">
          <line x1="2" y1="25" x2="38" y2="25" stroke="#4A2F27" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 24 C9 15 11 11 11 5 L17 11 L23 11 L29 5 C29 11 31 15 31 24 Z" fill="#1B1F1D" />
          <path d="M12.3 11 L12.5 7.2 L15.8 10.6 Z" fill="#FFD6E0" />
          <path d="M27.7 11 L27.5 7.2 L24.2 10.6 Z" fill="#FFD6E0" />
          {happyEyes || purring ? (
            <>
              <path d="M13.5 18 Q15.5 15.8 17.5 18" stroke="#9AF0CE" strokeWidth="2" strokeLinecap="round" />
              <path d="M22.5 18 Q24.5 15.8 26.5 18" stroke="#9AF0CE" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="15.5" cy="17.8" r="2.2" fill="#9AF0CE" />
              <circle cx="15.5" cy="17.8" r="1" fill="#141816" />
              <circle cx="24.5" cy="17.8" r="2.2" fill="#9AF0CE" />
              <circle cx="24.5" cy="17.8" r="1" fill="#141816" />
            </>
          )}
          <path d="M19 20.3 H21 L20 21.8 Z" fill="#E86A92" />
        </svg>
        <span className="text-xs font-semibold text-[#4A2F27] whitespace-nowrap">
          {purring ? 'Purrr~' : 'Tips'}
        </span>
      </button>
    </div>
  );
}

/* Delicate Jaipuri Lotus Ornament Section Divider */
export function JaipuriOrnamentDivider() {
  return (
    <div aria-hidden="true" className="max-w-[1152px] mx-auto px-5 sm:px-8 flex items-center gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E86A92]/30 to-[#E86A92]/55" />
      <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
        <path
          d="M18 3 C21 8 21 15 18 19 C15 15 15 8 18 3 Z"
          fill="#E86A92"
          fillOpacity="0.82"
        />
        <path
          d="M18 19 C11 17 7 12 8 6 C12 8 15 12 18 19 Z"
          fill="#FFD6E0"
          stroke="#E86A92"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <path
          d="M18 19 C25 17 29 12 28 6 C24 8 21 12 18 19 Z"
          fill="#FFD6E0"
          stroke="#E86A92"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <circle cx="3" cy="11" r="1.8" fill="#F4A261" />
        <circle cx="33" cy="11" r="1.8" fill="#F4A261" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E86A92]/30 to-[#E86A92]/55" />
    </div>
  );
}

/* Easter Egg: Running Cat Silhouettes across screen on 5 logo taps */
export function CatParadeOverlay({ paradeId }: { paradeId: number }) {
  if (paradeId === 0) return null;

  const runners = [
    { delay: '0ms', bottom: '18%', scale: 1 },
    { delay: '240ms', bottom: '28%', scale: 0.85 },
    { delay: '480ms', bottom: '12%', scale: 1.1 },
    { delay: '720ms', bottom: '36%', scale: 0.9 },
    { delay: '950ms', bottom: '22%', scale: 0.95 },
  ];

  return (
    <div
      key={paradeId}
      aria-hidden="true"
      className="fixed inset-0 z-[98] pointer-events-none select-none overflow-hidden"
    >
      {runners.map((cat, idx) => (
        <div
          key={idx}
          className="cat-parade-runner fixed left-0"
          style={{
            bottom: cat.bottom,
            animationDelay: cat.delay,
          }}
        >
          <div className="cat-parade-bound" style={{ transform: `scale(${cat.scale})` }}>
            <svg width="58" height="38" viewBox="0 0 58 38" fill="none">
              <path d="M12 18 Q2 8 7 3" stroke="#1B1F1D" strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="26" cy="20" rx="13" ry="7.2" fill="#1B1F1D" />
              <circle cx="40" cy="13" r="6.8" fill="#1B1F1D" />
              <path d="M35 8 L36.5 1.5 L40.5 6.8 Z" fill="#1B1F1D" />
              <path d="M40.5 6.8 L44.5 1.5 L45.8 8 Z" fill="#1B1F1D" />
              <circle cx="42.5" cy="12.5" r="1.5" fill="#9AF0CE" />
              <line x1="17" y1="24" x2="11" y2="34" stroke="#1B1F1D" strokeWidth="3" strokeLinecap="round" />
              <line x1="22" y1="25" x2="20" y2="35" stroke="#1B1F1D" strokeWidth="3" strokeLinecap="round" />
              <line x1="31" y1="25" x2="36" y2="35" stroke="#1B1F1D" strokeWidth="3" strokeLinecap="round" />
              <line x1="36" y1="23" x2="45" y2="32" stroke="#1B1F1D" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
