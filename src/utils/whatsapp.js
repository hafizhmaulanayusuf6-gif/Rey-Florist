import { WHATSAPP_CONFIG } from '../config/whatsappConfig.js';
import { formatRupiah } from './currency.js';

export const WHATSAPP_ADMIN_NUMBER = WHATSAPP_CONFIG.adminNumber;
export const WHATSAPP_DISPLAY_NUMBER = WHATSAPP_CONFIG.displayNumber;
export const WHATSAPP_BASE_URL = WHATSAPP_CONFIG.baseUrl;

function isLocalOrTunnelHost(hostname) {
  const host = String(hostname || '').toLowerCase();
  if (!host) return true;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.includes('ngrok')
  );
}

/**
 * Resolves a product's actual image path into an absolute HTTP(S) URL.
 * Priority: explicit override -> VITE_PUBLIC_SITE_URL (non-local/non-ngrok in prod)
 * -> live window.location.origin. Returns null if imagePath is missing/invalid.
 */
export function resolveProductImageUrl(imagePath, siteUrlOverride) {
  if (!imagePath || typeof imagePath !== 'string') return null;
  const trimmed = imagePath.trim();
  if (!trimmed) return null;

  const isProdBuild = typeof import.meta !== 'undefined' && Boolean(import.meta.env?.PROD);

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.href;
    } catch {
      return null;
    }
  }

  const configuredOrigin = siteUrlOverride || WHATSAPP_CONFIG.publicSiteUrl || '';
  if (configuredOrigin) {
    try {
      const resolved = new URL(trimmed, configuredOrigin);
      const validProtocol = resolved.protocol === 'https:' || resolved.protocol === 'http:';
      if (validProtocol && (!isProdBuild || !isLocalOrTunnelHost(resolved.hostname))) {
        return resolved.href;
      }
    } catch {
      // Fall back to live origin
    }
  }

  const runtimeOrigin =
    typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';
  if (runtimeOrigin) {
    try {
      const resolved = new URL(trimmed, runtimeOrigin);
      if (resolved.protocol === 'https:' || resolved.protocol === 'http:') {
        return resolved.href;
      }
    } catch {
      return null;
    }
  }

  return null;
}

/**
 * Encodes a WhatsApp Click to Chat URL targeting the official Rey Florist admin number.
 */
export function buildWhatsAppUrl(message) {
  const text = typeof message === 'string' ? message.trim() : '';
  return text
    ? `${WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(text)}`
    : WHATSAPP_CONFIG.baseUrl;
}

export function buildConsultationUrl(topic = '') {
  const baseMessage = topic
    ? `Halo Rey Florist, saya ingin bertanya mengenai ${topic}. Mohon informasinya, terima kasih.`
    : WHATSAPP_CONFIG.defaultConsultationMessage;
  return buildWhatsAppUrl(baseMessage);
}

export function buildCustomBouquetUrl() {
  const message = [
    'Halo Rey Florist, saya ingin berkonsultasi untuk memesan Custom Bouquet.',
    '',
    'Detail rencana bouquet:',
    '- Momen / Acara:',
    '- Nuansa warna bunga & wrapping:',
    '- Estimasi budget:',
    '- Waktu pengambilan / pengiriman:',
    '',
    'Mohon bantuan rekomendasi dan konfirmasi ketersediaannya. Terima kasih.',
  ].join('\n');
  return buildWhatsAppUrl(message);
}

function formatAddonsText(addons) {
  if (!Array.isArray(addons) || addons.length === 0) {
    return 'Tidak ada';
  }
  return addons
    .map((addon) =>
      addon.price > 0
        ? `${addon.name} (${formatRupiah(addon.price)})`
        : `${addon.name} (${addon.priceNote || 'Gratis'})`
    )
    .join(', ');
}

/**
 * Builds an Indonesian Click to Chat order message for a single bouquet.
 */
