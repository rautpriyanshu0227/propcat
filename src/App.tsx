import { useEffect, useRef, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PurrSightAIChat } from './components/PurrSightAIChat';
import { CatCursor } from './components/CatCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { SaveConfetti, type ConfettiBurst } from './components/SaveConfetti';
import {
  CatParadeOverlay,
  CatToast,
  PeekingMascotCat,
  ScrollProgressBar,
} from './components/HappyEffects';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { PropertyReportPage } from './pages/PropertyReportPage';
import { InsightsPage } from './pages/InsightsPage';
import { ComparePage } from './pages/ComparePage';
import { SavedPage } from './pages/SavedPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PROPERTIES } from './data/properties';

const SAVED_STORAGE_KEY = 'propcat_saved_property_ids_v2';

function readSavedIdsFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const validIds = new Set(PROPERTIES.map((p) => p.id));
      return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
    }
    return [];
  } catch {
    return [];
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const [savedIds, setSavedIds] = useState<string[]>(() => readSavedIdsFromStorage());
  const [compareIds, setCompareIds] = useState<[string, string]>([
    PROPERTIES[0].id,
    PROPERTIES[10]?.id ?? PROPERTIES[1].id,
  ]);
  const [purrSightOpen, setPurrSightOpen] = useState(false);
  const [confettiBursts, setConfettiBursts] = useState<ConfettiBurst[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [paradeId, setParadeId] = useState(0);

  const burstIdRef = useRef(0);
  const lastSparkleRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);
  const logoClickCountRef = useRef(0);
  const logoClickTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [savedIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const triggerBurst = (
    origin?: { x: number; y: number },
    kind: 'confetti' | 'hearts' | 'sparkle' = 'confetti'
  ) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (kind === 'sparkle') {
      const now = Date.now();
      if (now - lastSparkleRef.current < 85) return;
      lastSparkleRef.current = now;
    }
    const id = ++burstIdRef.current;
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 3;
    setConfettiBursts((prev) => [...prev.slice(-5), { id, x, y, kind }]);
    window.setTimeout(() => {
      setConfettiBursts((prev) => prev.filter((b) => b.id !== id));
    }, 950);
  };

  const handleToggleSave = (id: string, origin?: { x: number; y: number }) => {
    const willSave = !savedIds.includes(id);
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (willSave) {
      triggerBurst(origin, 'hearts');
      showToast('Saved, purr-fect choice!');
    }
  };

  const handleAddToCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev[0] === id || prev[1] === id) return prev;
      return [prev[1], id];
    });
  };

  const handleChangeCompareSlot = (slot: 0 | 1, propertyId: string) => {
    setCompareIds((prev) => (slot === 0 ? [propertyId, prev[1]] : [prev[0], propertyId]));
  };

  const handleClearSaved = () => {
    setSavedIds([]);
  };

  // Easter egg: clicking logo 5 times sends cat silhouettes running across the screen
  const handleLogoTap = () => {
    logoClickCountRef.current += 1;
    if (logoClickTimerRef.current) window.clearTimeout(logoClickTimerRef.current);
    logoClickTimerRef.current = window.setTimeout(() => {
      logoClickCountRef.current = 0;
    }, 3000);

    if (logoClickCountRef.current >= 5) {
      logoClickCountRef.current = 0;
      setParadeId((prev) => prev + 1);
      showToast('Meow! Rooftop cat parade unlocked!');
      window.setTimeout(() => {
        setParadeId(0);
      }, 4200);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-[#4A2F27]">
      <ScrollToTop />
      <ScrollProgressBar />
      <LoadingScreen />

      <Navbar
        savedCount={savedIds.length}
        onOpenPurrSight={() => setPurrSightOpen(true)}
        onLogoClick={handleLogoTap}
      />

      <main className="flex-1">
        <div key={location.pathname} className="page-fade-up">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  savedIds={savedIds}
                  compareIds={compareIds}
                  onToggleSave={handleToggleSave}
                  onAddToCompare={handleAddToCompare}
                  onBurst={(origin, kind) => triggerBurst(origin, kind)}
                />
              }
            />
            <Route
              path="/explore"
              element={
                <ExplorePage
                  savedIds={savedIds}
                  compareIds={compareIds}
                  onToggleSave={handleToggleSave}
                  onAddToCompare={handleAddToCompare}
                  onBurst={(origin, kind) => triggerBurst(origin, kind)}
                />
              }
            />
            <Route
              path="/property/:id"
              element={
                <PropertyReportPage
                  savedIds={savedIds}
                  compareIds={compareIds}
                  onToggleSave={handleToggleSave}
                  onAddToCompare={handleAddToCompare}
                />
              }
            />
            <Route path="/insights" element={<InsightsPage />} />
            <Route
              path="/compare"
              element={
                <ComparePage
                  compareIds={compareIds}
                  onChangeCompareId={handleChangeCompareSlot}
                />
              }
            />
            <Route
              path="/saved"
              element={
                <SavedPage
                  savedIds={savedIds}
                  compareIds={compareIds}
                  onToggleSave={handleToggleSave}
                  onAddToCompare={handleAddToCompare}
                  onClearSaved={handleClearSaved}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>

      <Footer onLogoClick={handleLogoTap} />

      <PeekingMascotCat />

      <PurrSightAIChat isOpen={purrSightOpen} onOpenChange={setPurrSightOpen} />

      <SaveConfetti bursts={confettiBursts} />

      <CatToast message={toastMessage} />

      <CatParadeOverlay paradeId={paradeId} />

      <CatCursor />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
