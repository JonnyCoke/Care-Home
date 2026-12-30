import { GOVERNANCE_METRICS, MEDIA_ASSETS } from '../data/aureliaData';
import { LayoutMode } from '../types';
import { SafeImage } from './SafeImage';

interface OurStoryViewProps {
  layoutMode: LayoutMode;
  onOpenBooking: () => void;
}

const TIMELINE = [
  {
    year: '1994',
    title: 'Opened as a family-run home in Bath',
    text: 'Founded inside a restored Bath stone manor house with one clear promise: every resident is known by name, story, and favourite cup of tea.',
  },
  {
    year: '2006',
    title: 'Dedicated Willow Memory & Dementia Wing',
    text: 'Created a daylight-filled household wing surrounded by a circular sensory lavender garden to replace institutional corridors.',
  },
  {
    year: '2018',
    title: 'Awarded CQC Outstanding rating',
    text: 'Recognised across Safe, Caring, Effective, Responsive, and Well-Led inspections with special praise for kindness and family trust.',
  },
  {
    year: '2026',
    title: '9.9 / 10 Family Review Score',
    text: 'Consistently rated among the most loved individual care homes in Somerset across 486 verified resident and family stories.',
  },
];

const PRINCIPLES = [
  {
    index: '01',
    title: 'Consistent Named Key Carers',
    body: 'We maintain a calm 1:4 daytime carer ratio and invest deeply in long-serving nurses so familiar faces greet residents morning and night.',
  },
  {
    index: '02',
    title: 'Respecting Mind, Body & Spirit',
    body: 'Care encompasses much more than clinical notes. Music therapy, garden walks, quiet reflection, and unhurried conversation sit at the heart of every day.',
  },
  {
    index: '03',
    title: 'NHS-Aligned Clinical Safety',
    body: '24-hour registered nursing, weekly GP rounds, pharmacy oversight, and transparent care plans shared closely with relatives.',
  },
  {
    index: '04',
    title: 'Accessible for Everyone',
    body: 'From level-access garden thresholds to this WCAG 2.1 AAA website, every detail removes friction and anxiety for older adults and their families.',
  },
];

export function OurStoryView({ layoutMode, onOpenBooking }: OurStoryViewProps) {
  const isCalm = layoutMode === 'calm';
  const containerMax = isCalm ? 'max-w-4xl' : 'max-w-7xl';

  return (
    <div className={`${containerMax} mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16 lg:space-y-24`}>
      {/* Header */}
      <section className="space-y-6 max-w-3xl">
        <p className="text-sm font-medium text-accent-plum">
          Our Home · Leadership · Bath, Somerset
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-primary-ink leading-[1.08] headline-balance">
          Thirty-two years caring for Bath families like our own.
        </h1>
        <p className="text-base sm:text-lg text-secondary-ink leading-relaxed">
          Aurelia House exists for one quiet purpose: to offer older people and their families a place filled with clinical confidence, genuine love, and timeless calm.
        </p>
      </section>

      {/* Metrics row */}
      <section className="bg-surface themed-card-border p-8 sm:p-10">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {GOVERNANCE_METRICS.map((m) => (
            <div key={m.label} className="space-y-1.5">
              <dt className="text-xs font-medium text-muted-ink">{m.label}</dt>
              <dd className="font-display text-4xl font-semibold text-primary-ink tabular-nums">
                {m.value}
              </dd>
              <p className="text-xs text-secondary-ink">{m.context}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* Image + Principles */}
      <section
        className={`grid gap-10 lg:gap-14 items-start ${
          isCalm ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        <div className={isCalm ? 'w-full' : 'lg:col-span-5'}>
          <div className="aspect-[4/3] overflow-hidden themed-card-border bg-surface">
            <SafeImage
              src={MEDIA_ASSETS.compassionHands}
              alt="Care specialist gently holding hands with a smiling elderly resident"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="text-xs italic text-muted-ink mt-3">
            Fig. 1 — Morning companionship inside the Willow Conservatory, Aurelia House.
          </p>
        </div>

        <div className={`${isCalm ? 'w-full' : 'lg:col-span-7'} grid grid-cols-1 sm:grid-cols-2 gap-8`}>
          {PRINCIPLES.map((item) => (
            <article key={item.index} className="space-y-2.5 pt-4 border-t border-subtle">
              <p className="font-mono text-xs text-accent-gold">{item.index}</p>
              <h2 className="font-display text-2xl font-medium text-primary-ink">
                {item.title}
              </h2>
              <p className="text-[15px] text-secondary-ink leading-relaxed">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="space-y-8">
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
          Milestones of care
        </h2>
        <ol className="divide-y divide-[var(--border-subtle)] border-y border-subtle">
          {TIMELINE.map((step) => (
            <li
              key={step.year}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <span className="md:col-span-2 font-mono text-xl font-semibold text-accent-gold tabular-nums">
                {step.year}
              </span>
              <div className="md:col-span-10 space-y-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-primary-ink">
                  {step.title}
                </h3>
                <p className="text-base text-secondary-ink max-w-2xl leading-relaxed">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="bg-surface themed-card-border p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="font-display text-3xl font-medium text-primary-ink">
            Speak with our welcome team
          </h2>
          <p className="text-base text-secondary-ink">
            Arrange a calm visit or request our annual care quality & governance report.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenBooking}
          className="min-h-[52px] px-7 text-base font-semibold bg-cta cursor-pointer whitespace-nowrap"
        >
          Book a Visit
        </button>
      </section>
    </div>
  );
}
