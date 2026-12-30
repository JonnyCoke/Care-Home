/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { AccessibilityPage } from './components/AccessibilityPage';
import { AccessibilityRibbon } from './components/AccessibilityRibbon';
import { AmbientLightRings } from './components/AmbientLightRings';
import { CareHomesView } from './components/CareHomesView';
import { CommunityView } from './components/CommunityView';
import { FilmShowcaseModal } from './components/FilmShowcaseModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OurStoryView } from './components/OurStoryView';
import { QrAccessModal } from './components/QrAccessModal';
import { ReadingRuler } from './components/ReadingRuler';
import { RetirementView } from './components/RetirementView';
import { VisitBookingModal } from './components/VisitBookingModal';
import {
  AccessibilitySettings,
  CareType,
  ComfortProfile,
  PageRoute,
} from './types';

const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontScale: 100,
  layoutMode: 'editorial',
  colorMode: 'heritage-blue',
  relaxedSpacing: false,
  reducedMotion: false,
  readableFont: false,
  readingRuler: false,
  highlightLinks: false,
  ambientLight: true,
  speechRate: 1.0,
  activeProfile: 'default',
};

const STORAGE_KEY = 'aurelia_house_a11y_v3';

const PROFILE_PRESETS: Record<Exclude<ComfortProfile, 'custom'>, AccessibilitySettings> = {
  default: DEFAULT_SETTINGS,
  'low-vision': {
    fontScale: 140,
    layoutMode: 'calm',
    colorMode: 'hc-light',
    relaxedSpacing: true,
    reducedMotion: true,
    readableFont: true,
    readingRuler: false,
    highlightLinks: true,
    ambientLight: false,
    speechRate: 0.9,
    activeProfile: 'low-vision',
  },
  dyslexia: {
    fontScale: 120,
    layoutMode: 'calm',
    colorMode: 'sepia',
    relaxedSpacing: true,
    reducedMotion: true,
    readableFont: true,
    readingRuler: true,
    highlightLinks: true,
    ambientLight: false,
    speechRate: 0.9,
    activeProfile: 'dyslexia',
  },
  'dementia-calm': {
    fontScale: 120,
    layoutMode: 'easy-read',
    colorMode: 'heritage-blue',
    relaxedSpacing: true,
    reducedMotion: true,
    readableFont: true,
    readingRuler: false,
    highlightLinks: false,
    ambientLight: false,
    speechRate: 0.8,
    activeProfile: 'dementia-calm',
  },
};

const ROUTE_LABELS: Record<PageRoute, string> = {
  home: 'Home',
  homes: 'Suites & Care',
  retirement: 'Daily Life',
  community: 'Community & Advice',
  story: 'Our Home & Team',
  accessibility: 'Accessibility & Device Guide',
};

function loadSavedSettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    return {
      fontScale:
        typeof parsed.fontScale === 'number'
          ? Math.max(100, Math.min(200, parsed.fontScale))
          : DEFAULT_SETTINGS.fontScale,
      layoutMode:
        parsed.layoutMode === 'editorial' ||
        parsed.layoutMode === 'easy-read' ||
        parsed.layoutMode === 'calm' ||
        parsed.layoutMode === 'grid'
          ? parsed.layoutMode
          : DEFAULT_SETTINGS.layoutMode,
      colorMode:
        parsed.colorMode === 'heritage-blue' ||
        parsed.colorMode === 'ivory' ||
        parsed.colorMode === 'hc-light' ||
        parsed.colorMode === 'hc-dark' ||
        parsed.colorMode === 'sepia'
          ? parsed.colorMode
          : DEFAULT_SETTINGS.colorMode,
      relaxedSpacing: Boolean(parsed.relaxedSpacing),
      reducedMotion: Boolean(parsed.reducedMotion),
      readableFont: Boolean(parsed.readableFont),
      readingRuler: Boolean(parsed.readingRuler),
      highlightLinks: Boolean(parsed.highlightLinks),
      ambientLight:
        typeof parsed.ambientLight === 'boolean' ? parsed.ambientLight : true,
      speechRate:
        parsed.speechRate === 0.8 || parsed.speechRate === 1.0 || parsed.speechRate === 1.2
          ? parsed.speechRate
          : 1.0,
      activeProfile:
        parsed.activeProfile === 'default' ||
        parsed.activeProfile === 'low-vision' ||
        parsed.activeProfile === 'dyslexia' ||
        parsed.activeProfile === 'dementia-calm' ||
        parsed.activeProfile === 'custom'
          ? parsed.activeProfile
          : 'default',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [careFilter, setCareFilter] = useState<CareType | 'All'>('All');
  const [a11y, setA11y] = useState<AccessibilitySettings>(loadSavedSettings);
  const [announcement, setAnnouncement] = useState('');

  const [filmOpen, setFilmOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedHomeId, setPreselectedHomeId] = useState<string | undefined>();

  // Native Web Speech API Read Aloud state
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechPaused, setSpeechPaused] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(message), 40);
  }, []);

  const stopSpeech = useCallback(() => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSpeechPaused(false);
  }, [speechSupported]);

  const toggleSpeak = useCallback(() => {
    if (!speechSupported) return;
    if (isSpeaking && !speechPaused) {
      window.speechSynthesis.pause();
      setSpeechPaused(true);
      announce('Audio narration paused.');
      return;
    }
    if (isSpeaking && speechPaused) {
      window.speechSynthesis.resume();
      setSpeechPaused(false);
      announce('Audio narration resumed.');
      return;
    }

    const text = mainRef.current?.innerText?.trim();
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.slice(0, 6000));
    utterance.lang = 'en-GB';
    utterance.rate = a11y.speechRate;
    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeechPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechPaused(false);
    };
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    setSpeechPaused(false);
    announce(`Reading aloud ${ROUTE_LABELS[activeRoute]} page.`);
  }, [speechSupported, isSpeaking, speechPaused, a11y.speechRate, activeRoute, announce]);

  // Sync WCAG 2.1 AAA theme, scaling, readable font, link underlines, and motion
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', a11y.colorMode);
    root.classList.toggle('dark', a11y.colorMode === 'hc-dark');
    root.setAttribute('data-relaxed-spacing', String(a11y.relaxedSpacing));
    root.setAttribute('data-reduced-motion', String(a11y.reducedMotion));
    root.setAttribute('data-readable-font', String(a11y.readableFont));
    root.setAttribute('data-highlight-links', String(a11y.highlightLinks));
    root.style.fontSize = `${a11y.fontScale}%`;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(a11y));
    } catch {
      // ignore storage errors
    }
  }, [a11y]);

  const handleNavigate = useCallback(
    (route: PageRoute, sectionId?: string) => {
      stopSpeech();
      setActiveRoute(route);
      announce(`Opened ${ROUTE_LABELS[route]}.`);
      if (sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: a11y.reducedMotion ? 'auto' : 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: a11y.reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [stopSpeech, announce, a11y.reducedMotion]
  );

  // Global keyboard shortcuts (Alt+R Reading Ruler, Alt+S Read Aloud, Alt+1/2/3 navigation)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const key = e.key.toLowerCase();
      if (key === 'r') {
        e.preventDefault();
        setA11y((prev) => {
          const next = !prev.readingRuler;
          announce(next ? 'Reading ruler turned on.' : 'Reading ruler turned off.');
          return { ...prev, readingRuler: next };
        });
      } else if (key === 's') {
        e.preventDefault();
        toggleSpeak();
      } else if (key === '1') {
        e.preventDefault();
        handleNavigate('home');
      } else if (key === '2') {
        e.preventDefault();
        handleNavigate('homes');
      } else if (key === '3') {
        e.preventDefault();
        handleNavigate('retirement');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleSpeak, handleNavigate, announce]);

  // Cancel narration on unmount
  useEffect(() => () => stopSpeech(), [stopSpeech]);

  const handleApplyProfile = (profile: ComfortProfile) => {
    if (profile === 'custom') return;
    setA11y(PROFILE_PRESETS[profile]);
    announce(`Applied ${profile.replace('-', ' ')} reading profile.`);
  };

  const handleFilterCareHomes = (nextType: CareType | 'All') => {
    setCareFilter(nextType);
    handleNavigate('homes');
  };

  const handleOpenBooking = (homeId?: string) => {
    setPreselectedHomeId(homeId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-primary-ink">
      {/* Screen-reader live region for route and accessibility announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Subtle golden-hour daylight wash & concentric growth rings motif */}
      <AmbientLightRings
        visible={
          a11y.ambientLight &&
          !a11y.reducedMotion &&
          a11y.colorMode !== 'hc-light'
        }
      />

      {/* Horizontal Reading Ruler overlay */}
      <ReadingRuler active={a11y.readingRuler} />

      <a href="#main-content" className="skip-link">
        Skip directly to main content
      </a>

      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <AccessibilityRibbon
        settings={a11y}
        isSpeaking={isSpeaking}
        speechPaused={speechPaused}
        speechSupported={speechSupported}
        onToggleSpeak={toggleSpeak}
        onStopSpeak={stopSpeech}
        onChange={setA11y}
        onApplyProfile={handleApplyProfile}
        onReset={() => {
          setA11y(DEFAULT_SETTINGS);
          announce('Display settings reset to default.');
        }}
        onOpenAccessibilityGuide={() => handleNavigate('accessibility')}
      />

      {/* Spatial Orientation Breadcrumbs on sub-pages */}
      {activeRoute !== 'home' && (
        <nav
          aria-label="Breadcrumb"
          className="border-b border-subtle bg-canvas"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2.5 flex items-center gap-2 text-sm text-secondary-ink">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hover:text-primary-ink underline underline-offset-4 cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-4 h-4 text-accent-gold shrink-0" aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-primary-ink">
              {ROUTE_LABELS[activeRoute]}
            </span>
          </div>
        </nav>
      )}

      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="flex-1 outline-none"
      >
        <div key={activeRoute} className={a11y.reducedMotion ? '' : 'page-enter'}>
          {activeRoute === 'home' && (
            <HomeView
              layoutMode={a11y.layoutMode}
              onNavigate={handleNavigate}
              onFilterCareHomes={handleFilterCareHomes}
              onOpenBooking={handleOpenBooking}
              onOpenFilm={() => setFilmOpen(true)}
              onOpenQr={() => setQrOpen(true)}
            />
          )}

          {activeRoute === 'homes' && (
            <CareHomesView
              key={careFilter}
              layoutMode={a11y.layoutMode}
              initialFilter={careFilter}
              onOpenBooking={handleOpenBooking}
            />
          )}

          {activeRoute === 'retirement' && (
            <RetirementView
              layoutMode={a11y.layoutMode}
              onOpenBooking={() => handleOpenBooking()}
              onOpenFilm={() => setFilmOpen(true)}
            />
          )}

          {activeRoute === 'community' && (
            <CommunityView
              layoutMode={a11y.layoutMode}
              onOpenBooking={() => handleOpenBooking()}
            />
          )}

          {activeRoute === 'story' && (
            <OurStoryView
              layoutMode={a11y.layoutMode}
              onOpenBooking={() => handleOpenBooking()}
            />
          )}

          {activeRoute === 'accessibility' && (
            <AccessibilityPage
              layoutMode={a11y.layoutMode}
              settings={a11y}
              onApplyProfile={handleApplyProfile}
              onReset={() => {
                setA11y(DEFAULT_SETTINGS);
                announce('Display settings reset to default.');
              }}
              onOpenBooking={() => handleOpenBooking()}
            />
          )}
        </div>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        onOpenQr={() => setQrOpen(true)}
        onOpenFilm={() => setFilmOpen(true)}
      />

      <FilmShowcaseModal
        open={filmOpen}
        onClose={() => setFilmOpen(false)}
        reducedMotion={a11y.reducedMotion}
        onBookFromFilm={() => handleOpenBooking()}
      />

      <QrAccessModal open={qrOpen} onClose={() => setQrOpen(false)} />

      <VisitBookingModal
        open={bookingOpen}
        preselectedHomeId={preselectedHomeId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
