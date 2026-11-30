import { Minus, Pencil, Plus, Trash2 } from 'lucide-react';
import { formatRupiah } from '../../utils/currency';

const FALLBACK_IMAGE = '/images/hero/hero-bouquet.jpg';

export default function CartItem({ item, onUpdateQuantity, onRemove, onEdit }) {
  const itemSubtotal = (Number(item.unitPrice) || 0) * (Number(item.quantity) || 1);

  return (
    <li className="py-5 first:pt-1">
      <div className="flex gap-4">
        <div className="aspect-[4/5] w-20 shrink-0 overflow-hidden bg-[#ECEFE9]">
          <img
            src={item.image}
            alt={item.name}
            width={80}
            height={100}
            onError={(e) => {
              if (e.currentTarget.dataset.fallbackApplied) return;
              e.currentTarget.dataset.fallbackApplied = 'true';
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate font-serif text-lg font-normal text-[#1E241E]">{item.name}</h3>
            <p className="shrink-0 text-sm font-semibold text-[#1E241E] tabular-nums">
              {formatRupiah(itemSubtotal)}
            </p>
          </div>

          <div className="mt-1.5 space-y-1 text-xs text-[#5C6458]">
            <p className="flex items-center gap-1.5">
              <span
                className="inline-block h-3 w-3 shrink-0 rounded-full border border-[#1E241E]/25"
                style={{ backgroundColor: item.wrapping?.swatch || '#F3EDE2' }}
                aria-hidden="true"
              />
              <span>Wrapping: {item.wrapping?.name || 'Warm Cream'}</span>
            </p>

            {item.flowerColor && (
              <p>Warna bunga: {item.flowerColor}</p>
            )}

            {item.greetingCard ? (
              <p className="line-clamp-2 italic text-[#3A4D39]">
                Kartu ucapan: &ldquo;{item.greetingCard}&rdquo;
              </p>
            ) : (
              <p>Kartu ucapan: Polos / tanpa pesan tertulis</p>
            )}

            {Array.isArray(item.addons) && item.addons.length > 0 && (
              <p>Tambahan: {item.addons.map((addon) => addon.name).join(', ')}</p>
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF]">
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
                aria-label={`Kurangi jumlah ${item.name}`}
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center text-[#1E241E] transition-colors hover:bg-[#ECEFE9]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-[28px] text-center text-xs font-semibold text-[#1E241E] tabular-nums">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
                aria-label={`Tambah jumlah ${item.name}`}
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center text-[#1E241E] transition-colors hover:bg-[#ECEFE9]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onEdit(item)}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#3A4D39] transition-opacity hover:opacity-70"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ubah</span>
              </button>
              <button
                type="button"
                onClick={() => onRemove(item.cartItemId, item.name)}
                aria-label={`Hapus ${item.name} dari keranjang`}
                className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-[#A84A2D] transition-opacity hover:opacity-70"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
