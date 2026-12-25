import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  FLAVOR_PAIRINGS,
  MENU_ITEMS,
  MENU_SHOWCASE_IMAGE,
  type MenuCategory,
  type MenuItem,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

type MenuSectionProps = {
  cart: Record<string, number>;
  totalItems: number;
  subtotal: number;
  onAdd: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
  onOpenDrawer: () => void;
};

const MENU_CATEGORIES: MenuCategory[] = [
  'All Menu',
  'Celebration Cakes',
  'Pastries & Tarts',
  'Macarons & Bites',
  'Tasting Boxes',
];

export function MenuSection({
  cart,
  totalItems,
  subtotal,
  onAdd,
  onDecrement,
  onOpenDrawer,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All Menu');

  const visibleItems =
    activeCategory === 'All Menu'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const groupedCategories =
    activeCategory === 'All Menu'
      ? (['Celebration Cakes', 'Pastries & Tarts', 'Macarons & Bites', 'Tasting Boxes'] as const)
      : ([activeCategory] as const);

  return (
    <section id="menu" className="border-b border-[#EED0DA] bg-[#FFF7F9] py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-stretch gap-10 border-b border-[#EED0DA] pb-12 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#B83B6A] uppercase">
              Seasonal Patisserie Menu
            </p>
            <h2 className="text-balance font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-medium text-[#2C1620]">
              Tarts, Celebration Cakes &amp; Tasting Boxes
            </h2>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.68] text-[#6B4A57]">
              Prepared fresh to order for intimate dinners, bridal showers, and weekend gatherings. Select items below to assemble your order request for studio pickup or courier delivery.
            </p>

            <div className="mt-8 grid gap-x-8 gap-y-4 border-t border-[#EED0DA] pt-6 sm:grid-cols-2">
              {FLAVOR_PAIRINGS.map((pairing) => (
                <div key={pairing.id}>
                  <p className="font-serif text-lg font-medium text-[#2C1620]">{pairing.name}</p>
                  <p className="mt-0.5 text-xs leading-[1.55] text-[#876371]">
                    {pairing.sponge} · {pairing.filling}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-sm bg-[#FCEBF0] lg:aspect-auto">
              <ResilientImage
                src={MENU_SHOWCASE_IMAGE}
                alt="Curated luxury patisserie assortment featuring dark chocolate hazelnut tart, raspberry pistachio choux pastry, lemon meringue tartlet, and ivory and plum macarons"
                fallbackTitle="Seasonal Patisserie Menu"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter menu categories"
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[#FCEBF0] p-1"
          >
            {MENU_CATEGORIES.map((category) => {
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

          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#2C1620] bg-white px-4 py-2 text-sm font-medium text-[#2C1620] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2C1620] hover:text-white"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>
              Selection (<span className="tabular-nums">{totalItems}</span>)
            </span>
            {subtotal > 0 && (
              <>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <span className="tabular-nums">${subtotal}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-10 space-y-12">
          {groupedCategories.map((categoryName) => {
            const categoryItems = visibleItems.filter((item) => item.category === categoryName);
            if (categoryItems.length === 0) return null;

            return (
              <div key={categoryName}>
                <div className="flex items-baseline justify-between border-b border-[#2C1620]/20 pb-3">
                  <h3 className="font-serif text-2xl font-medium text-[#2C1620]">{categoryName}</h3>
                  <span className="text-xs text-[#876371] tabular-nums">
                    {categoryItems.length} {categoryItems.length === 1 ? 'offering' : 'offerings'}
                  </span>
                </div>

                <div className="grid gap-x-12 md:grid-cols-2">
                  {categoryItems.map((item) => {
                    const qty = cart[item.id] ?? 0;

                    return (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between gap-4 border-b border-[#EED0DA] py-6 sm:flex-row sm:items-start"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <h4 className="font-serif text-[21px] leading-snug font-medium text-[#2C1620]">
                              {item.name}
                            </h4>
                          </div>
                          <p className="mt-1 text-xs text-[#876371]">
                            {item.unit}
                            {item.dietary ? ` · ${item.dietary}` : ''}
                          </p>
                          <p className="mt-2 text-sm leading-[1.6] text-[#6B4A57]">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-start shrink-0">
                          <span className="text-base font-medium text-[#2C1620] tabular-nums">
                            ${item.price}
                          </span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onAdd(item)}
                              className="inline-flex min-h-[38px] items-center justify-center rounded-sm border border-[#EED0DA] bg-white px-4 py-1.5 text-xs font-medium text-[#2C1620] whitespace-nowrap shrink-0 transition-colors hover:border-[#C23B6B] hover:text-[#C23B6B]"
                            >
                              Add to Selection
                            </button>
                          ) : (
                            <div
                              className="inline-flex items-center rounded-sm border border-[#C23B6B] bg-white"
                              aria-label={`Quantity for ${item.name}`}
                            >
                              <button
                                type="button"
                                aria-label={`Remove one ${item.name}`}
                                onClick={() => onDecrement(item.id)}
                                className="inline-flex h-[36px] w-[36px] items-center justify-center text-[#C23B6B] transition-colors hover:bg-[#C23B6B]/10"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[28px] text-center text-xs font-semibold text-[#2C1620] tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Add one more ${item.name}`}
                                onClick={() => onAdd(item)}
                                className="inline-flex h-[36px] w-[36px] items-center justify-center text-[#C23B6B] transition-colors hover:bg-[#C23B6B]/10"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
