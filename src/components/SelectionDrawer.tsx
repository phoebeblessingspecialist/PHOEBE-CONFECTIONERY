import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../data/catalog';

type SelectionDrawerProps = {
  open: boolean;
  cart: Record<string, number>;
  subtotal: number;
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
  onRemove: (itemId: string) => void;
  onClearCart: () => void;
};

type OrderReceipt = {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  fulfillment: 'Studio Pickup' | 'Local Delivery';
  preferredDate: string;
  total: number;
  itemCount: number;
};

export function SelectionDrawer({
  open,
  cart,
  subtotal,
  onClose,
  onAdd,
  onDecrement,
  onRemove,
  onClearCart,
}: SelectionDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'Studio Pickup' | 'Local Delivery'>('Studio Pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedEntries = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
    item,
    quantity: cart[item.id] ?? 0,
  }));

  const deliveryFee = fulfillment === 'Local Delivery' && selectedEntries.length > 0 ? 18 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Please enter your name and phone number to confirm your order request.');
      return;
    }
    setError('');
    const itemCount = selectedEntries.reduce((sum, entry) => sum + entry.quantity, 0);
    setReceipt({
      orderNumber: `PC-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      fulfillment,
      preferredDate: preferredDate || 'Next available Friday',
      total,
      itemCount,
    });
    onClearCart();
    setCustomerName('');
    setCustomerPhone('');
    setPreferredDate('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2C1620]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="selection-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EED0DA] px-6 py-5">
          <div>
            <h2 id="selection-drawer-title" className="font-serif text-2xl font-medium text-[#2C1620]">
              Order Selection
            </h2>
            <p className="text-xs text-[#876371]">
              Request menu items for pickup or local delivery
            </p>
          </div>
          <button
            type="button"
            aria-label="Close selection drawer"
            onClick={() => {
              setReceipt(null);
              onClose();
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#EED0DA] text-[#2C1620] transition-colors hover:bg-[#FCEBF0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {receipt ? (
            <div className="rounded-sm border border-[#EED0DA] bg-[#FFF7F9] p-6">
              <div className="flex items-center gap-2 text-[#C23B6B]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.1em] uppercase">
                  Order Request Confirmed
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#2C1620]">
                {receipt.orderNumber}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[#6B4A57]">
                Thank you, {receipt.customerName}. We have logged your request for{' '}
                <span className="tabular-nums">{receipt.itemCount}</span>{' '}
                {receipt.itemCount === 1 ? 'item' : 'items'} and will reach out to{' '}
                {receipt.customerPhone} to finalize payment and preparation details.
              </p>

              <dl className="mt-5 space-y-2 border-t border-[#EED0DA] pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#876371]">Fulfillment</dt>
                  <dd className="text-[#2C1620]">{receipt.fulfillment}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#876371]">Preferred Date</dt>
                  <dd className="text-[#2C1620] tabular-nums">{receipt.preferredDate}</dd>
                </div>
                <div className="flex justify-between border-t border-[#EED0DA] pt-2 font-medium">
                  <dt className="text-[#2C1620]">Estimated Total</dt>
                  <dd className="text-[#2C1620] tabular-nums">${receipt.total}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center rounded-sm bg-[#C23B6B] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#A32D58]"
              >
                Return to Menu
              </button>
            </div>
          ) : selectedEntries.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl font-medium text-[#2C1620]">
                Your selection is empty
              </p>
              <p className="mt-2 text-sm text-[#6B4A57]">
                Browse the patisserie menu to add celebration cakes, tarts, macarons, or a bridal tasting box.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#2C1620] px-5 py-2 text-sm font-medium text-[#2C1620] transition-colors hover:bg-[#2C1620] hover:text-white"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#EED0DA]">
                {selectedEntries.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-lg leading-snug font-medium text-[#2C1620]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#876371]">{item.unit}</p>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="inline-flex items-center rounded-sm border border-[#EED0DA]">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => onDecrement(item.id)}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#2C1620] hover:bg-[#FCEBF0]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[26px] text-center text-xs font-medium text-[#2C1620] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => onAdd(item)}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#2C1620] hover:bg-[#FCEBF0]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => onRemove(item.id)}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#876371] transition-colors hover:text-[#C23B6B]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <span className="text-sm font-medium text-[#2C1620] tabular-nums shrink-0">
                      ${item.price * quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <form id="selection-order-form" onSubmit={handleCheckout} className="space-y-4 border-t border-[#EED0DA] pt-5">
                <div>
                  <p className="mb-2 text-xs font-medium text-[#2C1620]">Fulfillment</p>
                  <div className="grid grid-cols-2 gap-1 rounded-sm bg-[#FCEBF0] p-1">
                    {(['Studio Pickup', 'Local Delivery'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFulfillment(option)}
                        className={`min-h-[38px] rounded-[2px] text-xs font-medium transition-colors ${
                          fulfillment === option
                            ? 'bg-white text-[#2C1620] shadow-xs'
                            : 'text-[#6B4A57] hover:text-[#2C1620]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="order-name" className="mb-1 block text-xs font-medium text-[#2C1620]">
                    Your Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="Full name"
                    className="min-h-[42px] w-full rounded-sm border border-[#EED0DA] bg-[#FFF7F9] px-3 py-2 text-sm text-[#2C1620]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="order-phone" className="mb-1 block text-xs font-medium text-[#2C1620]">
                      Phone Number
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(event) => setCustomerPhone(event.target.value)}
                      placeholder="Contact number"
                      className="min-h-[42px] w-full rounded-sm border border-[#EED0DA] bg-[#FFF7F9] px-3 py-2 text-sm text-[#2C1620]"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-date" className="mb-1 block text-xs font-medium text-[#2C1620]">
                      Preferred Date
                    </label>
                    <input
                      id="order-date"
                      type="date"
                      value={preferredDate}
                      onChange={(event) => setPreferredDate(event.target.value)}
                      className="min-h-[42px] w-full rounded-sm border border-[#EED0DA] bg-[#FFF7F9] px-2.5 py-2 text-sm text-[#2C1620] tabular-nums"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#C23B6B]">
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {!receipt && selectedEntries.length > 0 && (
          <div className="border-t border-[#EED0DA] bg-[#FFF7F9] px-6 py-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6B4A57]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6B4A57]">
                <span>{fulfillment}</span>
                <span className="tabular-nums">{deliveryFee === 0 ? 'Complimentary' : `$${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#EED0DA] pt-2 text-base font-medium text-[#2C1620]">
                <span>Estimated Total</span>
                <span className="tabular-nums">${total}</span>
              </div>
            </div>

            <button
              type="submit"
              form="selection-order-form"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#C23B6B] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A32D58]"
            >
              Submit Order Request
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
