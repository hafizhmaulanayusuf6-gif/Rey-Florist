/**
 * Centralized catalog data for Rey Florist Cianjur.
 * IMPORTANT: Prices, sample bouquet names, and optional add-on estimates below
 * are clearly marked temporary sample data until official owner pricing & photos
 * are confirmed via admin.
 */

export const WRAPPING_OPTIONS = [
  {
    id: 'cream',
    name: 'Warm Cream',
    swatch: '#F3EDE2',
    borderColor: '#D6CCB9',
    additionalPrice: 0,
    note: 'Termasuk · Contoh opsi wrapping',
  },
  {
    id: 'sage-green',
    name: 'Sage Green',
    swatch: '#8A9A84',
    borderColor: '#677862',
    additionalPrice: 0,
    note: 'Termasuk · Contoh opsi wrapping',
  },
  {
    id: 'dusty-pink',
    name: 'Dusty Pink',
    swatch: '#DDB7B0',
    borderColor: '#BE928A',
    additionalPrice: 0,
    note: 'Termasuk · Contoh opsi wrapping',
  },
  {
    id: 'kraft-brown',
    name: 'Kraft Brown',
    swatch: '#B99876',
    borderColor: '#927354',
    additionalPrice: 0,
    note: 'Termasuk · Contoh opsi wrapping',
  },
];

export const FLOWER_COLOR_OPTIONS = [
  'Sesuai foto produk',
  'Putih & Ivory',
  'Peach & Terracotta',
  'Pink Pastel',
  'Kuning Cerah',
];

export const ADDON_OPTIONS = [
  {
    id: 'greeting-card-print',
    name: 'Kartu Ucapan Cetak',
    description: 'Kartu ucapan fisik dengan pesan pilihanmu.',
    price: 0,
    priceNote: 'Gratis',
    isConfirmedFree: true,
  },
  {
    id: 'chocolate-gift',
    name: 'Cokelat Gift Box',
    description: 'Tambahan cokelat manis untuk melengkapi bouquet (estimasi contoh).',
    price: 45000,
    priceNote: 'Estimasi contoh · konfirmasi admin',
    isSampleEstimate: true,
  },
  {
    id: 'teddy-mini',
    name: 'Boneka Teddy Mini',
    description: 'Boneka kecil pendamping bouquet wisuda atau ulang tahun (estimasi contoh).',
    price: 55000,
    priceNote: 'Estimasi contoh · konfirmasi admin',
    isSampleEstimate: true,
  },
  {
    id: 'additional-gift',
    name: 'Request Gift Tambahan',
    description: 'Pita khusus atau permintaan gift lain sesuai diskusi admin.',
    price: 0,
    priceNote: 'Harga dikonfirmasi admin',
    isPriceOnConfirm: true,
  },
];