export function buildSingleProductOrderMessage({
  product,
  wrappingName,
  flowerColor,
  greetingCard = '',
  addons = [],
  quantity = 1,
  unitPrice,
  totalPrice,
  publicSiteUrl,
}) {
  const safeQty = Math.max(1, Number(quantity) || 1);
  const safeUnit = Number(unitPrice ?? product?.price) || 0;
  const safeTotal = Number(totalPrice ?? safeUnit * safeQty) || 0;
  const imageUrl = resolveProductImageUrl(product?.image, publicSiteUrl);

  const lines = [
    'Halo Rey Florist, saya ingin memesan bouquet berikut.',
    '',
    `Produk: ${product?.name || 'Bouquet Rey Florist'}`,
    `Harga: ${formatRupiah(safeUnit)}${safeQty > 1 ? ` (Total estimasi: ${formatRupiah(safeTotal)})` : ''}`,
  ];

  if (imageUrl) {
    lines.push(`Foto Bouquet: ${imageUrl}`);
  }

  lines.push('');

  if (wrappingName) {
    lines.push(`Pilihan wrapping: ${wrappingName}`);
  }
  if (flowerColor) {
    lines.push(`Warna bunga: ${flowerColor}`);
  }

  lines.push(
    `Kartu ucapan: ${greetingCard?.trim() ? greetingCard.trim() : 'Belum diisi'}`,
    `Add-ons: ${formatAddonsText(addons)}`,
    `Jumlah: ${safeQty}`,
    '',
    'Mohon informasi ketersediaan, total akhir, dan konfirmasi pemesanannya.',
    '',
    'Terima kasih.'
  );

  return lines.join('\n');
}

/**
 * Builds an Indonesian Click to Chat order message for multi-product cart checkout.
 */
export function buildOrderMessage(items, subtotal, { publicSiteUrl } = {}) {
  const safeItems = Array.isArray(items) ? items : [];

  if (safeItems.length === 1) {
    const onlyItem = safeItems[0];
    const qty = Math.max(1, Number(onlyItem.quantity) || 1);
    const unit = Number(onlyItem.unitPrice) || 0;
    return buildSingleProductOrderMessage({
      product: { name: onlyItem.name, image: onlyItem.image, price: unit },
      wrappingName: onlyItem.wrapping?.name,
      flowerColor: onlyItem.flowerColor,
      greetingCard: onlyItem.greetingCard,
      addons: onlyItem.addons,
      quantity: qty,
      unitPrice: unit,
      totalPrice: unit * qty,
      publicSiteUrl,
    });
  }

  const itemBlocks = safeItems.map((item, index) => {
    const unitPrice = Number(item.unitPrice) || 0;
    const quantity = Math.max(1, Number(item.quantity) || 1);
    const imageUrl = resolveProductImageUrl(item.image, publicSiteUrl);

    const lines = [
      `${index + 1}. ${item.name}`,
      `   Harga: ${formatRupiah(unitPrice)}`,
    ];

    if (imageUrl) {
      lines.push(`   Foto Bouquet: ${imageUrl}`);
    }
    if (item.wrapping?.name) {
      lines.push(`   Wrapping: ${item.wrapping.name}`);
    }
    if (item.flowerColor?.trim()) {
      lines.push(`   Warna bunga: ${item.flowerColor.trim()}`);
    }

    lines.push(
      `   Kartu ucapan: ${item.greetingCard?.trim() ? item.greetingCard.trim() : 'Belum diisi'}`,
      `   Add-ons: ${formatAddonsText(item.addons)}`,
      `   Jumlah: ${quantity}`
    );

    return lines.join('\n');
  });

  return [
    'Halo Rey Florist, saya ingin memesan beberapa bouquet berikut.',
    '',
    itemBlocks.join('\n\n'),
    '',
    `Total estimasi: ${formatRupiah(subtotal)}`,
    '',
    'Mohon informasi ketersediaan dan total akhir pesanan.',
    '',
    'Terima kasih.',
  ].join('\n');
}

export function buildSingleProductWhatsAppUrl(orderData) {
  return buildWhatsAppUrl(buildSingleProductOrderMessage(orderData));
}

export function buildOrderWhatsAppUrl(items, subtotal, options) {
  return buildWhatsAppUrl(buildOrderMessage(items, subtotal, options));
}

/**
 * Navigates directly to WhatsApp Click to Chat in a single navigation step.
 */
export function openWhatsAppChat(whatsappUrl) {
  if (typeof window === 'undefined' || !whatsappUrl) return;
  window.location.href = whatsappUrl;
}

export function openProductWhatsAppOrder(orderData) {
  const url = buildSingleProductWhatsAppUrl(orderData);
  openWhatsAppChat(url);
  return url;
}

export function openCartWhatsAppOrder(items, subtotal, options) {
  const url = buildOrderWhatsAppUrl(items, subtotal, options);
  openWhatsAppChat(url);
  return url;
}
