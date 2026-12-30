import { useState } from 'react';
import {
  BookOpen,
  Contrast,
  LayoutGrid,
  Minus,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Square,
  Type,
  Volume2,
  Pause,
} from 'lucide-react';
import {
  AccessibilitySettings,
  ColorMode,
  ComfortProfile,
  LayoutMode,
} from '../types';

interface AccessibilityRibbonProps {
  settings: AccessibilitySettings;
  isSpeaking: boolean;
  speechPaused: boolean;
  speechSupported: boolean;
  onToggleSpeak: () => void;
  onStopSpeak: () => void;
  onChange: (next: AccessibilitySettings) => void;
  onApplyProfile: (profile: ComfortProfile) => void;
  onReset: () => void;
  onOpenAccessibilityGuide: () => void;
}

const COLOR_MODES: { id: ColorMode; label: string; shortLabel: string }[] = [
  { id: 'heritage-blue', label: 'Trusted Care Blue & Gold (15.8:1 AAA)', shortLabel: 'Care Blue' },
  { id: 'ivory', label: 'Warm Ivory (17:1 AAA)', shortLabel: 'Ivory' },
  { id: 'hc-light', label: 'High Contrast Light (21:1 AAA)', shortLabel: 'High Light' },
  { id: 'hc-dark', label: 'Midnight Navy Gold (18.4:1 AAA)', shortLabel: 'Dark Navy' },
  { id: 'sepia', label: 'Soft Sepia Calm (14.8:1 AAA)', shortLabel: 'Sepia' },
];

const LAYOUT_MODES: { id: LayoutMode; label: string }[] = [
  { id: 'editorial', label: 'Editorial' },
  { id: 'easy-read', label: 'Easy Read' },
  { id: 'calm', label: 'Calm' },
  { id: 'grid', label: 'Grid' },
];

const PROFILES: { id: ComfortProfile; label: string }[] = [
  { id: 'default', label: 'Luxury Default' },
  { id: 'low-vision', label: 'Low Vision' },
  { id: 'dyslexia', label: 'Dyslexia Friendly' },
  { id: 'dementia-calm', label: 'Easy Read & Calm' },
];

