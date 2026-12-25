import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS, STUDIO_CRAFT_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

type InquiryRecord = {
  id: string;
  name: string;
  email: string;
  eventDate: string;
  guestCount: string;
  inquiryType: string;
  notes: string;
  submittedAt: string;
};

type CraftAndInquirySectionProps = {
  prefillNotes: string;
  onClearPrefill: () => void;
};

const INQUIRY_STORAGE_KEY = 'phoebe_confectionery_last_inquiry';

export function CraftAndInquirySection({
  prefillNotes,
  onClearPrefill,
}: CraftAndInquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [inquiryType, setInquiryType] = useState('Custom Wedding Cake');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(() => {
    try {
      const raw = localStorage.getItem(INQUIRY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as InquiryRecord) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (prefillNotes) {
      setInquiryType('Custom Wedding Cake');
      setNotes(prefillNotes);
      setSubmittedRecord(null);
      onClearPrefill();
    }
  }, [prefillNotes, onClearPrefill]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }

    setError('');
    const record: InquiryRecord = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      name: trimmedName,
      email: trimmedEmail,
      eventDate: eventDate || 'Flexible date',
      guestCount: guestCount || 'To be confirmed',
      inquiryType,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setSubmittedRecord(record);
    try {
      localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }
    setName('');
    setEmail('');
    setEventDate('');
    setGuestCount('');
    setNotes('');
  };

  return (
    <section id="our-craft" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-sm bg-[#F4F1EC] lg:aspect-auto">
              <ResilientImage
                src={STUDIO_CRAFT_IMAGE}
                alt="Pastry chef smoothing ivory Swiss meringue buttercream on a tiered wedding cake with a steel palette knife in sunlit studio"
                fallbackTitle="In the Phoebe Confectionery Studio"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#9C7C52] uppercase">
              Our Craft &amp; Process
            </p>
            <h2 className="text-balance font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-medium text-[#1F1B18]">
              Baked in small batches, balanced in sweetness.
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-[#5D554E]">
              Every tier is built from scratch using European cultured butter, pasture-raised eggs, whole vanilla beans, and bright seasonal fruit preserves—creating cakes that photograph serenely and slice cleanly for every guest.
            </p>

            <div className="mt-10 grid gap-8 border-t border-[#E6E1D9] pt-8 sm:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number}>
                  <span className="font-serif text-2xl font-medium text-[#9C7C52] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#1F1B18]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#5D554E]">{step.description}</p>
                </div>
              ))}
            </div>

            <blockquote className="mt-10 border-t border-[#E6E1D9] pt-8">
              <p className="font-serif text-xl italic leading-relaxed text-[#1F1B18] sm:text-[22px]">
                “Our four-tier elderflower and lemon cake was the quiet centerpiece of the whole evening. Not a single slice remained on the dessert table.”
              </p>
              <footer className="mt-3 text-xs text-[#786F67]">
                Hannah &amp; David Okafor · Autumn Garden Reception, 120 guests
              </footer>
            </blockquote>
          </div>
        </div>

        <div
          id="contact"
          className="mt-20 grid gap-10 rounded-sm border border-[#E6E1D9] bg-[#FBFBF9] p-7 sm:p-10 lg:grid-cols-12 lg:p-12"
        >
          <div className="lg:col-span-5">
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#9C7C52] uppercase">
              Consultations &amp; Inquiries
            </p>
            <h2 className="text-balance font-serif text-3xl leading-tight font-medium text-[#1F1B18] sm:text-[38px]">
              Book a Tasting or Request a Date
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#5D554E]">
              Share your wedding date, guest estimate, or patisserie menu request. We accept a limited number of custom wedding commissions each month to give every celebration focused studio time.
            </p>

            <div className="mt-8 space-y-3 border-t border-[#E6E1D9] pt-6 text-sm text-[#5D554E]">
              <div>
                <p className="text-xs font-medium text-[#786F67]">Direct Email</p>
                <a
                  href="mailto:phoebeblessingconsultant@gmail.com"
                  className="text-[#1F1B18] underline decoration-[#E6E1D9] underline-offset-4 transition-colors hover:text-[#5E2332]"
                >
                  phoebeblessingconsultant@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-[#786F67]">Studio Hours</p>
                <p className="text-[#1F1B18]">Wednesday – Saturday, 9:00 am – 5:30 pm</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#786F67]">Tasting Reservations</p>
                <p className="text-[#1F1B18]">Pickup &amp; courier dispatch every Friday</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div className="flex h-full flex-col justify-center rounded-sm border border-[#E6E1D9] bg-white p-7 sm:p-9">
                <div className="flex items-center gap-2.5 text-[#5E2332]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-medium tracking-[0.1em] uppercase">
                    Inquiry Received · {submittedRecord.id}
                  </p>
                </div>
                <h3 className="mt-3 font-serif text-3xl font-medium text-[#1F1B18]">
                  Thank you, {submittedRecord.name}.
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#5D554E]">
                  Your request for <span className="font-medium text-[#1F1B18]">{submittedRecord.inquiryType}</span> has been recorded. Phoebe Confectionery will reply to{' '}
                  <span className="font-medium text-[#1F1B18]">{submittedRecord.email}</span> with tasting availability and design next steps.
                </p>

                <dl className="mt-6 grid gap-4 border-t border-[#E6E1D9] pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#786F67]">Preferred Date</dt>
                    <dd className="mt-0.5 text-[#1F1B18] tabular-nums">{submittedRecord.eventDate}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#786F67]">Estimated Guests</dt>
                    <dd className="mt-0.5 text-[#1F1B18] tabular-nums">{submittedRecord.guestCount}</dd>
                  </div>
                  {submittedRecord.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#786F67]">Design &amp; Flavor Notes</dt>
                      <dd className="mt-0.5 text-[#1F1B18]">{submittedRecord.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E6E1D9] px-5 py-2 text-sm font-medium text-[#1F1B18] transition-colors hover:border-[#1F1B18]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid gap-5 rounded-sm border border-[#E6E1D9] bg-white p-6 sm:grid-cols-2 sm:p-8"
              >
                <div>
                  <label htmlFor="inquiry-name" className="mb-1.5 block text-xs font-medium text-[#1F1B18]">
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Claire Bennett"
                    className="min-h-[44px] w-full rounded-sm border border-[#E6E1D9] bg-[#FBFBF9] px-3.5 py-2 text-sm text-[#1F1B18] placeholder:text-[#786F67]/70"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="mb-1.5 block text-xs font-medium text-[#1F1B18]">
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="claire@example.com"
                    className="min-h-[44px] w-full rounded-sm border border-[#E6E1D9] bg-[#FBFBF9] px-3.5 py-2 text-sm text-[#1F1B18] placeholder:text-[#786F67]/70"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-type" className="mb-1.5 block text-xs font-medium text-[#1F1B18]">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiry-type"
                    value={inquiryType}
                    onChange={(event) => setInquiryType(event.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-[#E6E1D9] bg-[#FBFBF9] px-3.5 py-2 text-sm text-[#1F1B18]"
                  >
                    <option>Custom Wedding Cake</option>
                    <option>Bridal Tasting Box</option>
                    <option>Celebration Cake &amp; Menu Order</option>
                    <option>Dessert Table Consultation</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-date" className="mb-1.5 block text-xs font-medium text-[#1F1B18]">
                      Event Date
                    </label>
                    <input
                      id="inquiry-date"
                      type="date"
                      value={eventDate}
                      onChange={(event) => setEventDate(event.target.value)}
                      className="min-h-[44px] w-full rounded-sm border border-[#E6E1D9] bg-[#FBFBF9] px-3 py-2 text-sm text-[#1F1B18] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-guests" className="mb-1.5 block text-xs font-medium text-[#1F1B18]">
                      Guest Count
                    </label>
                    <input
                      id="inquiry-guests"
                      type="number"
                      min="10"
                      max="500"
                      placeholder="85"
                      value={guestCount}
                      onChange={(event) => setGuestCount(event.target.value)}
                      className="min-h-[44px] w-full rounded-sm border border-[#E6E1D9] bg-[#FBFBF9] px-3 py-2 text-sm text-[#1F1B18] tabular-nums placeholder:text-[#786F67]/70"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="inquiry-notes" className="mb-1.5 block text-xs font-medium text-[#1F1B18]">
                    Design Inspiration, Venue &amp; Flavor Notes
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={4}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Share your venue setting, preferred tier styles, floral tones, or dietary requests..."
                    className="w-full rounded-sm border border-[#E6E1D9] bg-[#FBFBF9] px-3.5 py-2.5 text-sm leading-relaxed text-[#1F1B18] placeholder:text-[#786F67]/70"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#5E2332] sm:col-span-2">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                  <p className="text-xs text-[#786F67]">
                    Inquiries receive a tailored reply within two studio days.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#5E2332] px-7 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#491A26]"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
