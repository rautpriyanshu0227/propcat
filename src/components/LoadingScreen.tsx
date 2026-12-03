import { useEffect, useState } from 'react';
import { PROPCAT_LOGO_SRC } from './PropCatLogo';

export function LoadingScreen() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 720);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1050);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden={phase === 'fading'}
      className={`fixed inset-0 z-[100] bg-gradient-to-br from-[#FFF3C4] via-[#FFFBF0] to-[#FFD6E0] flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#FFFBF0] border-2 border-[#E86A92]/40 shadow-[0_14px_36px_-10px_rgba(232,106,146,0.38)]">
          <img
            src={PROPCAT_LOGO_SRC}
            alt="PropCat"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#4A2F27]">PropCat</h2>
        <p className="mt-1 text-xs font-medium text-[#7A564B]">See Beyond the Property</p>

        <div className="mt-5 w-40 h-1.5 rounded-full bg-[#FFD6E0] overflow-hidden">
          <div className="h-full w-1/2 rounded-full bg-[#E86A92] loading-bar-slide" />
        </div>
      </div>
    </div>
  );
}
