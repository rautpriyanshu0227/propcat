import { useEffect, useRef, useState } from 'react';

interface PawPop {
  id: number;
  x: number;
  y: number;
  rotate: number;
}

const INTERACTIVE_SELECTOR =
  'button, a, select, input, textarea, [role="button"], article, label[for]';

export function CatCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isEngaged, setIsEngaged] = useState(false);
  const [isTypingHappy, setIsTypingHappy] = useState(false);
  const [pawPops, setPawPops] = useState<PawPop[]>([]);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([null, null, null]);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const trailPositions = useRef([
    { x: -100, y: -100 },
    { x: -100, y: -100 },
    { x: -100, y: -100 },
  ]);
  const hasMoved = useRef(false);
  const pawIdRef = useRef(0);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const anyFinePointerMq = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    const primaryFineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const hasMouse = anyFinePointerMq.matches || primaryFineMq.matches;
      const active = hasMouse && !reducedMotionMq.matches;
      setEnabled(active);
      if (active) {
        document.documentElement.classList.add('has-cat-cursor');
      } else {
        document.documentElement.classList.remove('has-cat-cursor');
        setVisible(false);
        hasMoved.current = false;
      }
    };

    evaluate();
    anyFinePointerMq.addEventListener('change', evaluate);
    primaryFineMq.addEventListener('change', evaluate);
    reducedMotionMq.addEventListener('change', evaluate);

    return () => {
      anyFinePointerMq.removeEventListener('change', evaluate);
      primaryFineMq.removeEventListener('change', evaluate);
      reducedMotionMq.removeEventListener('change', evaluate);
      document.documentElement.classList.remove('has-cat-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      if (!hasMoved.current) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
        trailPositions.current = [
          { x: e.clientX, y: e.clientY },
          { x: e.clientX, y: e.clientY },
          { x: e.clientX, y: e.clientY },
        ];
        hasMoved.current = true;
      }

      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      setIsEngaged((prev) => (prev !== interactive ? interactive : prev));
    };

    const handleTouchStart = () => {
      setVisible(false);
      hasMoved.current = false;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (!hasMoved.current) return;
      const id = ++pawIdRef.current;
      const rotate = ((id % 5) - 2) * 8;
      setPawPops((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY, rotate }]);

      window.setTimeout(() => {
        setPawPops((prev) => prev.filter((p) => p.id !== id));
      }, 560);
    };

    const triggerHappyTyping = () => {
      setIsTypingHappy(true);
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = window.setTimeout(() => {
        setIsTypingHappy(false);
      }, 900);
    };

    const handleInput = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        triggerHappyTyping();
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleWindowBlur = () => setVisible(false);

    const animate = () => {
      const ease = 0.24;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      const trailEases = [0.16, 0.11, 0.075];
      trailPositions.current.forEach((tp, idx) => {
        const leader = idx === 0 ? currentPos.current : trailPositions.current[idx - 1];
        const te = trailEases[idx];
        tp.x += (leader.x - tp.x) * te;
        tp.y += (leader.y - tp.y) * te;

        const node = trailRefs.current[idx];
        if (node) {
          const dx = leader.x - tp.x;
          const dy = leader.y - tp.y;
          const dist = Math.hypot(dx, dy);
          const angle = Math.atan2(dy, dx) * (180 / Math.PI);
          const alpha = hasMoved.current ? Math.min(0.65, dist / 24) : 0;
          node.style.transform = `translate3d(${tp.x}px, ${tp.y}px, 0) rotate(${angle}deg)`;
          node.style.opacity = `${alpha.toFixed(2)}`;
        }
      });

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('input', handleInput, { passive: true });
    window.addEventListener('propcat:typing', triggerHappyTyping);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleWindowBlur);

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('input', handleInput);
      window.removeEventListener('propcat:typing', triggerHappyTyping);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Tiny whisker wisps following the cat */}
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          aria-hidden="true"
          className="fixed top-0 left-0 z-[9997] pointer-events-none select-none"
          style={{ marginLeft: '-7px', marginTop: '-5px', opacity: 0 }}
        >
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path
              d="M1 3 Q7 1.5 13 3"
              stroke={idx === 1 ? '#E86A92' : '#4A2F27'}
              strokeOpacity={0.55 - idx * 0.12}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M2 7 Q7.5 6 12.5 7.5"
              stroke={idx === 2 ? '#9AF0CE' : '#E86A92'}
              strokeOpacity={0.5 - idx * 0.12}
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}

      {/* Paw-print pop on click */}
      {pawPops.map((paw) => (
        <div
          key={paw.id}
          aria-hidden="true"
          className="fixed top-0 left-0 z-[9998] pointer-events-none select-none"
          style={{
            transform: `translate3d(${paw.x - 11}px, ${paw.y - 11}px, 0) rotate(${paw.rotate}deg)`,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="cat-paw-pop">
            <ellipse cx="12" cy="15.5" rx="4.2" ry="3.5" fill="#E86A92" fillOpacity="0.92" />
            <circle cx="6.5" cy="10.2" r="1.7" fill="#E86A92" fillOpacity="0.92" />
            <circle cx="10.2" cy="7.6" r="1.8" fill="#E86A92" fillOpacity="0.92" />
            <circle cx="14.2" cy="7.6" r="1.8" fill="#E86A92" fillOpacity="0.92" />
            <circle cx="17.6" cy="10.4" r="1.7" fill="#E86A92" fillOpacity="0.92" />
          </svg>
        </div>
      ))}

      {/* Smooth black cat face cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[9999] pointer-events-none select-none transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ marginLeft: '-15px', marginTop: '-15px' }}
      >
        <div
          className={`transition-transform duration-150 ease-out ${
            isEngaged ? '-rotate-12 scale-110' : 'rotate-0 scale-100'
          }`}
        >
          <svg width="31" height="31" viewBox="0 0 36 36" fill="none">
            <path
              d="M8 14 L9.5 4.5 L16 10.5 Z"
              fill="#1B1F1D"
              stroke="#FFFBF0"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M28 14 L26.5 4.5 L20 10.5 Z"
              fill="#1B1F1D"
              stroke="#FFFBF0"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path d="M9.8 12 L10.6 6.8 L14 10.2 Z" fill="#FFD6E0" />
            <path d="M26.2 12 L25.4 6.8 L22 10.2 Z" fill="#FFD6E0" />

            <circle cx="18" cy="19.5" r="10.5" fill="#1B1F1D" stroke="#FFFBF0" strokeWidth="1.2" />

            {isTypingHappy ? (
              <>
                <path
                  d="M11.6 19 Q13.8 16.5 16 19"
                  stroke="#9AF0CE"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M20 19 Q22.2 16.5 24.4 19"
                  stroke="#9AF0CE"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  fill="none"
                />
              </>
            ) : (
              <>
                <g
                  className="transition-transform duration-150 ease-out"
                  style={{
                    transformOrigin: '13.8px 18.5px',
                    transform: isEngaged ? 'scale(1.25, 1.42)' : 'scale(1, 1)',
                  }}
                >
                  <ellipse cx="13.8" cy="18.5" rx="2.1" ry="2.2" fill="#9AF0CE" />
                  <circle cx="13.8" cy="18.6" r="1" fill="#141816" />
                  <circle cx="14.4" cy="17.8" r="0.5" fill="#FFFFFF" />
                </g>

                <g
                  className="transition-transform duration-150 ease-out"
                  style={{
                    transformOrigin: '22.2px 18.5px',
                    transform: isEngaged ? 'scale(1.25, 1.42)' : 'scale(1, 1)',
                  }}
                >
                  <ellipse cx="22.2" cy="18.5" rx="2.1" ry="2.2" fill="#9AF0CE" />
                  <circle cx="22.2" cy="18.6" r="1" fill="#141816" />
                  <circle cx="22.8" cy="17.8" r="0.5" fill="#FFFFFF" />
                </g>
              </>
            )}

            <path d="M16.7 21.5 H19.3 L18 23.1 Z" fill="#E86A92" />
            <path
              d="M16.2 24.1 Q17.1 24.8 18 23.9 Q18.9 24.8 19.8 24.1"
              stroke="#B58E83"
              strokeWidth="0.9"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
