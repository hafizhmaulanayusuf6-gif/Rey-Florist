import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_QUANTITY = 99;
const DEFAULT_FLOWER_COLOR = 'Sesuai foto produk';

export function sanitizeQuantity(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  return Math.min(parsed, MAX_QUANTITY);
}

export function calculateUnitPrice(basePrice, wrapping, addons = []) {
  const safeBase = Math.max(0, Number(basePrice) || 0);
  const wrappingExtra = Math.max(0, Number(wrapping?.additionalPrice) || 0);
  const addonsExtra = Array.isArray(addons)
    ? addons.reduce((sum, addon) => sum + Math.max(0, Number(addon?.price) || 0), 0)
    : 0;
  return safeBase + wrappingExtra + addonsExtra;
}

export function buildConfigKey({
  productId,
  wrapping,
  flowerColor = DEFAULT_FLOWER_COLOR,
  greetingCard = '',
  addons = [],
}) {
  const wrapId = wrapping?.id || 'default';
  const colorNormalized = String(flowerColor || DEFAULT_FLOWER_COLOR).trim().toLowerCase();
  const cardNormalized = String(greetingCard || '').trim().toLowerCase();
  const addonIds = Array.isArray(addons)
    ? addons
        .map((a) => a.id)
        .filter(Boolean)
        .sort()
        .join(',')
    : '';
  return `${productId}::${wrapId}::${colorNormalized}::${addonIds}::${cardNormalized}`;
}

function sanitizeStoredItem(raw) {
  if (!raw || typeof raw !== 'object' || !raw.productId || !raw.name) return null;
  const basePrice = Math.max(0, Number(raw.basePrice) || 0);
  const wrapping =
    raw.wrapping && typeof raw.wrapping === 'object'
      ? {
          id: String(raw.wrapping.id || 'cream'),
          name: String(raw.wrapping.name || 'Warm Cream'),
          swatch: String(raw.wrapping.swatch || '#F3EDE2'),
          additionalPrice: Math.max(0, Number(raw.wrapping.additionalPrice) || 0),
        }
      : { id: 'cream', name: 'Warm Cream', swatch: '#F3EDE2', additionalPrice: 0 };

  const flowerColor =
    typeof raw.flowerColor === 'string' && raw.flowerColor.trim()
      ? raw.flowerColor.trim().slice(0, 60)
      : DEFAULT_FLOWER_COLOR;

  const addons = Array.isArray(raw.addons)
    ? raw.addons
        .filter((a) => a && typeof a === 'object' && a.id && a.name)
        .map((a) => ({
          id: String(a.id),
          name: String(a.name),
          price: Math.max(0, Number(a.price) || 0),
          priceNote: a.priceNote ? String(a.priceNote) : '',
        }))
    : [];

  const greetingCard = typeof raw.greetingCard === 'string' ? raw.greetingCard.slice(0, 180) : '';
  const quantity = sanitizeQuantity(raw.quantity);
  const unitPrice = calculateUnitPrice(basePrice, wrapping, addons);
  const configKey = buildConfigKey({
    productId: raw.productId,
    wrapping,
    flowerColor,
    greetingCard,
    addons,
  });

  return {
    cartItemId: String(raw.cartItemId || `${configKey}::${Date.now()}`),
    configKey,
    productId: String(raw.productId),
    name: String(raw.name),
    image: String(raw.image || '/images/products/sage-serenade.jpg'),
    basePrice,
    wrapping,
    flowerColor,
    greetingCard,
    addons,
    quantity,
    unitPrice,
  };
}

