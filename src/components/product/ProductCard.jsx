import { useState } from 'react';
import { Loader2, MessageCircle, SlidersHorizontal } from 'lucide-react';
import toast from 'react-hot-toast';
import { WRAPPING_OPTIONS } from '../../data/products';
import { formatRupiah } from '../../utils/currency';
import { triggerProductWhatsAppOrder } from '../../utils/whatsapp';

const FALLBACK_IMAGE = '/images/hero/hero-bouquet.jpg';

export default function ProductCard({ product, onSelect }) {
  const [isPreparing, setIsPreparing] = useState(false);

  const handleOpen = () => {
    if (typeof onSelect === 'function') {
      onSelect(product);
    }
  };

  const handleDirectWhatsAppOrder = async () => {
    if (isPreparing) return;
    setIsPreparing(true);
    try {
      const defaultWrap =
        WRAPPING_OPTIONS.find((w) => w.id === product?.customizationOptions?.defaultWrappingId) ||
        WRAPPING_OPTIONS[0];

      const result = await triggerProductWhatsAppOrder({
        product,
        wrappingName: `${defaultWrap.name} (standar produk)`,
        flowerColor: 'Sesuai foto produk',
        greetingCard: '',
        addons: [],
        quantity: 1,
        unitPrice: product.price,
        totalPrice: product.price,
      });

      if (result.status === 'cancelled') {
        toast(result.message);
      } else if (result.status === 'error') {
        toast.error(result.message);
      } else {
        toast(result.message);
      }
    } catch {
      toast.error('Gagal menyiapkan pesanan WhatsApp. Silakan coba kembali.');
    } finally {
      setIsPreparing(false);
    }
  };

  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`Lihat dan kustomisasi ${product.name}`}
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

        <div className="mt-auto space-y-1.5 pt-3.5">
          <button
            type="button"
            disabled={isPreparing}
            onClick={handleDirectWhatsAppOrder}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#3A4D39] px-3 text-[12px] font-semibold text-[#FAF8F5] transition-colors hover:bg-[#263425] disabled:opacity-60 sm:text-[13px]"
          >
            {isPreparing ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Menyiapkan Pesanan...</span>
              </>
            ) : (
              <>
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pesan via WhatsApp</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex min-h-[40px] w-full items-center justify-between border-t border-[#1E241E]/12 pt-2 text-[12px] font-semibold text-[#5C6458] transition-colors hover:border-[#3A4D39] hover:text-[#1E241E] sm:text-[13px]"
          >
            <span>Pilih &amp; Kustomisasi</span>
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
