import { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Phone, Search } from 'lucide-react';
import { CARE_HOMES } from '../data/aureliaData';
import { CareType, LayoutMode } from '../types';
import { SafeImage } from './SafeImage';

interface CareHomesViewProps {
  layoutMode: LayoutMode;
  initialFilter: CareType | 'All';
  onOpenBooking: (homeId: string) => void;
}

const CARE_FILTERS: ('All' | CareType)[] = [
  'All',
  'Residential',
  'Dementia',
  'Nursing',
  'Respite',
];

export function CareHomesView({
  layoutMode,
  initialFilter,
  onOpenBooking,
}: CareHomesViewProps) {
  const [selectedCare, setSelectedCare] = useState<'All' | CareType>(initialFilter);
  const [query, setQuery] = useState('');

  const filteredHomes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CARE_HOMES.filter((home) => {
      const matchesCare =
        selectedCare === 'All' || home.careTypes.includes(selectedCare);
      const matchesQuery =
        !q ||
        home.name.toLowerCase().includes(q) ||
        home.town.toLowerCase().includes(q) ||
        home.region.toLowerCase().includes(q) ||
        home.postcode.toLowerCase().includes(q);
      return matchesCare && matchesQuery;
    });
  }, [selectedCare, query]);

  const isCalm = layoutMode === 'calm';
  const containerMax = isCalm ? 'max-w-4xl' : 'max-w-7xl';

  return (
    <div className={`${containerMax} mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10`}>
      {/* Page Header */}
      <header className="space-y-4 max-w-3xl">
        <p className="text-sm font-medium text-accent-plum">
          Suites & Care · Aurelia House, Bath
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-primary-ink leading-[1.1] headline-balance">
          Explore our private suites and specialist care wings.
        </h1>
        <p className="text-base sm:text-lg text-secondary-ink leading-relaxed">
          Filter by residential, specialist dementia, 24-hour nursing, or short-stay respite care. Arrange a quiet private visit in two simple clicks.
        </p>
      </header>

      {/* Search & Filter Toolbar */}
      <div className="bg-surface themed-card-border p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 relative">
            <label htmlFor="home-search-input" className="sr-only">
              Search care homes by town, name, or postcode
            </label>
            <Search
              className="w-5 h-5 text-accent-gold absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="home-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search town, residence, or postcode..."
              className="w-full min-h-[50px] pl-12 pr-4 bg-elevated border border-strong text-base text-primary-ink"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter care homes by care type"
            className="lg:col-span-7 flex flex-wrap gap-1.5"
          >
            {CARE_FILTERS.map((type) => {
              const active = selectedCare === type;
              return (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCare(type)}
                  className={`min-h-[46px] px-4 py-2 text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-cta border-strong'
                      : 'bg-elevated border-subtle text-secondary-ink hover:text-primary-ink hover:border-strong'
                  }`}
                >
                  {type === 'All' ? 'All Care Types' : type}
                </button>
              );
            })}
          </div>
        </div>

        <p aria-live="polite" className="text-sm text-secondary-ink">
          Showing <strong className="text-primary-ink tabular-nums">{filteredHomes.length}</strong>{' '}
          {filteredHomes.length === 1 ? 'residence' : 'residences'}
          {selectedCare !== 'All' ? ` offering ${selectedCare} care` : ''}
          {query.trim() ? ` matching “${query.trim()}”` : ''}.
        </p>
      </div>

      {/* Results */}
      {filteredHomes.length === 0 ? (
        <div className="bg-surface themed-card-border p-10 text-center space-y-4">
          <h2 className="font-display text-3xl text-primary-ink">No matching residences found</h2>
          <p className="text-base text-secondary-ink">
            Try clearing your search term or selecting “All Care Types”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCare('All');
            }}
            className="min-h-[48px] px-6 text-sm font-semibold bg-cta cursor-pointer"
          >
            Show All Care Homes
          </button>
        </div>
      ) : (
        <div
          className={`grid gap-8 ${
            isCalm ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {filteredHomes.map((home) => (
            <article
              key={home.id}
              className="bg-elevated themed-card-border flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="relative aspect-[16/10] bg-surface overflow-hidden">
                  <SafeImage
                    src={home.image}
                    alt={home.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  {layoutMode === 'editorial' && (
                    <div className="absolute bottom-0 left-0 bg-overlay-card px-4 py-2 border-t border-r border-subtle">
                      <span className="font-mono text-sm font-semibold text-primary-ink tabular-nums">
                        {home.rating} / 10
                      </span>
                      <span className="text-xs text-accent-gold ml-2">
                        CQC {home.cqcStatus}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-secondary-ink">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-accent-gold" aria-hidden="true" />
                      {home.town}, {home.region} · {home.postcode}
                    </span>
                    {layoutMode !== 'editorial' && (
                      <span className="font-mono font-semibold text-primary-ink tabular-nums">
                        {home.rating}/10 · {home.cqcStatus}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-3xl font-medium text-primary-ink leading-tight">
                    {home.name}
                  </h2>

                  <p className="text-xs font-medium text-accent-gold">
                    {home.careTypes.join(' · ')}
                  </p>

                  <p className="text-[15px] text-secondary-ink leading-relaxed">
                    {home.description}
                  </p>

                  <ul className="space-y-1.5 text-sm text-primary-ink pt-2 border-t border-subtle">
                    {home.highlights.map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-7 pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-subtle bg-surface/50">
                <div className="text-sm">
                  <p className="text-muted-ink">From {home.weeklyFrom} weekly · {home.suitesAvailable} suites open</p>
                  <a
                    href={`tel:${home.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-primary-ink hover:text-accent-gold tabular-nums mt-0.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent-gold" aria-hidden="true" />
                    {home.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking(home.id)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 text-sm font-semibold bg-cta cursor-pointer whitespace-nowrap"
                >
                  Book a Visit
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