export function getCartDerived(items) {
  const safeItems = Array.isArray(items) ? items : [];
  let totalQuantity = 0;
  let subtotal = 0;

  for (const item of safeItems) {
    const qty = sanitizeQuantity(item.quantity);
    const unit = Number(item.unitPrice) || 0;
    totalQuantity += qty;
    subtotal += unit * qty;
  }

  return {
    itemCount: safeItems.length,
    totalQuantity,
    subtotal,
  };
}

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      addItem: (payload) => {
        if (!payload || !payload.productId || !payload.name) return;

        const quantity = sanitizeQuantity(payload.quantity);
        const wrapping = payload.wrapping || {
          id: 'cream',
          name: 'Warm Cream',
          swatch: '#F3EDE2',
          additionalPrice: 0,
        };
        const flowerColor =
          typeof payload.flowerColor === 'string' && payload.flowerColor.trim()
            ? payload.flowerColor.trim().slice(0, 60)
            : DEFAULT_FLOWER_COLOR;
        const addons = Array.isArray(payload.addons) ? payload.addons : [];
        const greetingCard = String(payload.greetingCard || '').trim().slice(0, 180);
        const basePrice = Math.max(0, Number(payload.basePrice) || 0);
        const unitPrice = calculateUnitPrice(basePrice, wrapping, addons);
        const configKey = buildConfigKey({
          productId: payload.productId,
          wrapping,
          flowerColor,
          greetingCard,
          addons,
        });

        set((state) => {
          const existingIndex = state.items.findIndex((item) => item.configKey === configKey);
          if (existingIndex !== -1) {
            const nextItems = [...state.items];
            const existing = nextItems[existingIndex];
            nextItems[existingIndex] = {
              ...existing,
              quantity: sanitizeQuantity(existing.quantity + quantity),
            };
            return { items: nextItems };
          }

          const newItem = {
            cartItemId: `${payload.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            configKey,
            productId: payload.productId,
            name: payload.name,
            image: payload.image,
            basePrice,
            wrapping,
            flowerColor,
            greetingCard,
            addons,
            quantity,
            unitPrice,
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (cartItemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        }));
      },

      updateQuantity: (cartItemId, nextQuantity) => {
        const parsed = Number.parseInt(nextQuantity, 10);
        if (!Number.isFinite(parsed) || parsed <= 0) {
          set((state) => ({
            items: state.items.filter((item) => item.cartItemId !== cartItemId),
          }));
          return;
        }
        const safeQty = Math.min(parsed, MAX_QUANTITY);
        set((state) => ({
          items: state.items.map((item) =>
            item.cartItemId === cartItemId ? { ...item, quantity: safeQty } : item
          ),
        }));
      },

      updateCustomization: (cartItemId, updates) => {
        set((state) => {
          const target = state.items.find((item) => item.cartItemId === cartItemId);
          if (!target) return state;

          const wrapping = updates.wrapping ?? target.wrapping;
          const flowerColor =
            updates.flowerColor !== undefined
              ? String(updates.flowerColor || DEFAULT_FLOWER_COLOR).trim().slice(0, 60)
              : target.flowerColor || DEFAULT_FLOWER_COLOR;
          const addons = Array.isArray(updates.addons) ? updates.addons : target.addons;
          const greetingCard =
            updates.greetingCard !== undefined
              ? String(updates.greetingCard).trim().slice(0, 180)
              : target.greetingCard;
          const quantity =
            updates.quantity !== undefined ? sanitizeQuantity(updates.quantity) : target.quantity;
          const unitPrice = calculateUnitPrice(target.basePrice, wrapping, addons);
          const nextConfigKey = buildConfigKey({
            productId: target.productId,
            wrapping,
            flowerColor,
            greetingCard,
            addons,
          });

          const duplicateIndex = state.items.findIndex(
            (item) => item.cartItemId !== cartItemId && item.configKey === nextConfigKey
          );

          if (duplicateIndex !== -1) {
            return {
              items: state.items
                .filter((item) => item.cartItemId !== cartItemId)
                .map((item) =>
                  item.configKey === nextConfigKey
                    ? {
                        ...item,
                        quantity: sanitizeQuantity(item.quantity + quantity),
                      }
                    : item
                ),
            };
          }

          return {
            items: state.items.map((item) =>
              item.cartItemId === cartItemId
                ? {
                    ...item,
                    configKey: nextConfigKey,
                    wrapping,
                    flowerColor,
                    addons,
                    greetingCard,
                    quantity,
                    unitPrice,
                  }
                : item
            ),
          };
        });
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'rey-florist-cart-v1',
      version: 2,
      partialize: (state) => ({ items: state.items }),
      merge: (persistedState, currentState) => {
        const rawItems = Array.isArray(persistedState?.items) ? persistedState.items : [];
        const validItems = rawItems.map(sanitizeStoredItem).filter(Boolean);
        return {
          ...currentState,
          items: validItems,
        };
      },
    }
  )
);
