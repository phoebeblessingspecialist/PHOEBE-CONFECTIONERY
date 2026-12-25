import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  TIER_OPTIONS,
  WEDDING_CAKES,
  type CakeCategory,
  type WeddingCake,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

type WeddingCakesSectionProps = {
  onRequestDesign: (summary: string) => void;
};

const CATEGORIES: CakeCategory[] = [
  'All Designs',
  'Floral & Botanical',
  'Sculptural Minimal',
  'Classic Tiered',
];

export function WeddingCakesSection({ onRequestDesign }: WeddingCakesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('All Designs');
  const [selectedCake, setSelectedCake] = useState<WeddingCake | null>(null);
  const [selectedTierIdx, setSelectedTierIdx] = useState(1);
  const [selectedPairing, setSelectedPairing] = useState('');

  useEffect(() => {
    if (selectedCake) {
      setSelectedTierIdx(1);
      setSelectedPairing(selectedCake.recommendedPairings[0] ?? '');
    }
  }, [selectedCake]);

  useEffect(() => {
    if (!selectedCake) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCake(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCake]);

  const filteredCakes =
    activeCategory === 'All Designs'
      ? WEDDING_CAKES
      : WEDDING_CAKES.filter((cake) => cake.category === activeCategory);

  const primaryRow = activeCategory === 'All Designs' ? filteredCakes.slice(0, 3) : filteredCakes;
  const featuredCenterpiece = activeCategory === 'All Designs' ? filteredCakes[3] : null;

  const currentTier = TIER_OPTIONS[selectedTierIdx];
  const estimatedPrice = selectedCake
    ? Math.round((selectedCake.basePrice * currentTier.multiplier) / 10) * 10
    : 0;

  return (
    <section id="wedding-cakes" className="border-b border-[#EED0DA] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#EED0DA] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#B83B6A] uppercase">
              Bespoke Collection
            </p>
            <h2 className="text-balance font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-medium text-[#2C1620]">
              Custom Wedding Cakes
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#6B4A57]">
              Each commission begins with your guest count, venue atmosphere, and preferred sponge pairings. Select any piece to explore sizing and estimated pricing.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter wedding cakes by style"
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[#FCEBF0] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-[2px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-white text-[#2C1620] shadow-xs'
                      : 'text-[#6B4A57] hover:text-[#2C1620]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid gap-8 ${
            primaryRow.length === 1
              ? 'md:grid-cols-2'
              : primaryRow.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {primaryRow.map((cake) => (
            <article key={cake.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedCake(cake)}
                className="block w-full overflow-hidden rounded-sm bg-[#FCEBF0] text-left focus-visible:outline-offset-4"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={cake.image}
                    alt={cake.imageAlt}
                    fallbackTitle={cake.name}
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </button>

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#876371]">
                  <span>{cake.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cake.servingsRange}</span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[25px] leading-snug font-medium text-[#2C1620]">
                    <button
                      type="button"
                      onClick={() => setSelectedCake(cake)}
                      className="text-left transition-colors hover:text-[#C23B6B]"
                    >
                      {cake.name}
                    </button>
                  </h3>
                  <span className="text-sm font-medium text-[#2C1620] tabular-nums whitespace-nowrap shrink-0">
                    From ${cake.basePrice}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-[1.6] text-[#6B4A57]">{cake.shortDescription}</p>

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCake(cake)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#C23B6B] transition-colors hover:text-[#A32D58]"
                  >
                    Configure &amp; Details
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {featuredCenterpiece && (
          <div className="mt-14 grid items-stretch overflow-hidden rounded-sm border border-[#EED0DA] bg-[#FFF7F9] lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] h-full w-full overflow-hidden bg-[#FCEBF0] lg:aspect-auto">
                <ResilientImage
                  src={featuredCenterpiece.image}
                  alt={featuredCenterpiece.imageAlt}
                  fallbackTitle={featuredCenterpiece.name}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.12em] text-[#B83B6A] uppercase">
                Signature Commission
              </p>
              <h3 className="mt-2 font-serif text-3xl leading-tight font-medium text-[#2C1620] sm:text-[34px]">
                {featuredCenterpiece.name}
              </h3>
              <p className="mt-2 text-xs text-[#876371]">
                {featuredCenterpiece.finish} · {featuredCenterpiece.servingsRange} · {featuredCenterpiece.leadTime}
              </p>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#6B4A57]">
                {featuredCenterpiece.story}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EED0DA] pt-6">
                <div>
                  <p className="text-xs text-[#876371]">Starting investment</p>
                  <p className="font-serif text-2xl font-medium text-[#2C1620] tabular-nums">
                    ${featuredCenterpiece.basePrice}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCake(featuredCenterpiece)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#C23B6B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#A32D58]"
                >
                  Customize Commission
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedCake && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1620]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cake-detail-title"
          onClick={() => setSelectedCake(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-[920px] overflow-y-auto rounded-sm bg-white shadow-xl md:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close cake details"
              onClick={() => setSelectedCake(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-white/90 text-[#2C1620] border border-[#EED0DA] transition-colors hover:bg-[#FCEBF0]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-[#FCEBF0] md:col-span-5">
              <div className="aspect-[4/3] h-full w-full md:aspect-auto">
                <ResilientImage
                  src={selectedCake.image}
                  alt={selectedCake.imageAlt}
                  fallbackTitle={selectedCake.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-8 md:col-span-7">
              <p className="text-xs text-[#876371]">
                {selectedCake.category} · {selectedCake.finish} · {selectedCake.leadTime}
              </p>
              <h3
                id="cake-detail-title"
                className="mt-2 font-serif text-3xl font-medium text-[#2C1620]"
              >
                {selectedCake.name}
              </h3>
              <p className="mt-3 text-sm leading-[1.68] text-[#6B4A57]">{selectedCake.story}</p>

              <div className="mt-6">
                <p className="mb-2.5 text-xs font-medium text-[#2C1620]">Select Tier Scale</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {TIER_OPTIONS.map((tier, index) => {
                    const active = selectedTierIdx === index;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        onClick={() => setSelectedTierIdx(index)}
                        className={`rounded-sm border px-3 py-2.5 text-left transition-colors ${
                          active
                            ? 'border-[#C23B6B] bg-[#C23B6B]/[0.05] text-[#2C1620]'
                            : 'border-[#EED0DA] bg-white text-[#6B4A57] hover:border-[#B83B6A]'
                        }`}
                      >
                        <span className="block text-xs font-medium text-[#2C1620]">
                          {tier.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#876371] tabular-nums">
                          {tier.servings}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="cake-pairing-select"
                  className="mb-2 block text-xs font-medium text-[#2C1620]"
                >
                  Preferred Flavor Pairing
                </label>
                <select
                  id="cake-pairing-select"
                  value={selectedPairing}
                  onChange={(event) => setSelectedPairing(event.target.value)}
                  className="min-h-[42px] w-full rounded-sm border border-[#EED0DA] bg-[#FFF7F9] px-3 py-2 text-sm text-[#2C1620]"
                >
                  {selectedCake.recommendedPairings.map((pairing) => (
                    <option key={pairing} value={pairing}>
                      {pairing}
                    </option>
                  ))}
                </select>
              </div>

              <ul className="mt-5 space-y-1.5 border-t border-[#EED0DA] pt-4 text-xs text-[#6B4A57]">
                {selectedCake.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B83B6A]" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EED0DA] pt-5">
                <div>
                  <p className="text-xs text-[#876371]">Estimated total</p>
                  <p className="font-serif text-3xl font-medium text-[#2C1620] tabular-nums">
                    ${estimatedPrice}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const summary = `${selectedCake.name} — ${currentTier.label} (${currentTier.servings}), Pairing: ${selectedPairing} (Est. $${estimatedPrice})`;
                    setSelectedCake(null);
                    onRequestDesign(summary);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#C23B6B] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#A32D58]"
                >
                  Request This Design
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
