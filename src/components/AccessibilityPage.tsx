import {
  CheckCircle2,
  Eye,
  Keyboard,
  Laptop,
  Phone,
  RotateCcw,
  Smartphone,
  Volume2,
} from 'lucide-react';
import { AccessibilitySettings, ComfortProfile, LayoutMode } from '../types';

interface AccessibilityPageProps {
  layoutMode: LayoutMode;
  settings: AccessibilitySettings;
  onApplyProfile: (profile: ComfortProfile) => void;
  onReset: () => void;
  onOpenBooking: () => void;
}

const KEYBOARD_SHORTCUTS = [
  { keys: 'Tab / Shift + Tab', action: 'Move forward or backward through every button, link, and control' },
  { keys: 'Enter / Space', action: 'Open the focused page, tab, or dialog' },
  { keys: 'Esc', action: 'Close any open modal, film tour, or QR code sheet immediately' },
  { keys: 'Alt + R', action: 'Turn the Reading Ruler focus band on or off' },
  { keys: 'Alt + S', action: 'Start or stop Read Aloud narration for the current page' },
  { keys: 'Alt + 1 / 2 / 3', action: 'Jump directly to Home, Care Homes, or Retirement Living' },
];

const DEVICE_TIPS = [
  {
    platform: 'iPhone & iPad',
    icon: Smartphone,
    steps: [
      'Open Settings, then tap Accessibility and Display & Text Size.',
      'Enable Larger Text or Bold Text to scale every app effortlessly.',
      'Turn on VoiceOver or Spoken Content to have pages read aloud.',
    ],
  },
  {
    platform: 'Windows & Edge / Chrome',
    icon: Laptop,
    steps: [
      'Press Ctrl and + together to zoom any page smoothly up to 200%.',
      'Press Windows Key + U to open Narrator, Magnifier, and High Contrast.',
      'Press F7 in Edge or Chrome to enable Caret Browsing with arrow keys.',
    ],
  },
  {
    platform: 'Mac & Safari',
    icon: Eye,
    steps: [
      'Press Command and + to enlarge text without losing crisp sharpness.',
      'Open System Settings → Accessibility → Spoken Content to read selections.',
      'Use Reduce Motion in Display settings for calm, still page transitions.',
    ],
  },
];

