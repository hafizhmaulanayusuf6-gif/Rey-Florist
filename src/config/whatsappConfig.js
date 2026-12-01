/**
 * Centralized WhatsApp configuration for Rey Florist Cianjur.
 * All WhatsApp ordering and consultation links must import from this module.
 */

const configuredSiteUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_PUBLIC_SITE_URL
    ? String(import.meta.env.VITE_PUBLIC_SITE_URL).trim().replace(/\/+$/, '')
    : '';

export const WHATSAPP_CONFIG = {
  brandName: 'Rey Florist',
  city: 'Cianjur',
  adminNumber: '6289502278388',
  displayNumber: '+62 895-0227-8388',
  baseUrl: 'https://wa.me/6289502278388',
  publicSiteUrl: configuredSiteUrl,
  defaultConsultationMessage:
    'Halo Rey Florist, saya ingin bertanya mengenai produk dan layanan Rey Florist.',
};
