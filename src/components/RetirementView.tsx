import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, RETIREMENT_RESIDENCES } from '../data/aureliaData';
import { LayoutMode } from '../types';
import { SafeImage } from './SafeImage';

interface RetirementViewProps {
  layoutMode: LayoutMode;
  onOpenBooking: () => void;
  onOpenFilm: () => void;
}

export function RetirementView({
  layoutMode,
  onOpenBooking,
  onOpenFilm,
}: RetirementViewProps) {
  const isCalm = layoutMode === 'calm';
  const containerMax = isCalm ? 'max-w-4xl' : 'max-w-7xl';

  return (
    <div className={`${containerMax} mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16`}>
      {/* Hero */}
      <section className="space-y-8">
        <div className="space-y-4 max-w-3xl">
          <p className="text-sm font-medium text-accent-plum">
            Daily Life · Aurelia House, Bath
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-primary-ink leading-[1.1] headline-balance">
            An unhurried rhythm shaped around morning light, good food, and warm company.
          </h1>
          <p className="text-base sm:text-lg text-secondary-ink leading-relaxed">
            Every day follows the resident’s own pace—from morning papers in the oak conservatory and chef-prepared lunches to afternoon piano recitals and quiet garden strolls.
          </p>
        </div>

        <div className="relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden themed-card-border bg-surface">
          <SafeImage
            src={MEDIA_ASSETS.retirementCourtyard}
            alt="Cotswold limestone courtyard surrounded by lavender and olive trees at Aurelia House"
            className="w-full h-full object-cover"
          />
          {layoutMode === 'editorial' && (
            <div className="hidden md:block absolute bottom-0 right-0 max-w-md bg-overlay-card p-6 border-t border-l border-subtle">
              <p className="font-display text-2xl font-medium text-primary-ink leading-snug">
                “There are no rigid schedules here—only welcoming spaces and warm choices.”
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Daily Rhythm */}
      <section className="space-y-10">
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
          A gentle day at Aurelia House
        </h2>

        <div
          className={`grid gap-8 ${
            isCalm ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'
          }`}
        >
          {RETIREMENT_RESIDENCES.map((item, idx) => (
            <article
              key={item.id}
              className="bg-elevated themed-card-border flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] bg-surface overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4">
                  <p className="font-mono text-xs text-accent-gold">
                    0{idx + 1} · {item.location}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[28px] font-medium text-primary-ink leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-secondary-ink leading-relaxed">
                    {item.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm text-primary-ink pt-3 border-t border-subtle">
                    {item.amenities.map((a) => (
                      <li key={a}>· {a}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-7 pt-3 flex items-center justify-between gap-4 border-t border-subtle bg-surface/50">
                <span className="text-sm font-semibold text-primary-ink">
                  {item.priceFrom}
                </span>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-gold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Request Visit
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom strip */}
      <section className="bg-surface themed-card-border p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-3xl font-medium text-primary-ink">
            See our courtyards & interiors in 4K
          </h2>
          <p className="text-base text-secondary-ink">
            Take a gentle guided tour from your chair before visiting in person.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenFilm}
            className="min-h-[48px] px-6 text-sm sm:text-base font-semibold bg-cta cursor-pointer"
          >
            Watch 4K Tour
          </button>
          <button
            type="button"
            onClick={onOpenBooking}
            className="min-h-[48px] px-6 text-sm sm:text-base font-semibold border border-strong text-primary-ink hover:bg-elevated cursor-pointer"
          >
            Book a Private Viewing
          </button>
        </div>
      </section>
    </div>
  );
}
