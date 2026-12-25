import { useState } from 'react';
import { Menu, X } from 'lucide-react';

type HeaderProps = {
  onBookTasting: () => void;
};

const NAV_LINKS = [
  { label: 'Wedding Cakes', href: '#wedding-cakes' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Craft', href: '#our-craft' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onBookTasting }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EED0DA] bg-[#FFF7F9]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-[72px]">
        <a
          href="#top"
          className="font-serif text-xl font-medium tracking-[0.06em] text-[#2C1620] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 sm:text-[22px]"
        >
          PHOEBE CONFECTIONERY
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6B4A57] whitespace-nowrap shrink-0 transition-colors hover:text-[#2C1620] hover:underline hover:underline-offset-4 hover:decoration-[#C23B6B]/50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTasting}
            className="hidden rounded-sm bg-[#C23B6B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#A32D58] md:inline-flex"
          >
            Book Tasting
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#EED0DA] text-[#2C1620] transition-colors hover:bg-[#FCEBF0] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#EED0DA] bg-[#FFF7F9] px-5 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#EED0DA]/60 text-base font-medium text-[#2C1620] transition-colors hover:text-[#C23B6B]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookTasting();
              }}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#C23B6B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A32D58]"
            >
              Book Tasting
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
