import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { PUBLIC_APP_URL } from '../data/aureliaData';

interface QrAccessModalProps {
  open: boolean;
  onClose: () => void;
}

export function QrAccessModal({ open, onClose }: QrAccessModalProps) {
  const [urlChoice, setUrlChoice] = useState<'public' | 'current'>('public');
  const [copied, setCopied] = useState(false);
  const qrWrapRef = useRef<HTMLDivElement>(null);

  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : PUBLIC_APP_URL;
  const activeUrl = urlChoice === 'public' ? PUBLIC_APP_URL : currentUrl;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadSvg = () => {
    const svg = qrWrapRef.current?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aurelia-care-mobile-qr.svg';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div className="w-full max-w-lg bg-elevated text-primary-ink themed-card-border p-6 sm:p-8 relative">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-subtle">
          <div>
            <p className="text-xs font-medium text-accent-gold mb-1">
              Mobile Access & Sharing
            </p>
            <h2 id="qr-modal-title" className="font-display text-3xl font-medium text-primary-ink">
              Scan to Open on Mobile
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR code dialog"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-subtle text-primary-ink cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 flex flex-col items-center text-center gap-5">
          {/* Mode switch */}
          <div className="inline-flex border border-subtle bg-surface p-1">
            <button
              type="button"
              onClick={() => setUrlChoice('public')}
              aria-pressed={urlChoice === 'public'}
              className={`px-4 py-2 text-sm font-medium cursor-pointer ${
                urlChoice === 'public' ? 'bg-cta' : 'text-secondary-ink hover:text-primary-ink'
              }`}
            >
              Public Shared URL
            </button>
            <button
              type="button"
              onClick={() => setUrlChoice('current')}
              aria-pressed={urlChoice === 'current'}
              className={`px-4 py-2 text-sm font-medium cursor-pointer ${
                urlChoice === 'current' ? 'bg-cta' : 'text-secondary-ink hover:text-primary-ink'
              }`}
            >
              Current Preview URL
            </button>
          </div>

          {/* Crisp scannable SVG QR */}
          <div
            ref={qrWrapRef}
            className="p-5 bg-white border-2 border-[#171411]"
            aria-label={`QR code linking to ${activeUrl}`}
          >
            <QRCodeSVG
              value={activeUrl}
              size={220}
              level="H"
              fgColor="#171411"
              bgColor="#FFFFFF"
            />
          </div>

          <div className="w-full space-y-2">
            <p className="text-sm text-secondary-ink">
              Point your phone camera at the square above to open Aurelia Care directly on iOS or Android.
            </p>
            <div className="p-3 bg-surface border border-subtle text-left">
              <p className="font-mono text-xs text-primary-ink break-all">
                {activeUrl}
              </p>
            </div>
          </div>

          <div className="w-full flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 text-sm font-semibold bg-cta cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Link Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy Public URL
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 text-sm font-semibold border border-strong text-primary-ink hover:bg-surface cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download QR SVG
            </button>
          </div>

          <a
            href={activeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-gold hover:underline underline-offset-4"
          >
            Open public link in a new tab
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