export function AccessibilityRibbon({
  settings,
  isSpeaking,
  speechPaused,
  speechSupported,
  onToggleSpeak,
  onStopSpeak,
  onChange,
  onApplyProfile,
  onReset,
  onOpenAccessibilityGuide,
}: AccessibilityRibbonProps) {
  const [expanded, setExpanded] = useState(false);

  const updateFontScale = (next: number) => {
    const clamped = Math.max(100, Math.min(200, next));
    onChange({ ...settings, fontScale: clamped, activeProfile: 'custom' });
  };

  return (
    <section
      aria-label="Reading comfort, text size, audio narration, contrast, and layout controls"
      className="bg-surface border-b border-subtle"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
          {/* Left: Text Size 100%–200% + Read Aloud */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink whitespace-nowrap">
                <Type className="w-4 h-4 text-accent-gold" aria-hidden="true" />
                Text
              </span>
              <button
                type="button"
                onClick={() => updateFontScale(settings.fontScale - 10)}
                disabled={settings.fontScale <= 100}
                aria-label="Decrease text size"
                className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-strong bg-elevated text-primary-ink disabled:opacity-40 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                id="a11y-font-slider"
                type="range"
                min={100}
                max={200}
                step={10}
                value={settings.fontScale}
                onChange={(e) => updateFontScale(Number(e.target.value))}
                aria-label="Adjust website text size from 100 percent to 200 percent"
                className="a11y-slider w-24 sm:w-32"
              />
              <button
                type="button"
                onClick={() => updateFontScale(settings.fontScale + 10)}
                disabled={settings.fontScale >= 200}
                aria-label="Increase text size"
                className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-strong bg-elevated text-primary-ink disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <span
                aria-live="polite"
                className="font-mono text-sm font-medium text-accent-gold tabular-nums min-w-[3.1rem]"
              >
                {settings.fontScale}%
              </span>
            </div>

            {speechSupported && (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onToggleSpeak}
                  className={`inline-flex items-center gap-2 min-h-[36px] px-3.5 text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    isSpeaking
                      ? 'bg-cta border-strong'
                      : 'bg-elevated border-subtle text-primary-ink hover:border-strong'
                  }`}
                >
                  {isSpeaking && !speechPaused ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      Pause Audio
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-accent-gold" aria-hidden="true" />
                      {isSpeaking ? 'Resume' : 'Listen'}
                    </>
                  )}
                </button>
                {isSpeaking && (
                  <button
                    type="button"
                    onClick={onStopSpeak}
                    aria-label="Stop reading aloud"
                    className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-strong bg-elevated text-primary-ink cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Layout, Contrast & Comfort Studio Toggle */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-1.5">
              <LayoutGrid className="w-4 h-4 text-accent-gold shrink-0" aria-hidden="true" />
              <div
                role="group"
                aria-label="Page layout mode"
                className="inline-flex border border-subtle bg-elevated overflow-x-auto max-w-full"
              >
                {LAYOUT_MODES.map((mode) => {
                  const active = settings.layoutMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() =>
                        onChange({ ...settings, layoutMode: mode.id, activeProfile: 'custom' })
                      }
                      aria-pressed={active}
                      className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active ? 'bg-cta' : 'text-secondary-ink hover:text-primary-ink'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <Contrast className="w-4 h-4 text-accent-gold shrink-0" aria-hidden="true" />
              <div
                role="group"
                aria-label="WCAG 2.1 AAA colour contrast mode"
                className="inline-flex border border-subtle bg-elevated overflow-x-auto max-w-full"
              >
                {COLOR_MODES.map((mode) => {
                  const active = settings.colorMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() =>
                        onChange({ ...settings, colorMode: mode.id, activeProfile: 'custom' })
                      }
                      aria-pressed={active}
                      title={mode.label}
                      className={`px-2.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active ? 'bg-cta' : 'text-secondary-ink hover:text-primary-ink'
                      }`}
                    >
                      {mode.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-accent-gold hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              {expanded ? 'Hide Studio' : 'Comfort Studio'}
            </button>
          </div>
        </div>

        {/* Expanded Comfort Studio (1-Click Profiles + Assistive Tools) */}
        {expanded && (
          <div className="mt-4 pt-4 border-t border-subtle space-y-5">
            {/* Quick Profiles Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-semibold text-muted-ink shrink-0">
                One-Click Profiles:
              </span>
              <div className="flex flex-wrap gap-2">
                {PROFILES.map((profile) => {
                  const active = settings.activeProfile === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => onApplyProfile(profile.id)}
                      aria-pressed={active}
                      className={`min-h-[38px] px-3.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-cta border-strong'
                          : 'bg-elevated border-subtle text-primary-ink hover:border-strong'
                      }`}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Individual Assistive Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <label className="flex items-center gap-2.5 p-3 bg-elevated border border-subtle text-sm font-medium text-primary-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.readableFont}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      readableFont: e.target.checked,
                      activeProfile: 'custom',
                    })
                  }
                  className="w-4 h-4 accent-[var(--accent-fill)] cursor-pointer shrink-0"
                />
                High-legibility font
              </label>

              <label className="flex items-center gap-2.5 p-3 bg-elevated border border-subtle text-sm font-medium text-primary-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.readingRuler}
                  onChange={(e) =>
                    onChange({ ...settings, readingRuler: e.target.checked })
                  }
                  className="w-4 h-4 accent-[var(--accent-fill)] cursor-pointer shrink-0"
                />
                Reading ruler band
              </label>

              <label className="flex items-center gap-2.5 p-3 bg-elevated border border-subtle text-sm font-medium text-primary-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.highlightLinks}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      highlightLinks: e.target.checked,
                      activeProfile: 'custom',
                    })
                  }
                  className="w-4 h-4 accent-[var(--accent-fill)] cursor-pointer shrink-0"
                />
                Underline all links
              </label>

              <label className="flex items-center gap-2.5 p-3 bg-elevated border border-subtle text-sm font-medium text-primary-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.relaxedSpacing}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      relaxedSpacing: e.target.checked,
                      activeProfile: 'custom',
                    })
                  }
                  className="w-4 h-4 accent-[var(--accent-fill)] cursor-pointer shrink-0"
                />
                Relaxed line spacing
              </label>

              <label className="flex items-center gap-2.5 p-3 bg-elevated border border-subtle text-sm font-medium text-primary-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.ambientLight}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      ambientLight: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[var(--accent-fill)] cursor-pointer shrink-0"
                />
                Daylight & growth rings
              </label>

              <label className="flex items-center gap-2.5 p-3 bg-elevated border border-subtle text-sm font-medium text-primary-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.reducedMotion}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      reducedMotion: e.target.checked,
                      activeProfile: 'custom',
                    })
                  }
                  className="w-4 h-4 accent-[var(--accent-fill)] cursor-pointer shrink-0"
                />
                Pause gentle motion
              </label>
            </div>

            {/* Footer actions inside studio */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-4">
                {speechSupported && (
                  <div className="inline-flex items-center gap-2 text-sm text-secondary-ink">
                    <span>Speech pace:</span>
                    {[
                      { val: 0.8, label: 'Calm 0.8×' },
                      { val: 1.0, label: 'Normal 1×' },
                      { val: 1.2, label: 'Brisk 1.2×' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => onChange({ ...settings, speechRate: opt.val })}
                        aria-pressed={settings.speechRate === opt.val}
                        className={`px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                          settings.speechRate === opt.val
                            ? 'bg-cta border-strong'
                            : 'bg-elevated border-subtle text-primary-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    onOpenAccessibilityGuide();
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-gold hover:underline underline-offset-4 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  Accessibility & Device Guide
                </button>
              </div>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-accent-gold underline underline-offset-4 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset Defaults
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
