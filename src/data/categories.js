export const CATEGORIES = [
  {
    id: 'all',
    slug: 'all',
    name: 'Semua Koleksi',
    shortLabel: 'Semua',
    description: 'Seluruh rangkaian bunga segar dan pilihan custom Rey Florist.',
  },
  {
    id: 'birthday',
    slug: 'birthday',
    name: 'Birthday',
    shortLabel: 'Birthday',
    tagline: 'Warna hangat untuk merayakan bertambahnya usia.',
    image: '/images/products/blush-whisper.jpg',
  },
  {
    id: 'anniversary',
    slug: 'anniversary',
    name: 'Anniversary',
    shortLabel: 'Anniversary',
    tagline: 'Rangkaian romantis untuk merayakan perjalanan bersama.',
    image: '/images/products/ivory-grace.jpg',
  },
  {
    id: 'graduation',
    slug: 'graduation',
    name: 'Graduation',
    shortLabel: 'Graduation',
    tagline: 'Cerah dan bersemangat untuk pencapaian hari kelulusan.',
    image: '/images/products/graduation-sunbeam.jpg',
  },
  {
    id: 'congratulations',
    slug: 'congratulations',
    name: 'Congratulations',
    shortLabel: 'Congratulations',
    tagline: 'Elegan untuk pembukaan usaha, promosi, dan kabar baik.',
    image: '/images/products/congrats-atelier.jpg',
  },
  {
    id: 'custom-bouquet',
    slug: 'custom-bouquet',
    name: 'Custom Bouquet',
    shortLabel: 'Custom Bouquet',
    tagline: 'Bebas pilih nuansa warna, wrapping, dan budget sesuai keinginan.',
    image: '/images/products/custom-atelier.jpg',
  },
];

export const FEATURED_CATEGORIES = CATEGORIES.filter((cat) => cat.id !== 'all');
