import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { CARE_HOMES } from '../data/aureliaData';

interface VisitBookingModalProps {
  open: boolean;
  preselectedHomeId?: string;
  onClose: () => void;
}

export function VisitBookingModal({
  open,
  preselectedHomeId,
  onClose,
}: VisitBookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [homeId, setHomeId] = useState(preselectedHomeId || CARE_HOMES[0].id);
  const [enquiryType, setEnquiryType] = useState<'visit' | 'brochure' | 'call'>('visit');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  useEffect(() => {
    if (open) {
      setHomeId(preselectedHomeId || CARE_HOMES[0].id);
      setStep(1);
      setError('');
    }
  }, [open, preselectedHomeId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const selectedHome = CARE_HOMES.find((h) => h.id === homeId) ?? CARE_HOMES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name so we know how to greet you.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address so we can send confirmation.');
      return;
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid telephone number or leave it blank.');
      return;
    }
    setError('');
    const code = `AC-${Math.floor(100000 + Math.random() * 900000)}`;
    setReference(code);
    setStep(3);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="w-full max-w-xl bg-elevated text-primary-ink themed-card-border max-h-[92vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-subtle">
          <div>
            <p className="text-xs font-medium text-accent-gold mb-1">
              {step === 3 ? 'Request Received' : `Step ${step} of 2 · Calm, No-Obligation`}
            </p>
            <h2 id="booking-modal-title" className="font-display text-3xl font-medium text-primary-ink">
              {step === 3 ? 'We Look Forward to Welcoming You' : 'Book a Visit or Request a Brochure'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-subtle text-primary-ink cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 && (
          <div className="py-6 space-y-6">
            <fieldset className="space-y-3">
              <legend className="text-base font-semibold text-primary-ink">
                1. How can we help you today?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'visit', label: 'Private Visit & Tea' },
                  { id: 'brochure', label: 'Large-Print Brochure' },
                  { id: 'call', label: 'Friendly Advice Call' },
                ].map((opt) => {
                  const active = enquiryType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEnquiryType(opt.id as 'visit' | 'brochure' | 'call')}
                      aria-pressed={active}
                      className={`min-h-[52px] px-4 py-3 text-sm font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-cta border-strong'
                          : 'bg-surface border-subtle text-primary-ink hover:border-strong'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-2">
              <label htmlFor="booking-home-select" className="block text-base font-semibold text-primary-ink">
                2. Choose a suite or care wing
              </label>
              <select
                id="booking-home-select"
                value={homeId}
                onChange={(e) => setHomeId(e.target.value)}
                className="w-full min-h-[52px] px-4 bg-surface border border-strong text-base text-primary-ink"
              >
                {CARE_HOMES.map((home) => (
                  <option key={home.id} value={home.id}>
                    {home.name} — {home.town} ({home.rating}/10)
                  </option>
                ))}
              </select>
              <p className="text-sm text-secondary-ink">
                Manager: {selectedHome.managerName} · Direct line {selectedHome.phone}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <a
                href="tel:08000482026"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-gold hover:underline underline-offset-4"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Prefer to phone? 0800 048 2026
              </a>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[52px] px-7 text-base font-semibold bg-cta cursor-pointer"
              >
                Continue to Step 2
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit} noValidate className="py-6 space-y-5">
            {error && (
              <div
                role="alert"
                className="p-4 border-2 border-strong bg-surface text-primary-ink text-sm font-semibold"
              >
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="booking-name" className="block text-sm font-semibold text-primary-ink">
                Your Full Name (required)
              </label>
              <input
                id="booking-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Margaret Thornton"
                className="w-full min-h-[50px] px-4 bg-surface border border-strong text-base text-primary-ink"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="booking-email" className="block text-sm font-semibold text-primary-ink">
                  Email Address (required)
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full min-h-[50px] px-4 bg-surface border border-strong text-base text-primary-ink"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="booking-phone" className="block text-sm font-semibold text-primary-ink">
                  Telephone (optional)
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07700 900123"
                  className="w-full min-h-[50px] px-4 bg-surface border border-strong text-base text-primary-ink"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="booking-notes" className="block text-sm font-semibold text-primary-ink">
                Preferred day or any special accessibility needs (optional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Let us know if step-free parking, tea preferences, or morning visits work best."
                className="w-full p-4 bg-surface border border-strong text-base text-primary-ink"
              />
            </div>

            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[50px] px-6 text-base font-semibold border border-strong text-primary-ink hover:bg-surface cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="min-h-[50px] px-8 text-base font-semibold bg-cta cursor-pointer"
              >
                Confirm Request
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="py-8 space-y-6">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-8 h-8 text-accent-gold shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-lg font-semibold text-primary-ink">
                  Thank you, {fullName}.
                </p>
                <p className="text-base text-secondary-ink leading-relaxed">
                  Your request for{' '}
                  <strong className="text-primary-ink">{selectedHome.name}</strong> has been prepared. Home manager {selectedHome.managerName} or a member of the welcome team will contact you at <span className="font-mono text-sm">{email}</span> within one working day.
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[var(--border-subtle)] border-y border-subtle text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-secondary-ink">Reference</dt>
                <dd className="font-mono font-semibold text-primary-ink tabular-nums">{reference}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-secondary-ink">Enquiry Type</dt>
                <dd className="font-medium text-primary-ink">
                  {enquiryType === 'visit'
                    ? 'Private Visit & Afternoon Tea'
                    : enquiryType === 'brochure'
                    ? 'Large-Print Brochure'
                    : 'Friendly Advice Call'}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-secondary-ink">Residence Direct Phone</dt>
                <dd className="font-mono text-primary-ink tabular-nums">{selectedHome.phone}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[52px] text-base font-semibold bg-cta cursor-pointer"
            >
              Return to Aurelia Care
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
