import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string; sectionId?: string }[] = [
  { id: 'homes', label: 'Suites & Care' },
  { id: 'retirement', label: 'Daily Life' },
  { id: 'community', label: 'Community' },
  { id: 'home', label: 'Reviews', sectionId: 'reviews-section' },
  { id: 'story', label: 'Our Home' },
];

export function Header({ activeRoute, onNavigate, onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item: { id: PageRoute; label: string; sectionId?: string }) => {
    setMobileOpen(false);
    onNavigate(item.id, item.sectionId);
  };

  return (
    <header
      className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-subtle"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-2xl md:text-[26px] font-semibold tracking-tight text-primary-ink whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-offset-4"
          aria-label="Aurelia House — Return to Home"
        >
          Aurelia House
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.sectionId ? false : activeRoute === item.id;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-accent-gold underline underline-offset-8 decoration-2'
                    : 'text-secondary-ink hover:text-primary-ink hover:underline hover:underline-offset-8 hover:decoration-1'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-sm font-semibold bg-cta transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-subtle text-primary-ink cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-panel"
          aria-label="Mobile navigation"
          className="lg:hidden bg-canvas border-t border-subtle px-5 py-5 space-y-2"
        >
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('home');
            }}
            className={`w-full text-left px-4 py-3 text-base font-medium min-h-[48px] border-b border-subtle cursor-pointer ${
              activeRoute === 'home' ? 'text-accent-gold font-semibold' : 'text-primary-ink'
            }`}
          >
            Home Overview
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className={`w-full text-left px-4 py-3 text-base font-medium min-h-[48px] border-b border-subtle cursor-pointer ${
                !item.sectionId && activeRoute === item.id
                  ? 'text-accent-gold font-semibold'
                  : 'text-primary-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full min-h-[52px] px-5 py-3 text-base font-semibold bg-cta cursor-pointer"
            >
              Book a Visit
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
