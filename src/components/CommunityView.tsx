import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import {
  COMMUNITY_PROGRAMS,
  FAQ_ENTRIES,
  MEDIA_ASSETS,
} from '../data/aureliaData';
import { LayoutMode } from '../types';
import { SafeImage } from './SafeImage';

interface CommunityViewProps {
  layoutMode: LayoutMode;
  onOpenBooking: () => void;
}

export function CommunityView({ layoutMode, onOpenBooking }: CommunityViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ENTRIES[0].id);
  const isCalm = layoutMode === 'calm';
  const containerMax = isCalm ? 'max-w-4xl' : 'max-w-7xl';

  return (
    <div className={`${containerMax} mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16 lg:space-y-20`}>
      {/* Split Header */}
      <section
        className={`grid gap-10 items-center ${
          isCalm ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        <div className={isCalm ? 'space-y-5' : 'lg:col-span-6 space-y-5'}>
          <p className="text-sm font-medium text-accent-gold">
            Community Groups · Befriending · Later-Life Hub
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-primary-ink leading-[1.1] headline-balance">
            Friendship, music, and practical guidance for older neighbours.
          </h1>
          <p className="text-base sm:text-lg text-secondary-ink leading-relaxed">
            Our doors are open far beyond residential suites. Local older adults and family carers are warmly invited to weekly music recitals, befriending calls, and plain-English advice sessions.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="min-h-[48px] px-6 text-sm sm:text-base font-semibold bg-cta cursor-pointer"
            >
              Join a Local Group
            </button>
            <a
              href="tel:08000482026"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-accent-gold hover:underline underline-offset-4"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              0800 048 2026
            </a>
          </div>
        </div>

        <div className={isCalm ? 'w-full' : 'lg:col-span-6'}>
          <div className="aspect-[4/3] overflow-hidden themed-card-border bg-surface">
            <SafeImage
              src={MEDIA_ASSETS.communityMusic}
              alt="Smiling older adults and a young pianist gathered around a grand piano during afternoon tea"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Weekly Community Programmes */}
      <section className="space-y-8">
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
          Community & wellbeing programmes
        </h2>
        <div
          className={`grid gap-6 ${
            isCalm ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {COMMUNITY_PROGRAMS.map((prog, idx) => (
            <article
              key={prog.id}
              className="bg-elevated themed-card-border p-7 space-y-3"
            >
              <p className="font-mono text-xs text-accent-gold">
                0{idx + 1} · {prog.schedule}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-primary-ink">
                {prog.title}
              </h3>
              <p className="text-xs font-medium text-muted-ink">{prog.audience}</p>
              <p className="text-[15px] text-secondary-ink leading-relaxed pt-1">
                {prog.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Accessible Later-Life Advice FAQ */}
      <section id="advice-faq" className="space-y-8 scroll-mt-24">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-accent-gold">Later-Life Advice Hub</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-primary-ink">
            Clear answers to common family questions
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-y border-subtle bg-elevated">
          {FAQ_ENTRIES.map((faq) => {
            const expanded = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaqId(expanded ? '' : faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-surface transition-colors cursor-pointer"
                  >
                    <span className="font-display text-2xl font-medium text-primary-ink">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent-gold shrink-0 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {expanded && (
                  <div className="px-6 pb-6 text-base text-secondary-ink leading-relaxed max-w-3xl">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
