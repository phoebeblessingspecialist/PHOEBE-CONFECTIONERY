import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, STUDIO_HIGHLIGHTS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

type HeroProps = {
  onBookTasting: () => void;
};

export function Hero({ onBookTasting }: HeroProps) {
  return (
    <section id="top" className="border-b border-[#EED0DA] bg-[#FFF7F9]">
      <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#B83B6A] uppercase">
              Custom Wedding Cakes &amp; Patisserie
            </p>
            <h1 className="text-balance font-serif text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.06] font-medium tracking-[-0.01em] text-[#2C1620]">
              Quietly sculptural cakes made for lasting celebrations.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.7] text-[#6B4A57] sm:text-base">
              Phoebe Confectionery crafts bespoke tiered wedding cakes, seasonal tasting boxes, and small-batch French pastries baked from scratch with cultured butter, organic botanicals, and balanced fruit compotes.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#wedding-cakes"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#C23B6B] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#A32D58]"
              >
                Explore Wedding Cakes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onBookTasting}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2C1620] underline decoration-[#B83B6A] decoration-1 underline-offset-8 whitespace-nowrap shrink-0 transition-colors hover:text-[#C23B6B] hover:decoration-[#C23B6B]"
              >
                Request a Tasting
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-sm bg-[#FCEBF0] aspect-[16/10] lg:aspect-auto lg:min-h-[480px]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Four-tier couture ivory wedding cake adorned with cascading hand-sculpted wafer paper roses on a pale travertine plinth"
                loading="eager"
                fallbackTitle="Sovereign Wafer Cascade"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#EED0DA] pt-8 lg:grid-cols-4">
          {STUDIO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-[#876371]">{item.label}</p>
              <p className="font-serif text-xl font-medium text-[#2C1620]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
