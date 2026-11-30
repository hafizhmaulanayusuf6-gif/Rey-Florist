import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGroup, motion } from 'framer-motion';
import { ChevronRight, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { buildCustomBouquetUrl } from '../utils/whatsapp';
import Container from '../components/shared/Container';
import Button from '../components/shared/Button';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';
import { BOTANICAL_EASE } from '../components/shared/MotionPrimitives';

const PRICE_RANGES = [
  { id: 'all', label: 'Semua Harga', min: 0, max: Infinity },
  { id: 'under-175', label: 'Di bawah Rp 175.000', min: 0, max: 174999 },
  { id: '175-225', label: 'Rp 175.000 - Rp 225.000', min: 175000, max: 225000 },
  { id: 'above-225', label: 'Di atas Rp 225.000', min: 225001, max: Infinity },
];

const SORT_OPTIONS = [
  { id: 'featured', label: 'Paling Populer' },
  { id: 'price-asc', label: 'Harga: Rendah ke Tinggi' },
  { id: 'price-desc', label: 'Harga: Tinggi ke Rendah' },
  { id: 'name-asc', label: 'Nama: A ke Z' },
];

export default function Shop({ onSelectProduct }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const validCategory = CATEGORIES.some((c) => c.slug === initialCategory)
    ? initialCategory
    : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const setSelectedCategory = (slug) => {
    const nextParams = new URLSearchParams(searchParams);
    if (slug === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', slug);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const hasActiveFilters =
    validCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    priceRangeId !== 'all' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    setSearchQuery('');
    setPriceRangeId('all');
    setSortBy('featured');
    setSelectedCategory('all');
  };

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    const query = searchQuery.trim().toLowerCase();

    const matched = PRODUCTS.filter((product) => {
      if (validCategory !== 'all' && product.category !== validCategory) {
        return false;
      }
      if (product.price < range.min || product.price > range.max) {
        return false;
      }
      if (query) {
        const haystack =
          `${product.name} ${product.description} ${product.categoryLabel}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    } else {
      sorted.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    }

    return sorted;
  }, [validCategory, priceRangeId, searchQuery, sortBy]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === validCategory) || CATEGORIES[0];

  return (
    <div className="bg-[#FAF8F5] pt-[92px] pb-20 sm:pt-[112px] sm:pb-28">
      <Container>
        {/* Restrained editorial shop header (FLO clarity + botanical typography) */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-xs font-medium text-[#5C6458]"
        >
          <Link to="/" className="transition-colors hover:text-[#1E241E]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[#1E241E]" aria-current="page">
            Shop
          </span>
        </nav>

        <div className="flex flex-col gap-4 border-b border-[#E5E6DF] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-serif text-[clamp(1.95rem,4.2vw,3.55rem)] leading-[1.06] font-normal text-[#1E241E]">
              Find your perfect <em className="font-normal italic text-[#3A4D39]">bouquet.</em>
            </h1>
            <p className="mt-2.5 max-w-[54ch] text-[15px] leading-relaxed text-[#5C6458] sm:text-base">
              Rangkaian bunga pilihan untuk setiap perasaan dan perayaan.
            </p>
          </div>

          <p className="max-w-[36ch] border-l border-[#3A4D39]/35 pl-3.5 text-xs leading-relaxed text-[#5C6458]">
            Harga katalog bersifat estimasi contoh. Stok bunga segar serta total akhir dikonfirmasi
            admin Rey Florist melalui WhatsApp.
          </p>
        </div>

        {/* FLO-inspired horizontal category navigation with shared layoutId underline */}
        <div className="border-b border-[#E5E6DF]">
          <LayoutGroup id="shop-categories">
            <div
              role="group"
              aria-label="Filter kategori bunga"
              className="no-scrollbar -mb-px flex items-center gap-6 overflow-x-auto sm:gap-8"
            >
              {CATEGORIES.map((category) => {
                const isSelected = validCategory === category.slug;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category.slug)}
                    className={`relative min-h-[48px] shrink-0 py-3 text-sm whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'font-semibold text-[#1E241E]'
                        : 'font-medium text-[#5C6458] hover:text-[#1E241E]'
                    }`}
                  >
                    <span>{category.name}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="shopCategoryUnderline"
                        transition={{ duration: 0.3, ease: BOTANICAL_EASE }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3A4D39]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Clean search, price range, and sort toolbar */}
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-[380px]">
            <label htmlFor="shop-search-input" className="sr-only">
              Cari rangkaian bunga
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C6458]"
              aria-hidden="true"
            />
            <input
              id="shop-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama bouquet, bunga, atau momen..."
              className="min-h-[44px] w-full rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF] pr-10 pl-10 text-sm text-[#1E241E] placeholder:text-[#777D73] focus:border-[#3A4D39] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus kata kunci pencarian"
                className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#5C6458] hover:text-[#1E241E]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Desktop price filter, sort, and reset */}
          <div className="hidden items-center gap-4 md:flex">
            <div className="flex items-center gap-2">
              <label htmlFor="desktop-price-filter" className="text-xs font-medium text-[#5C6458]">
                Harga
              </label>
              <select
                id="desktop-price-filter"
                value={priceRangeId}
                onChange={(e) => setPriceRangeId(e.target.value)}
                className="min-h-[44px] rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1E241E] focus:border-[#3A4D39] focus:outline-none"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="desktop-sort-select" className="text-xs font-medium text-[#5C6458]">
                Urutkan
              </label>
              <select
                id="desktop-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="min-h-[44px] rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1E241E] focus:border-[#3A4D39] focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#3A4D39] px-1 text-xs font-semibold text-[#3A4D39] transition-opacity hover:opacity-75"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Mobile filter trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#1E241E]"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Filter Harga &amp; Urutkan</span>
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[#E5E6DF] bg-[#FAF8F5] px-3.5 text-xs font-semibold text-[#3A4D39]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Catalog Region */}
        <section aria-labelledby="shop-catalog-heading" className="mt-7">
          <h2 id="shop-catalog-heading" className="sr-only">
            Daftar Katalog Rangkaian Bunga
          </h2>

          <div className="mb-7 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C6458] sm:text-sm">
            <p aria-live="polite">
              Menampilkan{' '}
              <strong className="font-semibold text-[#1E241E] tabular-nums">
                {filteredProducts.length}
              </strong>{' '}
              rangkaian pada{' '}
              <strong className="font-semibold text-[#1E241E]">{activeCategoryObj.name}</strong>.
            </p>
            <a
              href={buildCustomBouquetUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#3A4D39]/40 pb-0.5 font-semibold text-[#3A4D39] transition-opacity hover:opacity-75"
            >
              Ingin custom sesuai budget? Tanya admin
            </a>
          </div>

          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              onSelectProduct={onSelectProduct}
              columns={4}
            />
          ) : (
            <EmptyState
              icon={Search}
              title="Tidak ada rangkaian yang cocok"
              description="Coba ubah kata kunci pencarian, pilih kategori lain, atau reset filter harga. Kamu juga bisa memesan custom bouquet langsung lewat WhatsApp."
              actionLabel="Reset Semua Filter"
              onAction={resetFilters}
              className="my-6"
            />
          )}
        </section>
      </Container>

      {/* Mobile Filter & Sort Modal */}
      <Modal
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        ariaLabel="Filter dan urutkan katalog"
        maxWidthClass="max-w-[520px]"
      >
        <div className="flex items-center justify-between border-b border-[#E5E6DF] px-5 py-4">
          <h2 className="font-serif text-xl font-normal text-[#1E241E]">Filter &amp; Urutkan</h2>
          <button
            type="button"
            onClick={() => setMobileFilterOpen(false)}
            aria-label="Tutup panel filter"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#1E241E]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto px-5 py-5">
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6458]">
              Rentang Harga Contoh
            </legend>
            <div className="mt-3 divide-y divide-[#E5E6DF] border-t border-b border-[#E5E6DF]">
              {PRICE_RANGES.map((range) => (
                <label
                  key={range.id}
                  className="flex min-h-[48px] items-center gap-3 py-2 text-sm text-[#1E241E]"
                >
                  <input
                    type="radio"
                    name="mobile-price-range"
                    checked={priceRangeId === range.id}
                    onChange={() => setPriceRangeId(range.id)}
                    className="h-4 w-4 accent-[#3A4D39]"
                  />
                  <span className={priceRangeId === range.id ? 'font-semibold' : 'font-normal'}>
                    {range.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="mobile-sort-select"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6458]"
            >
              Urutkan Produk
            </label>
            <select
              id="mobile-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="mt-2.5 min-h-[46px] w-full rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#1E241E]"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-3 border-t border-[#E5E6DF] bg-[#FFFFFF] px-5 py-4">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => {
              resetFilters();
              setMobileFilterOpen(false);
            }}
            className="flex-1"
          >
            Reset
          </Button>
          <Button
            type="button"
            variant="sage"
            size="md"
            onClick={() => setMobileFilterOpen(false)}
            className="flex-1"
          >
            Terapkan
          </Button>
        </div>
      </Modal>
    </div>
  );
}