export function AccessibilityPage({
  layoutMode,
  settings,
  onApplyProfile,
  onReset,
  onOpenBooking,
}: AccessibilityPageProps) {
  const isCalm = layoutMode === 'calm' || layoutMode === 'easy-read';
  const containerMax = isCalm ? 'max-w-4xl' : 'max-w-7xl';

  return (
    <div className={`${containerMax} mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16 lg:space-y-20`}>
      {/* Plain-English Hero */}
      <header className="space-y-5 max-w-3xl">
        <p className="text-sm font-medium text-accent-gold">
          Accessibility Promise & Device Comfort Guide
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-primary-ink leading-[1.1] headline-balance">
          Built to welcome every reader, on every screen and device.
        </h1>
        <p className="text-base sm:text-lg text-secondary-ink leading-relaxed">
          We design Aurelia Care to exceed WCAG 2.1 AAA standards natively—without fragile overlays. Whether you browse with a screen reader, keyboard only, large zoom, or speech narration, every feature works quietly and reliably.
        </p>
      </header>

      {/* Instant 1-Click Comfort Profiles */}
      <section aria-labelledby="profiles-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2">
            <h2 id="profiles-heading" className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
              One-click comfort profiles
            </h2>
            <p className="text-base text-secondary-ink">
              Choose a tailored reading setup immediately—or customise individual switches in the Comfort Bar above.
            </p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent-gold hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset to Luxury Default
          </button>
        </div>

        <div className={`grid gap-5 ${isCalm ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
          {[
            {
              id: 'default' as ComfortProfile,
              title: 'Luxury Default',
              desc: 'Warm ivory canvas, editorial serif typography, and calm multi-layered Swiss framing.',
            },
            {
              id: 'low-vision' as ComfortProfile,
              title: 'Low Vision',
              desc: '140% text scale, pure High Contrast Light theme (21:1), bold borders, and Atkinson Hyperlegible font.',
            },
            {
              id: 'dyslexia' as ComfortProfile,
              title: 'Dyslexia Friendly',
              desc: 'Soft low-glare sepia paper, Atkinson Hyperlegible font, relaxed spacing, and active Reading Ruler.',
            },
            {
              id: 'dementia-calm' as ComfortProfile,
              title: 'Easy Read & Calm',
              desc: '125% text size, picture-beside-text Easy Read layout, zero motion, and plain short sentences.',
            },
          ].map((profile) => {
            const active = settings.activeProfile === profile.id;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => onApplyProfile(profile.id)}
                aria-pressed={active}
                className={`text-left p-6 themed-card-border transition-colors flex flex-col justify-between gap-4 cursor-pointer ${
                  active ? 'bg-deep text-on-deep' : 'bg-elevated text-primary-ink hover:bg-surface'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-medium">{profile.title}</span>
                    {active && <CheckCircle2 className="w-5 h-5 text-accent-on-deep shrink-0" aria-hidden="true" />}
                  </div>
                  <p className={`text-sm leading-relaxed ${active ? 'text-on-deep-muted' : 'text-secondary-ink'}`}>
                    {profile.desc}
                  </p>
                </div>
                <span className={`text-xs font-semibold ${active ? 'text-accent-on-deep' : 'text-accent-gold'}`}>
                  {active ? 'Currently Active' : 'Apply Profile'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Our Accessibility Standards */}
      <section className="bg-surface themed-card-border p-8 sm:p-10 space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
          What we commit to testing & maintaining
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Eye className="w-6 h-6 text-accent-gold" aria-hidden="true" />
            <h3 className="font-display text-2xl font-medium text-primary-ink">
              WCAG 2.1 AAA Contrast & 200% Zoom
            </h3>
            <p className="text-[15px] text-secondary-ink leading-relaxed">
              Every colour theme guarantees at least a 7:1 contrast ratio for normal body text, scaling cleanly up to 200% without horizontal scrolling or clipped labels.
            </p>
          </div>
          <div className="space-y-2">
            <Volume2 className="w-6 h-6 text-accent-gold" aria-hidden="true" />
            <h3 className="font-display text-2xl font-medium text-primary-ink">
              Built-in Speech & Easy Read
            </h3>
            <p className="text-[15px] text-secondary-ink leading-relaxed">
              Click “Listen” in the Comfort Bar to hear the active page read aloud at your preferred pace, or switch to Easy Read for short, illustrated blocks.
            </p>
          </div>
          <div className="space-y-2">
            <Keyboard className="w-6 h-6 text-accent-gold" aria-hidden="true" />
            <h3 className="font-display text-2xl font-medium text-primary-ink">
              Screen Readers & Keyboard Flow
            </h3>
            <p className="text-[15px] text-secondary-ink leading-relaxed">
              Structured semantic landmarks, descriptive alt text, polite live-region announcements, skip links, and bold 3px focus indicators throughout.
            </p>
          </div>
        </div>
      </section>

      {/* Keyboard Shortcuts Table */}
      <section className="space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
          Keyboard shortcuts
        </h2>
        <div className="overflow-x-auto themed-card-border bg-elevated">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-subtle bg-surface">
                <th scope="col" className="py-4 px-5 text-sm font-semibold text-primary-ink">
                  Keys
                </th>
                <th scope="col" className="py-4 px-5 text-sm font-semibold text-primary-ink">
                  What it does
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {KEYBOARD_SHORTCUTS.map((row) => (
                <tr key={row.keys}>
                  <td className="py-4 px-5 font-mono text-sm font-medium text-accent-gold whitespace-nowrap">
                    {row.keys}
                  </td>
                  <td className="py-4 px-5 text-[15px] text-secondary-ink">
                    {row.action}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Adjust Your Own Device (My Computer My Way style) */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-accent-gold">Tailor Your Own Device</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
            Helpful settings on your phone, tablet, or computer
          </h2>
        </div>

        <div className={`grid gap-6 ${isCalm ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
          {DEVICE_TIPS.map((tip) => {
            const Icon = tip.icon;
            return (
              <article key={tip.platform} className="bg-elevated themed-card-border p-7 space-y-4">
                <div className="flex items-center gap-3 text-accent-gold">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-medium text-primary-ink">
                    {tip.platform}
                  </h3>
                </div>
                <ol className="space-y-2.5 text-[15px] text-secondary-ink leading-relaxed list-decimal list-inside">
                  {tip.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
      </section>

      {/* Feedback & Human Support */}
      <section className="bg-surface themed-card-border p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl font-medium text-primary-ink">
            Need a large-print guide, Braille copy, or human help?
          </h2>
          <p className="text-base text-secondary-ink">
            Our welcome team happily sends printed large-print brochures by post or talks you through every page by telephone.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="min-h-[48px] px-6 text-sm sm:text-base font-semibold bg-cta cursor-pointer whitespace-nowrap"
          >
            Request Accessible Brochure
          </button>
          <a
            href="tel:08000482026"
            className="inline-flex items-center gap-2 min-h-[48px] px-5 text-sm sm:text-base font-semibold border border-strong text-primary-ink hover:bg-elevated whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-accent-gold" aria-hidden="true" />
            0800 048 2026
          </a>
        </div>
      </section>
    </div>
  );
}
