import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Phone, QrCode } from 'lucide-react';
import { PageRoute } from '../types';
import { PUBLIC_APP_URL } from '../data/aureliaData';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenBooking: () => void;
  onOpenQr: () => void;
  onOpenFilm: () => void;
}

export function Footer({
  onNavigate,
  onOpenBooking,
  onOpenQr,
  onOpenFilm,
}: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_APP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="bg-deep text-on-deep border-t border-subtle mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-5">
            <p className="font-display text-3xl font-semibold tracking-tight text-on-deep">
              Aurelia House
            </p>
            <p className="text-[15px] leading-relaxed text-on-deep-muted max-w-sm">
              An independent, CQC Outstanding care home in Bath uniting clinical trust, genuine compassion, and calm accessible living.
            </p>
            <div className="pt-2">
              <p className="text-xs text-accent-on-deep font-medium mb-1">
                Direct Home Manager Line · 7 days a week
              </p>
              <a
                href="tel:01225480214"
                className="inline-flex items-center gap-2 font-mono text-xl font-medium text-on-deep hover:text-accent-on-deep tabular-nums"
              >
                <Phone className="w-5 h-5 text-accent-on-deep" aria-hidden="true" />
                01225 480 214
              </a>
            </div>
          </div>

          {/* 2-Click Directory */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-accent-on-deep">Care & Suites</h3>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('homes')}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  Suites & Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('retirement')}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  Daily Life
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('community')}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  Community Groups
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenFilm}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  4K Film Tour
                </button>
              </li>
            </ul>
          </div>

          {/* Organisation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-accent-on-deep">Aurelia House</h3>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'reviews-section')}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  Family Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  Our Home & Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  Book a Private Visit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('community', 'advice-faq')}
                  className="text-on-deep-muted hover:text-on-deep hover:underline underline-offset-4 cursor-pointer"
                >
                  Later-Life Advice
                </button>
              </li>
            </ul>
          </div>

          {/* Mobile QR Code & Public URL */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-accent-on-deep">
              Mobile Access & Public Link
            </h3>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 bg-white/5 border border-white/15">
              <button
                type="button"
                onClick={onOpenQr}
                aria-label="Enlarge mobile QR code"
                className="p-2.5 bg-white shrink-0 cursor-pointer hover:opacity-95 transition-opacity"
              >
                <QRCodeSVG
                  value={PUBLIC_APP_URL}
                  size={84}
                  level="M"
                  fgColor="#171411"
                  bgColor="#FFFFFF"
                />
              </button>
              <div className="space-y-2.5 min-w-0">
                <p className="text-sm text-on-deep-muted leading-snug">
                  Scan on your phone or tablet to open Aurelia Care anywhere.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onOpenQr}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-accent-gold cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                    Enlarge QR
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-white/30 text-on-deep hover:border-accent-on-deep cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-accent-on-deep" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy URL
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-on-deep-muted">
          <p>© 2026 Aurelia Care Group · Registered Not-for-Profit Charity</p>
          <button
            type="button"
            onClick={() => onNavigate('accessibility')}
            className="text-left sm:text-right text-accent-on-deep hover:underline underline-offset-4 cursor-pointer"
          >
            WCAG 2.1 AAA Accessibility Statement & Device Guide
          </button>
        </div>
      </div>
    </footer>
  );
}
