import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { getCartDerived, useCartStore } from '../../store/cartStore';
import { useOverlayControls } from '../../hooks/useOverlayControls';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import EmptyState from '../ui/EmptyState';

export default function CartDrawer({ isOpen, onClose, onEditItem }) {
  const drawerRef = useRef(null);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const { totalQuantity, subtotal } = getCartDerived(items);

  useOverlayControls(isOpen, onClose, drawerRef);

  const handleRemove = (cartItemId, name) => {
    removeItem(cartItemId);
    toast(`${name} dihapus dari keranjang.`);
  };

  const handleClear = () => {
    clearCart();
    toast('Keranjang dikosongkan.');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang belanja Rey Florist"
        >
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1E241E]/55"
            aria-hidden="true"
          />

          <motion.aside
            key="cart-panel"
            ref={drawerRef}
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col bg-[#FAF8F5] shadow-[-20px_0_54px_rgba(30,36,30,0.22)] focus:outline-none"
          >
            <div className="flex items-center justify-between border-b border-[#E5E6DF] px-6 py-5">
              <div>
                <h2 className="font-serif text-[26px] leading-none font-normal text-[#1E241E]">
                  Keranjang
                </h2>
                <p className="mt-1.5 text-xs text-[#5C6458]">
                  {totalQuantity > 0
                    ? `${totalQuantity} bouquet siap dikonfirmasi ke admin`
                    : 'Belum ada bouquet dipilih'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Kosongkan seluruh keranjang"
                    className="inline-flex min-h-[40px] items-center gap-1 px-2 text-xs font-medium text-[#5C6458] transition-colors hover:text-[#1E241E]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kosongkan</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup keranjang belanja"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#1E241E] transition-opacity hover:opacity-65"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="botanical-scroll flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <EmptyState
                  icon={ShoppingBag}
                  title="Keranjangmu masih kosong"
                  description="Pilih rangkaian bunga favoritmu, sesuaikan warna wrapping, dan tulis kartu ucapan gratis sebelum memesan lewat WhatsApp."
                  actionLabel="Jelajahi Koleksi"
                  actionTo="/shop"
                  onAction={onClose}
                  className="my-6"
                />
              ) : (
                <ul
                  className="divide-y divide-[#E5E6DF]"
                  aria-label="Daftar bouquet di keranjang"
                >
                  {items.map((item) => (
                    <CartItem
                      key={item.cartItemId}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={handleRemove}
                      onEdit={(cartItem) => {
                        onClose();
                        onEditItem(cartItem);
                      }}
                    />
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <CartSummary
                items={items}
                totalQuantity={totalQuantity}
                subtotal={subtotal}
                onContinueShopping={onClose}
              />
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
