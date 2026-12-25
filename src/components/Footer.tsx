export function Footer() {
  return (
    <footer className="border-t border-[#EED0DA] bg-[#FCEBF0] py-14">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-medium tracking-[0.06em] text-[#2C1620]">
              PHOEBE CONFECTIONERY
            </p>
            <p className="mt-3 max-w-sm text-sm leading-[1.65] text-[#6B4A57]">
              Custom wedding cakes, seasonal tasting boxes, and artisanal French pastries crafted to order with care and natural ingredients.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.1em] text-[#876371] uppercase">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#6B4A57]">
              <li>
                <a href="#wedding-cakes" className="transition-colors hover:text-[#2C1620]">
                  Wedding Cakes
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-[#2C1620]">
                  Patisserie Menu
                </a>
              </li>
              <li>
                <a href="#our-craft" className="transition-colors hover:text-[#2C1620]">
                  Our Craft
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#2C1620]">
                  Book a Tasting
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.1em] text-[#876371] uppercase">
              Studio Contact
            </p>
            <p className="mt-3 text-sm text-[#2C1620]">phoebeblessingconsultant@gmail.com</p>
            <p className="mt-1.5 text-sm text-[#6B4A57]">
              Wednesday – Saturday · 9:00 am – 5:30 pm
            </p>
            <p className="mt-1 text-xs text-[#876371]">
              Custom commissions require 6–10 weeks notice.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#EED0DA] pt-6 text-xs text-[#876371] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} PHOEBE CONFECTIONERY. All rights reserved.</p>
          <p className="font-medium text-[#2C1620]">Developed by Phoebe Blessing</p>
        </div>
      </div>
    </footer>
  );
}
