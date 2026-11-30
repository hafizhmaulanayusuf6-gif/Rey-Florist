import { formatRupiah } from './currency.js';

export const WHATSAPP_ADMIN_NUMBER = '6281910001701';
export const WHATSAPP_DISPLAY_NUMBER = '+62 819-1000-1701';

export function buildWhatsAppUrl(message) {
  const text = typeof message === 'string' ? message.trim() : '';
  return `https://wa.me/${WHATSAPP_ADMIN_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildConsultationUrl(topic = '') {
  const baseMessage = topic
    ? `Halo Rey Florist Cianjur, saya ingin berkonsultasi mengenai ${topic}. Mohon informasinya, terima kasih.`
    : 'Halo Rey Florist Cianjur, saya ingin berkonsultasi mengenai pilihan rangkaian bunga yang tersedia. Mohon informasinya, terima kasih.';
  return buildWhatsAppUrl(baseMessage);
}

export function buildCustomBouquetUrl() {
  const message = [
    'Halo Rey Florist Cianjur, saya ingin memesan Custom Bouquet sesuai keinginan.',
    '',
    'Detail rencana bouquet:',
    '- Momen / Acara:',
    '- Nuansa warna / wrapping:',
    '- Estimasi budget:',
    '- Waktu pengambilan / pengiriman:',
    '',
    'Mohon bantuan rekomendasi dan konfirmasi ketersediaan bunganya. Terima kasih.',
  ].join('\n');
  return buildWhatsAppUrl(message);
}

/**
 * Generates the standardized WhatsApp order message for Rey Florist checkout.
 * Customer always reviews and sends manually inside WhatsApp.
 */
export function buildOrderMessage(items, subtotal) {
  const safeItems = Array.isArray(items) ? items : [];

  const itemBlocks = safeItems.map((item, index) => {
    const unitPrice = Number(item.unitPrice) || 0;
    const quantity = Math.max(1, Number(item.quantity) || 1);
    const wrappingName = item.wrapping?.name || 'Standar (Konfirmasi Admin)';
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

    return [
      `${index + 1}. ${item.name}`,
      `   Harga: ${formatRupiah(unitPrice)} / item`,
      `   Jumlah: ${quantity}`,
      `   Wrapping: ${wrappingName}`,
      `   Greeting Card: ${greetingText}`,
      `   Additional Gift: ${addonsList}`,
    ].join('\n');
  });

  const sections = [
    'Halo Rey Florist, saya ingin memesan bunga.',
    '',
    'DETAIL PESANAN:',
    '',
    itemBlocks.join('\n\n'),
    '',
    `Subtotal: ${formatRupiah(subtotal)}`,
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
