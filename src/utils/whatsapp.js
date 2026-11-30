import { WHATSAPP_CONFIG } from '../config/whatsappConfig.js';
import { formatRupiah } from './currency.js';

export const WHATSAPP_ADMIN_NUMBER = WHATSAPP_CONFIG.adminNumber;
export const WHATSAPP_DISPLAY_NUMBER = WHATSAPP_CONFIG.displayNumber;
export const WHATSAPP_BASE_URL = WHATSAPP_CONFIG.baseUrl;

const MIME_EXT_MAP = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

const EXT_MIME_MAP = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  avif: 'image/avif',
};

/**
 * Safely encodes a WhatsApp Click-to-Chat URL using URLSearchParams.
 */
export function buildWhatsAppUrl(message) {
  const text = typeof message === 'string' ? message.trim() : '';
  const params = new URLSearchParams();
  if (text) {
    params.set('text', text);
  }
  const query = params.toString();
  return query ? `${WHATSAPP_CONFIG.baseUrl}?${query}` : WHATSAPP_CONFIG.baseUrl;
}

export function buildConsultationUrl(topic = '') {
  const baseMessage = topic
    ? `Halo Rey Florist Cianjur, saya ingin berkonsultasi mengenai ${topic}. Mohon informasinya, terima kasih.`
    : WHATSAPP_CONFIG.defaultConsultationMessage;
  return buildWhatsAppUrl(baseMessage);
}

export function buildCustomBouquetUrl() {
  const message = [
    'Halo Rey Florist Cianjur, saya ingin memesan Custom Bouquet sesuai keinginan.',
    '',
    'Detail rencana bouquet:',
    '- Momen / Acara:',
    '- Nuansa warna bunga & wrapping:',
    '- Estimasi budget:',
    '- Waktu pengambilan / pengiriman:',
    '',
    'Mohon bantuan rekomendasi dan konfirmasi ketersediaan bunganya. Terima kasih.',
  ].join('\n');
  return buildWhatsAppUrl(message);
}

/**
 * Resolves a product image path into an absolute URL and checks whether it is
 * publicly reachable (not localhost / private dev origin).
 */
export function resolveProductImageInfo(imagePath) {
  if (!imagePath || typeof imagePath !== 'string') {
    return { fetchUrl: null, publicUrl: null, isPubliclyAccessible: false };
  }

  const trimmed = imagePath.trim();
  const baseOrigin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://reyflorist.local';

  try {
    const resolved = new URL(trimmed, baseOrigin);
    const isHttp = resolved.protocol === 'http:' || resolved.protocol === 'https:';
    if (!isHttp) {
      return { fetchUrl: null, publicUrl: null, isPubliclyAccessible: false };
    }

    const host = resolved.hostname.toLowerCase();
    const isLocalHost =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host.endsWith('.local');

    return {
      fetchUrl: resolved.href,
      publicUrl: isLocalHost ? null : resolved.href,
      isPubliclyAccessible: !isLocalHost,
    };
  } catch {
    return { fetchUrl: null, publicUrl: null, isPubliclyAccessible: false };
  }
}

function inferImageMeta(imageUrl, responseMime) {
  const cleanHeaderMime = String(responseMime || '')
    .split(';')[0]
    .trim()
    .toLowerCase();

  if (cleanHeaderMime.startsWith('image/')) {
    const ext = MIME_EXT_MAP[cleanHeaderMime] || 'jpg';
    return { mimeType: cleanHeaderMime, ext };
  }

  const pathname = String(imageUrl || '').split('?')[0].toLowerCase();
  const extMatch = pathname.match(/\.([a-z0-9]+)$/);
  const matchedExt = extMatch?.[1];
  if (matchedExt && EXT_MIME_MAP[matchedExt]) {
    return {
      mimeType: EXT_MIME_MAP[matchedExt],
      ext: matchedExt === 'jpeg' ? 'jpg' : matchedExt,
    };
  }

  return { mimeType: null, ext: null };
}

function sanitizeFilenameSlug(slugOrName) {
  return (
    String(slugOrName || 'bouquet')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'bouquet'
  );
}

