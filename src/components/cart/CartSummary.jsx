import { useState } from 'react';
import { Loader2, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatRupiah } from '../../utils/currency';
import { triggerCartWhatsAppOrder } from '../../utils/whatsapp';
import Button from '../shared/Button';

export default function CartSummary({ items, totalQuantity, subtotal, onContinueShopping }) {
  const [isPreparing, setIsPreparing] = useState(false);

  const handleCheckout = async () => {
    if (isPreparing || !items || items.length === 0) return;
    setIsPreparing(true);
    try {
      const result = await triggerCartWhatsAppOrder(items, subtotal);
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
    <div className="border-t border-[#E5E6DF] bg-[#FFFFFF] px-6 py-5">
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between text-sm text-[#5C6458]">
          <span>Subtotal ({totalQuantity} bouquet)</span>
          <span className="text-lg font-bold text-[#1E241E] tabular-nums">
            {formatRupiah(subtotal)}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[#5C6458]">
          Estimasi sementara. Ketersediaan bunga segar, biaya pengiriman, dan total akhir dikonfirmasi
          admin Rey Florist melalui WhatsApp.
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2.5">
        <Button
          type="button"
          variant="primary"
          size="lg"
          disabled={isPreparing}
          onClick={handleCheckout}
          className="w-full"
        >
          {isPreparing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Menyiapkan Pesanan...</span>
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Lanjut Pesan via WhatsApp</span>
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={onContinueShopping}
          className="w-full"
        >
          Lanjut Pilih Bunga
        </Button>
      </div>

      <p className="mt-2.5 text-center text-[11px] text-[#5C6458]">
        Foto produk dan ringkasan pesanan disiapkan otomatis. Review lalu tekan Kirim di WhatsApp.
      </p>
    </div>
  );
}
