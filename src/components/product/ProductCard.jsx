import { Plus } from 'lucide-react';
import { formatRupiah } from '../../utils/currency';

const FALLBACK_IMAGE = '/images/hero/hero-bouquet.jpg';

export default function ProductCard({ product, onSelect }) {
  const handleOpen = () => {
    if (typeof onSelect === 'function') {
      onSelect(product);
    }
  };

  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`Pilih dan kustomisasi ${product.name}`}
        className="relative block w-full overflow-hidden bg-[#E6EAE1] text-left focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src={product.image}
            alt={`Contoh rangkaian bunga ${product.name} dari Rey Florist`}
            width={400}
            height={500}
            loading="lazy"
            onError={(e) => {
              if (e.currentTarget.dataset.fallbackApplied) return;
              e.currentTarget.dataset.fallbackApplied = 'true';
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        </div>

        {(product.badge === 'Best Seller' || product.badge === 'Custom') && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#FAF8F5]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1E241E]">
            {product.badge}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5C6458]">
          {product.categoryLabel}
        </p>

        <h3 className="mt-1 font-serif text-[18px] leading-snug font-normal text-[#1E241E] sm:text-[21px]">
          <button
            type="button"
            onClick={handleOpen}
            className="text-left transition-colors hover:text-[#3A4D39]"
          >
            {product.name}
          </button>
        </h3>

        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="text-[15px] font-semibold text-[#1E241E] tabular-nums sm:text-[16px]">
            {formatRupiah(product.price)}
          </p>
          {product.isSampleData && (
            <span className="text-[11px] text-[#5C6458]">Estimasi</span>
          )}
        </div>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex min-h-[44px] w-full items-center justify-between border-t border-[#1E241E]/15 pt-2.5 text-[13px] font-semibold text-[#1E241E] transition-colors hover:border-[#3A4D39] hover:text-[#3A4D39]"
          >
            <span>Pilih &amp; Kustomisasi</span>
            <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
