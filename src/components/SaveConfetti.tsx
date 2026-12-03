import type { CSSProperties } from 'react';

export interface ConfettiBurst {
  id: number;
  x: number;
  y: number;
  kind?: 'confetti' | 'hearts' | 'sparkle';
}

interface SaveConfettiProps {
  bursts: ConfettiBurst[];
}

const CONFETTI_PIECES = [
  { tx: '-54px', ty: '-62px', rot: '-140deg', color: '#E86A92', shape: 'rect' },
  { tx: '-28px', ty: '-82px', rot: '120deg', color: '#9AF0CE', shape: 'circle' },
  { tx: '0px', ty: '-86px', rot: '200deg', color: '#F59E0B', shape: 'rect' },
  { tx: '30px', ty: '-76px', rot: '-160deg', color: '#FFD6E0', shape: 'circle' },
  { tx: '58px', ty: '-58px', rot: '150deg', color: '#E86A92', shape: 'rect' },
  { tx: '-44px', ty: '-24px', rot: '95deg', color: '#FFF3C4', shape: 'circle' },
  { tx: '46px', ty: '-22px', rot: '-115deg', color: '#9AF0CE', shape: 'rect' },
  { tx: '-16px', ty: '-48px', rot: '220deg', color: '#E86A92', shape: 'circle' },
  { tx: '22px', ty: '-52px', rot: '-210deg', color: '#F59E0B', shape: 'rect' },
];

const HEART_PAW_PIECES = [
  { tx: '-48px', ty: '-66px', rot: '-18deg', type: 'heart', color: '#E86A92' },
  { tx: '-16px', ty: '-86px', rot: '10deg', type: 'paw', color: '#4A2F27' },
  { tx: '22px', ty: '-82px', rot: '-12deg', type: 'heart', color: '#E86A92' },
  { tx: '52px', ty: '-58px', rot: '22deg', type: 'paw', color: '#E86A92' },
  { tx: '-56px', ty: '-28px', rot: '-28deg', type: 'paw', color: '#4A2F27' },
  { tx: '56px', ty: '-24px', rot: '24deg', type: 'heart', color: '#F59E0B' },
  { tx: '0px', ty: '-56px', rot: '0deg', type: 'heart', color: '#E86A92' },
];

const SPARKLE_PIECES = [
  { tx: '-16px', ty: '-34px', rot: '45deg', color: '#E86A92' },
  { tx: '0px', ty: '-44px', rot: '90deg', color: '#F59E0B' },
  { tx: '18px', ty: '-32px', rot: '-45deg', color: '#9AF0CE' },
  { tx: '-8px', ty: '-20px', rot: '120deg', color: '#FFD6E0' },
];

export function SaveConfetti({ bursts }: SaveConfettiProps) {
  if (bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[95] pointer-events-none select-none overflow-hidden"
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
        >
          {burst.kind === 'hearts' &&
            HEART_PAW_PIECES.map((p, idx) => (
              <span
                key={idx}
                className="confetti-piece absolute block"
                style={
                  {
                    '--tx': p.tx,
                    '--ty': p.ty,
                    '--rot': p.rot,
                    animationDelay: `${idx * 24}ms`,
                  } as CSSProperties
                }
              >
                {p.type === 'heart' ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={p.color}>
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={p.color}>
                    <ellipse cx="12" cy="15.5" rx="4.2" ry="3.5" />
                    <circle cx="6.5" cy="10.2" r="1.7" />
                    <circle cx="10.2" cy="7.6" r="1.8" />
                    <circle cx="14.2" cy="7.6" r="1.8" />
                    <circle cx="17.6" cy="10.4" r="1.7" />
                  </svg>
                )}
              </span>
            ))}

          {burst.kind === 'sparkle' &&
            SPARKLE_PIECES.map((p, idx) => (
              <span
                key={idx}
                className="confetti-piece absolute block"
                style={
                  {
                    '--tx': p.tx,
                    '--ty': p.ty,
                    '--rot': p.rot,
                    animationDelay: `${idx * 18}ms`,
                  } as CSSProperties
                }
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill={p.color}>
                  <path d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z" />
                </svg>
              </span>
            ))}

          {(!burst.kind || burst.kind === 'confetti') &&
            CONFETTI_PIECES.map((p, idx) => (
              <span
                key={idx}
                className={`confetti-piece absolute block ${
                  p.shape === 'circle' ? 'w-2.5 h-2.5 rounded-full' : 'w-2 h-3 rounded-[2px]'
                }`}
                style={
                  {
                    backgroundColor: p.color,
                    '--tx': p.tx,
                    '--ty': p.ty,
                    '--rot': p.rot,
                    animationDelay: `${(idx % 3) * 26}ms`,
                  } as CSSProperties
                }
              />
            ))}
        </div>
      ))}
    </div>
  );
}