/**
 * Fetches the actual product image and converts it into a real File object
 * for capability-based native sharing. Never substitutes another product's image.
 */
export async function prepareProductImageFile(imagePath, slugOrName) {
  const { fetchUrl } = resolveProductImageInfo(imagePath);
  if (!fetchUrl) {
    return { file: null, error: 'Tautan gambar produk tidak valid.' };
  }

  try {
    const response = await fetch(fetchUrl, { mode: 'cors' });
    if (!response.ok) {
      return { file: null, error: `Gagal memuat foto produk (HTTP ${response.status}).` };
    }

    const blob = await response.blob();
    if (!blob || blob.size === 0) {
      return { file: null, error: 'File foto produk kosong.' };
    }

    const { mimeType, ext } = inferImageMeta(fetchUrl, blob.type || response.headers.get('content-type'));
    if (!mimeType || !ext) {
      return { file: null, error: 'Format file foto produk tidak didukung untuk dibagikan.' };
    }

    const safeSlug = sanitizeFilenameSlug(slugOrName);
    const filename = `rey-florist-${safeSlug}.${ext}`;
    const file = new File([blob], filename, { type: mimeType });
    return { file, error: null };
  } catch {
    return {
      file: null,
      error: 'Foto produk tidak dapat diunduh otomatis (kendala jaringan atau CORS).',
    };
  }
}

/**
 * Capability-based detection for Web Share API with files (no user-agent sniffing).
 */
export function canBrowserShareFiles(files) {
  if (
    typeof navigator === 'undefined' ||
    typeof navigator.share !== 'function' ||
    typeof navigator.canShare !== 'function'
  ) {
    return false;
  }

  if (!Array.isArray(files) || files.length === 0) {
    return false;
  }

  try {
    return Boolean(navigator.canShare({ files }));
  } catch {
    return false;
  }
}

/**
 * Builds the Indonesian order message for a single product (direct card or customizer).
 */
export function buildSingleProductOrderMessage({
  product,
  wrappingName = 'Belum dipilih (diskusi dengan admin)',
  flowerColor = 'Sesuai foto produk',
  greetingCard = '',
  addons = [],
  quantity = 1,
  unitPrice,
  totalPrice,
  includePublicImageUrl = true,
}) {
  const safeQty = Math.max(1, Number(quantity) || 1);
  const safeUnit = Number(unitPrice ?? product?.price) || 0;
  const safeTotal = Number(totalPrice ?? safeUnit * safeQty) || 0;
  const { publicUrl } = resolveProductImageInfo(product?.image);

  const greetingText = greetingCard?.trim()
    ? `"${greetingCard.trim()}"`
    : 'Belum diisi (tersedia gratis kartu ucapan)';

  const addonsText =
    Array.isArray(addons) && addons.length > 0
      ? addons
          .map((addon) =>
            addon.price > 0
              ? `${addon.name} (${formatRupiah(addon.price)})`
              : `${addon.name} (${addon.priceNote || 'Gratis'})`
          )
          .join(', ')
      : 'Tidak ada';

  const lines = [
    'Halo Rey Florist, saya ingin memesan bouquet berikut.',
    '',
    `Produk: ${product?.name || 'Bouquet Rey Florist'}`,
    `Harga: ${formatRupiah(safeUnit)}${safeQty > 1 ? ` x ${safeQty} = ${formatRupiah(safeTotal)}` : ''}`,
  ];

  if (includePublicImageUrl && publicUrl) {
    lines.push(`Foto Bouquet: ${publicUrl}`);
  }

  lines.push(
    '',
    `Pilihan wrapping: ${wrappingName}`,
    `Warna bunga: ${flowerColor || 'Sesuai foto produk'}`,
    `Kartu ucapan: ${greetingText}`,
    `Add-ons: ${addonsText}`,
    `Jumlah: ${safeQty}`,
    '',
    'Mohon informasi ketersediaan, total akhir, dan konfirmasi pemesanannya.',
    '',
    'Terima kasih.'
  );

  return lines.join('\n');
}

/**
 * Builds the standardized Indonesian order message for multi-item cart checkout.
 */
