/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CraftAndInquirySection } from './components/CraftAndInquirySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { SelectionDrawer } from './components/SelectionDrawer';
import { SponsoredBannerStrip, SponsoredSection } from './components/SponsoredSection';
import { WeddingCakesSection } from './components/WeddingCakesSection';
import { MENU_ITEMS, type MenuItem } from './data/catalog';

const CART_STORAGE_KEY = 'phoebe_confectionery_selection';

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prefillNotes, setPrefillNotes] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  const { totalItems, subtotal } = useMemo(() => {
    return MENU_ITEMS.reduce(
      (acc, item) => {
        const qty = cart[item.id] ?? 0;
        return {
          totalItems: acc.totalItems + qty,
          subtotal: acc.subtotal + qty * item.price,
        };
      },
      { totalItems: 0, subtotal: 0 }
    );
  }, [cart]);

  const handleAdd = useCallback((item: MenuItem) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  }, []);

  const handleDecrement = useCallback((itemId: string) => {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  }, []);

  const handleRemove = useCallback((itemId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCart({});
  }, []);

  const scrollToInquiry = useCallback(() => {
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleRequestDesign = useCallback(
    (summary: string) => {
      setPrefillNotes(summary);
      scrollToInquiry();
    },
    [scrollToInquiry]
  );

  const handleClearPrefill = useCallback(() => {
    setPrefillNotes('');
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF7F9] text-[#2C1620]">
      <Header onBookTasting={scrollToInquiry} />

      <main>
        <Hero onBookTasting={scrollToInquiry} />
        <WeddingCakesSection onRequestDesign={handleRequestDesign} />
        <SponsoredBannerStrip
          placementLabel="Between Wedding Cakes and Menu"
          linkLabel="Explore Sponsored Partner"
          background="blush"
        />
        <MenuSection
          cart={cart}
          totalItems={totalItems}
          subtotal={subtotal}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
        <SponsoredBannerStrip
          placementLabel="Between Menu and Studio Craft"
          linkLabel="View Featured Partner"
          background="white"
        />
        <CraftAndInquirySection
          prefillNotes={prefillNotes}
          onClearPrefill={handleClearPrefill}
        />
        <SponsoredSection />
      </main>

      <Footer />

      <SelectionDrawer
        open={drawerOpen}
        cart={cart}
        subtotal={subtotal}
        onClose={() => setDrawerOpen(false)}
        onAdd={handleAdd}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