export const PRODUCTS = [
  {
    id: 'sage-serenade',
    name: 'Sage Serenade',
    slug: 'sage-serenade',
    category: 'anniversary',
    categoryLabel: 'Anniversary',
    price: 185000,
    isSampleData: true,
    isBestSeller: true,
    badge: 'Best Seller',
    availability: 'Konfirmasi ketersediaan ke admin',
    description:
      'Komposisi mawar gading, kamomil segar, dan daun eucalyptus dengan balutan kertas sage matte yang tenang dan rapi. Cocok untuk perayaan penuh makna.',
    image: '/images/products/sage-serenade.jpg',
    gallery: ['/images/products/sage-serenade.jpg', '/images/wrapping/wrapping-detail.jpg'],
    customizationOptions: {
      defaultWrappingId: 'sage-green',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
  {
    id: 'terracotta-bloom',
    name: 'Terracotta Bloom',
    slug: 'terracotta-bloom',
    category: 'birthday',
    categoryLabel: 'Birthday',
    price: 210000,
    isSampleData: true,
    isBestSeller: true,
    badge: 'Best Seller',
    availability: 'Konfirmasi ketersediaan ke admin',
    description:
      'Nuansa mawar peach dan terracotta hangat dipadukan dedaunan hijau lembut serta kertas cream linen. Memberi kesan ceria namun tetap dewasa.',
    image: '/images/products/terracotta-bloom.jpg',
    gallery: ['/images/products/terracotta-bloom.jpg', '/images/wrapping/wrapping-detail.jpg'],
    customizationOptions: {
      defaultWrappingId: 'cream',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
  {
    id: 'ivory-grace',
    name: 'Ivory Grace',
    slug: 'ivory-grace',
    category: 'anniversary',
    categoryLabel: 'Anniversary',
    price: 245000,
    isSampleData: true,
    isBestSeller: true,
    badge: 'Best Seller',
    availability: 'Konfirmasi ketersediaan ke admin',
    description:
      'Mawar blush dan ivory pilihan dengan aksen baby breath dalam balutan dusty pink yang lembut. Dirangkai khusus untuk momen romantis.',
    image: '/images/products/ivory-grace.jpg',
    gallery: ['/images/products/ivory-grace.jpg', '/images/gallery/florist-craft.jpg'],
    customizationOptions: {
      defaultWrappingId: 'dusty-pink',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
  {
    id: 'graduation-sunbeam',
    name: 'Sunbeam Graduation',
    slug: 'graduation-sunbeam',
    category: 'graduation',
    categoryLabel: 'Graduation',
    price: 165000,
    isSampleData: true,
    isBestSeller: true,
    badge: 'Best Seller',
    availability: 'Konfirmasi ketersediaan ke admin',
    description:
      'Bunga matahari cerah bersama daisy putih dan eucalyptus segar dengan wrapping kraft natural. Pas untuk merayakan kelulusan dan langkah baru.',
    image: '/images/products/graduation-sunbeam.jpg',
    gallery: ['/images/products/graduation-sunbeam.jpg', '/images/wrapping/wrapping-detail.jpg'],
    customizationOptions: {
      defaultWrappingId: 'kraft-brown',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
  {
    id: 'blush-whisper',
    name: 'Blush Whisper',
    slug: 'blush-whisper',
    category: 'birthday',
    categoryLabel: 'Birthday',
    price: 155000,
    isSampleData: true,
    isBestSeller: false,
    badge: 'Pilihan Ulang Tahun',
    availability: 'Konfirmasi ketersediaan ke admin',
    description:
      'Perpaduan anyelir merah muda pastel dan mawar mini cream yang manis, ringan dibawa, dan mudah dipadukan dengan kartu ucapan personal.',
    image: '/images/products/blush-whisper.jpg',
    gallery: ['/images/products/blush-whisper.jpg', '/images/gallery/florist-craft.jpg'],
    customizationOptions: {
      defaultWrappingId: 'dusty-pink',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
  {
    id: 'congrats-atelier',
    name: 'Atelier Champagne',
    slug: 'atelier-champagne',
    category: 'congratulations',
    categoryLabel: 'Congratulations',
    price: 275000,
    isSampleData: true,
    isBestSeller: false,
    badge: 'Ucapan Selamat',
    availability: 'Konfirmasi ketersediaan ke admin',
    description:
      'Mawar champagne dan lisianthus putih dalam balutan dua lapis sage dan ivory. Memberi kesan rapi dan berkelas untuk pembukaan usaha maupun promosi.',
    image: '/images/products/congrats-atelier.jpg',
    gallery: ['/images/products/congrats-atelier.jpg', '/images/wrapping/wrapping-detail.jpg'],
    customizationOptions: {
      defaultWrappingId: 'sage-green',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
  {
    id: 'meadow-celebration',
    name: 'Meadow Celebration',
    slug: 'meadow-celebration',
    category: 'congratulations',
    categoryLabel: 'Congratulations',
    price: 195000,
    isSampleData: true,
    isBestSeller: false,
    badge: null,
    availability: 'Konfirmasi ketersediaan ke admin',
    description:
      'Rangkaian bunga musiman bernuansa hangat dengan komposisi daun segar yang lapang. Siap dikirim cepat bersama kartu ucapan gratis.',
    image: '/images/hero/hero-bouquet.jpg',
    gallery: ['/images/hero/hero-bouquet.jpg', '/images/gallery/florist-craft.jpg'],
    customizationOptions: {
      defaultWrappingId: 'cream',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
  {
    id: 'custom-atelier-bouquet',
    name: 'Custom Bouquet Sesuai Budget',
    slug: 'custom-atelier-bouquet',
    category: 'custom-bouquet',
    categoryLabel: 'Custom Bouquet',
    price: 150000,
    isSampleData: true,
    isBestSeller: false,
    badge: 'Custom',
    availability: 'Dirangkai sesuai diskusi admin',
    description:
      'Mulai dari estimasi contoh di atas, kamu bebas menentukan palet warna, gaya wrapping, serta budget bersama tim florist kami di Cianjur.',
    image: '/images/products/custom-atelier.jpg',
    gallery: ['/images/products/custom-atelier.jpg', '/images/wrapping/wrapping-detail.jpg'],
    customizationOptions: {
      defaultWrappingId: 'cream',
      supportsGreetingCard: true,
      supportsAddons: true,
    },
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gallery-1',
    src: '/images/gallery/florist-craft.jpg',
    alt: 'Contoh meja perangkaian bunga segar dengan kartu ucapan dan pita linen',
    caption: 'Persiapan bunga segar & kartu ucapan',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-2',
    src: '/images/wrapping/wrapping-detail.jpg',
    alt: 'Contoh pilihan kertas wrapping warna warm cream, sage green, dusty pink, dan kraft',
    caption: 'Eksplorasi palet wrapping matte',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gallery-3',
    src: '/images/products/custom-atelier.jpg',
    alt: 'Contoh proses pengikatan pita satin pada hand bouquet custom',
    caption: 'Detail pengikatan tangan',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gallery-4',
    src: '/images/hero/hero-bouquet.jpg',
    alt: 'Contoh rangkaian bouquet mawar peach, ranunculus gading, dan daun eucalyptus',
    caption: 'Komposisi warna natural dan lembut',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
];

export function getProductById(productId) {
  return PRODUCTS.find((p) => p.id === productId) || null;
}