export function buildOrderMessage(items, subtotal, { includePublicImageUrls = true } = {}) {
  const safeItems = Array.isArray(items) ? items : [];

  const itemBlocks = safeItems.map((item, index) => {
    const unitPrice = Number(item.unitPrice) || 0;
    const quantity = Math.max(1, Number(item.quantity) || 1);
    const lineSubtotal = unitPrice * quantity;
    const wrappingName = item.wrapping?.name || 'Standar (Konfirmasi Admin)';
    const flowerColor = item.flowerColor?.trim() || 'Sesuai foto produk';
    const greetingText = item.greetingCard?.trim()
      ? `"${item.greetingCard.trim()}"`
      : 'Tanpa pesan tertulis (Kartu ucapan gratis tersedia)';

    const addonsList =
      Array.isArray(item.addons) && item.addons.length > 0
        ? item.addons
            .map((addon) =>
              addon.price > 0
                ? `${addon.name} (${formatRupiah(addon.price)})`
                : `${addon.name} (${addon.priceNote || 'Gratis'})`
            )
            .join(', ')
        : 'Tidak ada';

    const { publicUrl } = resolveProductImageInfo(item.image);

    const lines = [
      `${index + 1}. ${item.name}`,
      `   Harga: ${formatRupiah(unitPrice)} x ${quantity} = ${formatRupiah(lineSubtotal)}`,
      `   Wrapping: ${wrappingName}`,
      `   Warna Bunga: ${flowerColor}`,
      `   Kartu Ucapan: ${greetingText}`,
      `   Tambahan Gift: ${addonsList}`,
    ];

    if (includePublicImageUrls && publicUrl) {
      lines.push(`   Foto Bouquet: ${publicUrl}`);
    }

    return lines.join('\n');
  });

  const sections = [
    'Halo Rey Florist, saya ingin memesan bunga.',
    '',
    'DETAIL PESANAN:',
    '',
    itemBlocks.join('\n\n'),
    '',
    `Total Estimasi: ${formatRupiah(subtotal)}`,
    '',
    'Mohon konfirmasi ketersediaan produk, total akhir, dan informasi pemesanan selanjutnya.',
    '',
    'Terima kasih.',
  ];

  return sections.join('\n');
}

export function buildOrderWhatsAppUrl(items, subtotal) {
  return buildWhatsAppUrl(buildOrderMessage(items, subtotal));
}

function openWhatsAppFallbackUrl(url) {
  if (typeof window === 'undefined') return;
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (!opened) {
    // Fallback if browser blocked popup window
    window.location.assign(url);
  }
}

/**
 * Progressive-enhancement WhatsApp ordering for a single bouquet (Card or Customizer).
 * Uses navigator.share({ files }) when supported by browser capability; otherwise
 * opens https://wa.me/6289502278388 with safely encoded order details.
 */
