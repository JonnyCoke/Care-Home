import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Compass,
  Play,
  QrCode,
  Search,
} from 'lucide-react';
import {
  CARE_HOMES,
  GOVERNANCE_METRICS,
  MEDIA_ASSETS,
  REVIEWS,
} from '../data/aureliaData';
import { CareType, LayoutMode, PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  layoutMode: LayoutMode;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onFilterCareHomes: (careType: CareType | 'All') => void;
  onOpenBooking: (homeId?: string) => void;
  onOpenFilm: () => void;
  onOpenQr: () => void;
}

const REVIEW_FILTERS: ('All' | CareType)[] = [
  'All',
  'Residential',
  'Dementia',
  'Nursing',
  'Respite',
];

export function HomeView({
  layoutMode,
  onNavigate,
  onFilterCareHomes,
  onOpenBooking,
  onOpenFilm,
  onOpenQr,
}: HomeViewProps) {
  const [reviewFilter, setReviewFilter] = useState<'All' | CareType>('All');

  const filteredReviews =
    reviewFilter === 'All'
      ? REVIEWS
      : REVIEWS.filter((rev) => rev.careType === reviewFilter);

  const isEditorial = layoutMode === 'editorial';
  const isEasyRead = layoutMode === 'easy-read';
  const isCalm = layoutMode === 'calm' || isEasyRead;

  const containerMax = isCalm ? 'max-w-4xl' : 'max-w-7xl';

  if (isEasyRead) {
    const easySteps = [
      {
        title: 'We are a Top 20 Care Home Group.',
        body: 'Families and residents rate us 9.7 out of 10. We do not make profit for shareholders. We spend our money on care and warm homes.',
        image: MEDIA_ASSETS.heroLounge,
        alt: 'A bright, comfortable sitting room with sunlight and garden views',
        button: 'Look at our Care Homes',
        action: () => onNavigate('homes'),
      },
      {
        title: 'Our staff are kind and patient.',
        body: 'Every resident has a named carer they know well. We listen carefully, hold hands, and give people time to smile.',
        image: MEDIA_ASSETS.compassionHands,
        alt: 'A smiling carer holding hands warmly with an older woman',
        button: 'Read our story',
        action: () => onNavigate('story'),
      },
      {
        title: 'Food is fresh and shared together.',
        body: 'Our chefs cook familiar, healthy meals every day. Family members are welcome to stay for lunch or afternoon tea.',
        image: MEDIA_ASSETS.diningBistro,
        alt: 'A clean sunlit dining room with flowers on white linen tables',
        button: 'Book a visit for tea',
        action: () => onOpenBooking(),
      },
      {
        title: 'Bedrooms are calm and open to gardens.',
        body: 'Each private suite has wide doorways, warm lighting, and gentle garden air to help you rest well.',
        image: MEDIA_ASSETS.suiteBedroom,
        alt: 'A peaceful private bedroom opening onto a lavender patio',
        button: 'Watch the 4K tour',
        action: onOpenFilm,
      },
      {
        title: 'Music and friends bring joy every week.',
        body: 'We sing together, welcome school visitors, and run free phone chats for lonely neighbours.',
        image: MEDIA_ASSETS.communityMusic,
        alt: 'Older adults smiling together around a grand piano',
        button: 'See community groups',
        action: () => onNavigate('community'),
      },
      {
        title: 'Open this website on your phone.',
        body: 'Scan our large square picture with your phone camera to keep this guide with you anywhere.',
        image: MEDIA_ASSETS.retirementCourtyard,
        alt: 'A sunny stone courtyard with lavender and benches',
        button: 'Show Mobile QR Code',
        action: onOpenQr,
      },
    ];

    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10 lg:py-14 space-y-10">
        <header className="space-y-3 border-b border-subtle pb-8">
          <p className="text-sm font-semibold text-accent-gold">
            Easy Read Guide · Plain English
          </p>
          <h1
            id="hero-headline"
            className="font-display text-4xl sm:text-5xl font-semibold text-primary-ink leading-tight"
          >
            Welcome to Aurelia Care.
          </h1>
          <p className="text-lg text-secondary-ink leading-relaxed max-w-2xl">
            Short sentences and clear pictures to help you find the right care home quickly and calmly.
          </p>
        </header>

        <div className="space-y-8">
          {easySteps.map((step, idx) => (
            <section
              key={step.title}
              aria-label={`Section ${idx + 1}: ${step.title}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-elevated themed-card-border p-5 sm:p-6"
            >
              <div className="md:col-span-5 aspect-[4/3] overflow-hidden bg-surface border border-subtle">
                <SafeImage
                  src={step.image}
                  alt={step.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 space-y-4">
                <p className="font-mono text-sm font-semibold text-accent-gold tabular-nums">
                  Part {idx + 1} of {easySteps.length}
                </p>
                <h2 className="font-display text-3xl font-semibold text-primary-ink leading-snug">
                  {step.title}
                </h2>
                <p className="text-lg text-secondary-ink leading-relaxed">
                  {step.body}
                </p>
                <button
                  type="button"
                  onClick={step.action}
                  className="inline-flex items-center gap-2 min-h-[52px] px-6 text-base font-semibold bg-cta cursor-pointer"
                >
                  {step.button}
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-20 lg:space-y-28">
      {/* 1. HERO SECTION — adapts genuinely across Editorial / Calm Single / Spacious Grid */}
      <section aria-labelledby="hero-headline" className={`${containerMax} mx-auto px-5 sm:px-8 pt-6 lg:pt-10`}>
        {isEditorial && (
          <div className="relative">
            {/* Full-width 16:9 high-res image */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] w-full overflow-hidden bg-surface themed-card-border">
              <SafeImage
                src={MEDIA_ASSETS.heroLounge}
                alt="Sunlit oak-beamed lounge at Aurelia Care overlooking tranquil manicured gardens"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle protective gradient strictly along lower-left corner */}
              <div
                className="hidden md:block absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top right, rgba(20, 16, 12, 0.55) 0%, rgba(20, 16, 12, 0.12) 38%, transparent 70%)',
                }}
              />
            </div>

            {/* Creative Multi-Layered Editorial Plaque overlapping <= 24% of image corner on desktop */}
            <div className="relative md:absolute md:bottom-0 md:left-0 md:max-w-[56%] lg:max-w-[48%] bg-overlay-card backdrop-blur-md p-6 sm:p-8 lg:p-10 themed-card-border md:border-b-0 md:border-l-0 -mt-6 md:mt-0 mx-3 md:mx-0">
              <p className="text-xs sm:text-sm font-medium text-accent-plum mb-2.5">
                Aurelia House, Bath · CQC Rated Outstanding
              </p>
              <h1
                id="hero-headline"
                className="font-display text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.1] tracking-tight text-primary-ink headline-balance"
              >
                A warm place to feel safe, valued, and truly at home.
              </h1>
              <p className="text-[15px] sm:text-base text-secondary-ink mt-4 leading-relaxed max-w-xl">
                Personal residential, nursing, specialist dementia, and short-stay respite care delivered around the clock by people who genuinely know every resident’s story.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('homes')}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold bg-cta cursor-pointer whitespace-nowrap"
                >
                  Explore Suites & Care
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenFilm}
                  className="inline-flex items-center gap-2 min-h-[48px] px-3 py-2 text-sm sm:text-base font-semibold text-accent-gold hover:underline underline-offset-8 whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  Watch 4K Film Tour
                </button>
              </div>
            </div>
          </div>
        )}

        {isCalm && (
          <div className="space-y-8">
            <div className="space-y-5 max-w-2xl">
              <p className="text-sm font-medium text-accent-gold">
                Top 20 Care Home Group · 9.7 / 10 Family Rating
              </p>
              <h1
                id="hero-headline"
                className="font-display text-4xl sm:text-5xl font-medium leading-[1.12] text-primary-ink headline-balance"
              >
                Warmth, dignity, and quiet excellence in every stage of later life.
              </h1>
              <p className="text-lg text-secondary-ink leading-relaxed">
                Calm, easy-to-read guidance to help you explore our residential, nursing, dementia, and retirement living communities with complete peace of mind.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('homes')}
                  className="inline-flex items-center gap-2 min-h-[52px] px-7 text-base font-semibold bg-cta cursor-pointer"
                >
                  Find a Care Home
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenFilm}
                  className="inline-flex items-center gap-2 min-h-[52px] px-5 text-base font-semibold border border-strong text-primary-ink hover:bg-surface cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current text-accent-gold" aria-hidden="true" />
                  Watch 4K Film Tour
                </button>
              </div>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden themed-card-border bg-surface">
              <SafeImage
                src={MEDIA_ASSETS.heroLounge}
                alt="Sunlit oak-beamed lounge at Aurelia Care overlooking tranquil manicured gardens"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {layoutMode === 'grid' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between bg-surface themed-card-border p-8 lg:p-10">
              <div className="space-y-4">
                <p className="text-sm font-medium text-accent-gold">
                  Top 20 Care Home Group · UK & Europe
                </p>
                <h1
                  id="hero-headline"
                  className="font-display text-4xl lg:text-5xl font-medium leading-[1.1] text-primary-ink headline-balance"
                >
                  Warmth, dignity, and quiet excellence in later life.
                </h1>
                <p className="text-base text-secondary-ink leading-relaxed">
                  Award-winning care homes shaped by over 6,420 independent resident and family reviews. Clear options, zero pressure, and every destination within two clicks.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('homes')}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 text-sm sm:text-base font-semibold bg-cta cursor-pointer"
                >
                  Find a Care Home
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenFilm}
                  className="inline-flex items-center gap-2 min-h-[48px] px-5 text-sm sm:text-base font-semibold border border-strong text-primary-ink hover:bg-elevated cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current text-accent-gold" aria-hidden="true" />
                  4K Film Tour
                </button>
              </div>
            </div>
            <div className="lg:col-span-7 overflow-hidden themed-card-border min-h-[300px]">
              <SafeImage
                src={MEDIA_ASSETS.heroLounge}
                alt="Sunlit oak-beamed lounge at Aurelia Care overlooking tranquil manicured gardens"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
      </section>

      {/* 2. TWO-CLICK STRESS-FREE PATHWAY BAR */}
      <section aria-label="Quick 2-click navigation pathways" className={`${containerMax} mx-auto px-5 sm:px-8 -mt-10 lg:-mt-16`}>
        <div
          className={`grid gap-0 bg-elevated themed-card-border divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] ${
            isCalm ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigate('homes')}
            className="text-left p-6 hover:bg-surface transition-colors flex flex-col gap-2 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-accent-gold">
              <Search className="w-5 h-5" aria-hidden="true" />
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
            <span className="font-display text-2xl font-medium text-primary-ink">Suites & Care</span>
            <span className="text-sm text-secondary-ink">View {CARE_HOMES.length} wings & suites</span>
          </button>

          <button
            type="button"
            onClick={() => onFilterCareHomes('Dementia')}
            className="text-left p-6 hover:bg-surface transition-colors flex flex-col gap-2 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-accent-gold">
              <Compass className="w-5 h-5" aria-hidden="true" />
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
            <span className="font-display text-2xl font-medium text-primary-ink">Specialist Care</span>
            <span className="text-sm text-secondary-ink">Dementia, nursing & respite</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="text-left p-6 hover:bg-surface transition-colors flex flex-col gap-2 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-accent-gold">
              <Calendar className="w-5 h-5" aria-hidden="true" />
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
            <span className="font-display text-2xl font-medium text-primary-ink">Book a Visit</span>
            <span className="text-sm text-secondary-ink">Two-step private tea booking</span>
          </button>

          <button
            type="button"
            onClick={onOpenQr}
            className="text-left p-6 hover:bg-surface transition-colors flex flex-col gap-2 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-accent-gold">
              <QrCode className="w-5 h-5" aria-hidden="true" />
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
            <span className="font-display text-2xl font-medium text-primary-ink">Mobile QR Code</span>
            <span className="text-sm text-secondary-ink">Open & share public URL</span>
          </button>
        </div>
      </section>

      {/* 3. TOP 20 RECOGNITION & COMPASSION PROOF */}
      <section aria-labelledby="recognition-heading" className={`${containerMax} mx-auto px-5 sm:px-8`}>
        <div
          className={`grid gap-10 lg:gap-14 items-center ${
            isCalm ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
          }`}
        >
          {/* Editorial Overlapping Photo */}
          <div className={isCalm ? 'w-full' : 'lg:col-span-6 relative'}>
            <div className="aspect-[4/3] overflow-hidden themed-card-border bg-surface">
              <SafeImage
                src={MEDIA_ASSETS.compassionHands}
                alt="Compassionate care specialist laughing and holding hands with a smiling resident in a sunlit conservatory"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {isEditorial && (
              <div className="relative md:absolute md:-bottom-6 md:-right-6 md:max-w-[260px] bg-deep text-on-deep p-6 themed-card-border -mt-8 md:mt-0 mx-4 md:mx-0">
                <p className="font-mono text-3xl font-medium text-accent-on-deep tabular-nums">
                  9.9 / 10
                </p>
                <p className="text-sm text-on-deep mt-1 leading-snug">
                  Average independent score across 486 family reviews
                </p>
              </div>
            )}
          </div>

          {/* Recognition Narrative */}
          <div className={`${isCalm ? 'w-full' : 'lg:col-span-6'} space-y-6`}>
            <p className="text-sm font-medium text-accent-plum">
              Trusted by Bath Families for 32 Years
            </p>
            <h2
              id="recognition-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-primary-ink headline-balance"
            >
              Clinical peace of mind wrapped in genuine human warmth.
            </h2>
            <p className="text-base sm:text-[17px] text-secondary-ink leading-relaxed max-w-2xl">
              Choosing a care home is one of life’s most tender decisions. At Aurelia House, our registered nurses, dementia specialists, and hospitality team sit down with every family unhurriedly—pairing NHS-aligned clinical standards with home-cooked meals and sunlit garden living.
            </p>

            {/* Hairline quantitative row */}
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-subtle">
              {GOVERNANCE_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-xs font-medium text-muted-ink">{item.label}</dt>
                  <dd className="font-display text-3xl sm:text-4xl font-semibold text-primary-ink tabular-nums leading-none">
                    {item.value}
                  </dd>
                  <p className="text-xs text-secondary-ink pt-1">{item.context}</p>
                </div>
              ))}
            </dl>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center gap-2 text-base font-semibold text-accent-gold hover:underline underline-offset-8 cursor-pointer"
              >
                Read our governance & values
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE CARE PATHWAYS (Asymmetric Swiss Editorial Grid) */}
      <section aria-labelledby="pathways-heading" className="bg-surface border-y border-subtle py-16 lg:py-24">
        <div className={`${containerMax} mx-auto px-5 sm:px-8 space-y-12`}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-accent-gold">Tailored Care & Support</p>
              <h2
                id="pathways-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-primary-ink headline-balance"
              >
                Thoughtful settings for every chapter of later life.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('homes')}
              className="self-start md:self-end inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-accent-gold hover:underline underline-offset-8 whitespace-nowrap cursor-pointer"
            >
              Compare all care homes
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className={`grid gap-8 ${
              isCalm ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {[
              {
                title: 'Residential & Nursing Care',
                meta: '24-hour warmth · Chef-led dining',
                desc: 'Comforting private suites with round-the-clock personal care or registered nursing support in dignified, hotel-calm interiors.',
                image: MEDIA_ASSETS.diningBistro,
                imageAlt: 'Sunlit travertine dining room with ivory linen tables at Aurelia Care',
                cta: 'Explore Residential',
                action: () => onFilterCareHomes('Residential'),
              },
              {
                title: 'Specialist Dementia Sanctuaries',
                meta: 'Calm circulation · Sensory gardens',
                desc: 'Purpose-built daylight wings grounded in familiarity, music therapy, and patient one-to-one understanding.',
                image: MEDIA_ASSETS.suiteBedroom,
                imageAlt: 'Private calm bedroom suite opening onto a lavender patio',
                cta: 'Explore Dementia Care',
                action: () => onFilterCareHomes('Dementia'),
              },
              {
                title: 'Community & Retirement Living',
                meta: 'Independent living · Music & clubs',
                desc: 'Low-maintenance courtyard apartments, lively afternoon recitals, and befriending circles that keep belonging close.',
                image: MEDIA_ASSETS.communityMusic,
                imageAlt: 'Smiling older adults gathered around a grand piano for afternoon music',
                cta: 'Explore Retirement Living',
                action: () => onNavigate('retirement'),
              },
            ].map((card, idx) => (
              <article
                key={card.title}
                className="bg-elevated themed-card-border flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <SafeImage
                      src={card.image}
                      alt={card.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {isEditorial && (
                      <div className="absolute bottom-0 left-0 bg-overlay-card px-4 py-2 border-t border-r border-subtle">
                        <span className="font-mono text-xs font-medium text-accent-gold tabular-nums">
                          0{idx + 1} · {card.meta.split('·')[0].trim()}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    {!isEditorial && (
                      <p className="text-xs font-medium text-accent-gold">{card.meta}</p>
                    )}
                    <h3 className="font-display text-2xl sm:text-[26px] font-medium text-primary-ink leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-[15px] text-secondary-ink leading-relaxed">{card.desc}</p>
                  </div>
                </div>
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
                  <button
                    type="button"
                    onClick={card.action}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-accent-gold hover:underline underline-offset-8 cursor-pointer"
                  >
                    {card.cta}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VOICES FROM FAMILIES & RESIDENTS (MHA-inspired Filterable Review Tabs) */}
      <section
        id="reviews-section"
        aria-labelledby="reviews-heading"
        className={`${containerMax} mx-auto px-5 sm:px-8 space-y-10 scroll-mt-24`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-accent-plum">
              Independent Verified Feedback · 9.9 / 10 Carehome Rating
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-primary-ink headline-balance"
            >
              Stories shared by our residents and their families.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter family reviews by care type"
            className="flex flex-wrap gap-1.5 p-1 bg-surface themed-card-border"
          >
            {REVIEW_FILTERS.map((filter) => {
              const active = reviewFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setReviewFilter(filter)}
                  className={`min-h-[40px] px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'bg-cta' : 'text-secondary-ink hover:text-primary-ink'
                  }`}
                >
                  {filter === 'All' ? 'All Reviews' : filter}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            isCalm ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredReviews.map((review) => (
            <figure
              key={review.id}
              className="bg-elevated themed-card-border p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-subtle">
                  <span className="text-xs font-medium text-accent-gold">
                    {review.careType} Care · {review.date}
                  </span>
                  <span className="font-mono text-base font-semibold text-primary-ink tabular-nums">
                    {review.score} / 10
                  </span>
                </div>
                <blockquote className="font-display text-[22px] sm:text-2xl italic leading-snug text-primary-ink">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="text-sm text-secondary-ink space-y-0.5">
                <p className="font-semibold text-primary-ink">
                  {review.author} · {review.relation}
                </p>
                <p>{review.homeName}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 6. PEACEFUL INVITATION CTA */}
      <section className={`${containerMax} mx-auto px-5 sm:px-8`}>
        <div className="bg-surface themed-card-border p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-accent-gold">Whenever You Are Ready</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink headline-balance">
              Visit any residence for an unhurried cup of tea.
            </h2>
            <p className="text-base text-secondary-ink leading-relaxed">
              Meet the home manager, walk the gardens, and ask every question in confidence—no sales pressure, ever.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="min-h-[52px] px-7 text-base font-semibold bg-cta cursor-pointer whitespace-nowrap"
            >
              Book a Private Visit
            </button>
            <button
              type="button"
              onClick={onOpenFilm}
              className="min-h-[52px] px-6 text-base font-semibold border border-strong text-primary-ink hover:bg-elevated cursor-pointer whitespace-nowrap"
            >
              Preview 4K Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