export async function triggerProductWhatsAppOrder({
  product,
  wrappingName,
  flowerColor,
  greetingCard,
  addons,
  quantity = 1,
  unitPrice,
  totalPrice,
}) {
  if (!product) {
    return { status: 'error', message: 'Data produk tidak ditemukan.' };
  }

  const { file, error: imageError } = await prepareProductImageFile(
    product.image,
    product.slug || product.id || product.name
  );

  if (file && canBrowserShareFiles([file])) {
    const shareText = buildSingleProductOrderMessage({
      product,
      wrappingName,
      flowerColor,
      greetingCard,
      addons,
      quantity,
      unitPrice,
      totalPrice,
      includePublicImageUrl: false,
    });

    try {
      await navigator.share({
        title: WHATSAPP_CONFIG.shareTitle,
        text: shareText,
        files: [file],
      });
      return {
        status: 'shared',
        imageAttached: true,
        message: `Pilih WhatsApp dan kirim ke Admin Rey Florist (${WHATSAPP_CONFIG.displayNumber}).`,
      };
    } catch (err) {
      if (err?.name === 'AbortError') {
        return {
          status: 'cancelled',
          imageAttached: false,
          message: 'Pengiriman pesanan dibatalkan.',
        };
      }
      // Fall through cleanly to wa.me fallback if native share rejects unexpectedly
    }
  }

  const fallbackMessage = buildSingleProductOrderMessage({
    product,
    wrappingName,
    flowerColor,
    greetingCard,
    addons,
    quantity,
    unitPrice,
    totalPrice,
    includePublicImageUrl: true,
  });
  const waUrl = buildWhatsAppUrl(fallbackMessage);
  openWhatsAppFallbackUrl(waUrl);

  const { isPubliclyAccessible } = resolveProductImageInfo(product.image);
  let feedback;
  if (imageError) {
    feedback =
      'WhatsApp dibuka dengan detail pesanan. Foto belum dapat dilampirkan otomatis, silakan kirim foto bouquet secara manual jika diperlukan.';
  } else if (!isPubliclyAccessible) {
    feedback =
      'Browser ini belum mendukung lampiran foto otomatis. WhatsApp dibuka dengan detail pesanan; lampirkan foto bouquet secara manual bila diperlukan.';
  } else {
    feedback =
      'Browser ini belum mendukung lampiran file langsung. WhatsApp dibuka dengan detail pesanan dan tautan foto bouquet.';
  }

  return {
    status: 'fallback',
    url: waUrl,
    imageAttached: false,
    message: feedback,
  };
}

/**
 * Progressive-enhancement WhatsApp checkout for multi-item cart orders.
 * Prepares unique product images and checks navigator.canShare({ files }) against
 * the complete prepared file payload before falling back cleanly to wa.me.
 */
export async function triggerCartWhatsAppOrder(items, subtotal) {
  const safeItems = Array.isArray(items) ? items : [];
  if (safeItems.length === 0) {
    return { status: 'error', message: 'Keranjang masih kosong.' };
  }

  // Deduplicate image fetches when multiple cart items share the same bouquet photo
  const uniqueSources = [];
  const seenImages = new Set();
  for (const item of safeItems) {
    if (item.image && !seenImages.has(item.image)) {
      seenImages.add(item.image);
      uniqueSources.push({ image: item.image, slug: item.productId || item.name });
    }
  }

  const results = await Promise.all(
    uniqueSources.map((src) => prepareProductImageFile(src.image, src.slug))
  );

  const preparedFiles = results.map((r) => r.file).filter(Boolean);
  const allImagesPrepared = preparedFiles.length === uniqueSources.length && preparedFiles.length > 0;

  if (allImagesPrepared && canBrowserShareFiles(preparedFiles)) {
    const shareText = buildOrderMessage(safeItems, subtotal, {
      includePublicImageUrls: false,
    });

    try {
      await navigator.share({
        title: WHATSAPP_CONFIG.shareTitle,
        text: shareText,
        files: preparedFiles,
      });
      return {
        status: 'shared',
        imageAttached: true,
        sharedFileCount: preparedFiles.length,
        message: `Pilih WhatsApp dan kirim pesanan beserta ${preparedFiles.length} foto ke Admin Rey Florist (${WHATSAPP_CONFIG.displayNumber}).`,
      };
    } catch (err) {
      if (err?.name === 'AbortError') {
        return {
          status: 'cancelled',
          imageAttached: false,
          message: 'Pengiriman pesanan dibatalkan.',
        };
      }
      // Fall through cleanly to wa.me fallback
    }
  }

  const fallbackMessage = buildOrderMessage(safeItems, subtotal, {
    includePublicImageUrls: true,
  });
  const waUrl = buildWhatsAppUrl(fallbackMessage);
  openWhatsAppFallbackUrl(waUrl);

  const message =
    uniqueSources.length > 1
      ? 'Browser tidak mendukung berbagi semua foto sekaligus. WhatsApp dibuka dengan seluruh detail pesanan; Anda dapat melampirkan foto bouquet satu per satu bila diperlukan.'
      : 'Browser ini belum mendukung lampiran foto otomatis. WhatsApp dibuka dengan detail pesanan lengkap; lampirkan foto bouquet secara manual bila diperlukan.';

  return {
    status: 'fallback',
    url: waUrl,
    imageAttached: false,
    message,
  };
}
