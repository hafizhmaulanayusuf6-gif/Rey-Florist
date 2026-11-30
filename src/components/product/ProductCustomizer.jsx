import { useEffect, useMemo, useState } from 'react';
import { Check, Loader2, MessageCircle, Minus, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { ADDON_OPTIONS, FLOWER_COLOR_OPTIONS, WRAPPING_OPTIONS } from '../../data/products';
import { calculateUnitPrice, sanitizeQuantity, useCartStore } from '../../store/cartStore';
import { formatRupiah } from '../../utils/currency';
import { triggerProductWhatsAppOrder } from '../../utils/whatsapp';
import Modal from '../ui/Modal';
import Button from '../shared/Button';
import ProductGallery from './ProductGallery';

const MAX_GREETING_CHARS = 180;

const OCCASION_TITLE_MAP = {
  birthday: 'Happy Birthday',
  anniversary: 'Happy Anniversary',
  graduation: 'Happy Graduation',
  congratulations: 'Congratulations',
  'custom-bouquet': 'With Warm Wishes',
};

function resolveCardTitle(message, category) {
  const lower = String(message || '').toLowerCase();
  if (lower.includes('birthday') || lower.includes('ulang tahun')) return 'Happy Birthday';
  if (lower.includes('anniversary')) return 'Happy Anniversary';
  if (lower.includes('graduation') || lower.includes('wisuda') || lower.includes('kelulusan')) {
    return 'Happy Graduation';
  }
  if (lower.includes('congrat') || lower.includes('selamat atas')) return 'Congratulations';
  return OCCASION_TITLE_MAP[category] || 'With Warm Wishes';
}

const GREETING_TEMPLATES = [
  'Happy Birthday. Semoga hari spesialmu dipenuhi kebahagiaan dan hal-hal indah.',
  'Happy Anniversary. Terima kasih telah menjadi bagian paling hangat dalam perjalanan ini.',
  'Selamat atas kelulusannya. Semoga langkah selanjutnya selalu dimudahkan.',
  'Selamat atas pencapaian barunya. Semoga penuh keberkahan dan kesuksesan.',
];

function GreetingCardPreview({ message, occasionTitle }) {
  const trimmed = message.trim();

  return (
    <div
      className="border border-[#DBD4C5] bg-[#FFFFFF] p-4 shadow-[0_10px_28px_rgba(30,36,30,0.06)] sm:p-5"
      aria-live="polite"
    >
      <div className="border border-[#E5E6DF] bg-[#FAF8F5] px-5 py-7 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C6458]">
          Kartu Ucapan &middot; Gratis
        </p>

        <p className="mt-3 font-serif text-2xl font-normal text-[#3A4D39]">
          {occasionTitle || 'With Warm Wishes'}
        </p>

        <div className="mx-auto my-3.5 h-px w-10 bg-[#D97757]/70" aria-hidden="true" />

        {trimmed ? (
          <p className="mx-auto max-w-[34ch] whitespace-pre-wrap break-words font-serif text-[15px] italic leading-[1.7] text-[#1E241E]">
            &ldquo;{trimmed}&rdquo;
          </p>
        ) : (
          <p className="mx-auto max-w-[34ch] font-serif text-sm italic leading-relaxed text-[#5C6458]">
            Tulis pesanmu di atas. Pratinjau kartu ucapan fisik akan tampil langsung di sini.
          </p>
        )}

        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C6458]">
          Rey Florist &middot; Cianjur
        </p>
      </div>
    </div>
  );
}

export default function ProductCustomizer({
  product,
  editingCartItem = null,
  isOpen,
  onClose,
  onCompleted,
}) {
  const addItem = useCartStore((state) => state.addItem);
  const updateCustomization = useCartStore((state) => state.updateCustomization);

  const defaultWrapping = useMemo(() => {
    const targetId =
      editingCartItem?.wrapping?.id || product?.customizationOptions?.defaultWrappingId || 'cream';
    return WRAPPING_OPTIONS.find((w) => w.id === targetId) || WRAPPING_OPTIONS[0];
  }, [product, editingCartItem]);

  const [selectedWrapping, setSelectedWrapping] = useState(defaultWrapping);
  const [selectedFlowerColor, setSelectedFlowerColor] = useState(FLOWER_COLOR_OPTIONS[0]);
  const [greetingCard, setGreetingCard] = useState('');
  const [selectedAddonIds, setSelectedAddonIds] = useState(['greeting-card-print']);
  const [quantity, setQuantity] = useState(1);
  const [isPreparingWhatsApp, setIsPreparingWhatsApp] = useState(false);

  useEffect(() => {
    if (!isOpen || !product) return;

    if (editingCartItem) {
      const matchedWrap =
        WRAPPING_OPTIONS.find((w) => w.id === editingCartItem.wrapping?.id) || defaultWrapping;
      setSelectedWrapping(matchedWrap);
      setSelectedFlowerColor(editingCartItem.flowerColor || FLOWER_COLOR_OPTIONS[0]);
      setGreetingCard(editingCartItem.greetingCard || '');
      setSelectedAddonIds(
        Array.isArray(editingCartItem.addons)
          ? editingCartItem.addons.map((a) => a.id)
          : ['greeting-card-print']
      );
      setQuantity(sanitizeQuantity(editingCartItem.quantity));
    } else {
      setSelectedWrapping(defaultWrapping);
      setSelectedFlowerColor(FLOWER_COLOR_OPTIONS[0]);
      setGreetingCard('');
      setSelectedAddonIds(['greeting-card-print']);
      setQuantity(1);
    }
    setIsPreparingWhatsApp(false);
  }, [isOpen, product, editingCartItem, defaultWrapping]);

  const selectedAddons = useMemo(
    () => ADDON_OPTIONS.filter((addon) => selectedAddonIds.includes(addon.id)),
    [selectedAddonIds]
  );

  if (!product) return null;

  const basePrice = Number(product.price) || 0;
  const wrappingExtra = Number(selectedWrapping?.additionalPrice) || 0;
  const addonsExtra = selectedAddons.reduce((sum, a) => sum + (Number(a.price) || 0), 0);
  const unitPrice = calculateUnitPrice(basePrice, selectedWrapping, selectedAddons);
  const totalPrice = unitPrice * quantity;
  const resolvedCardTitle = resolveCardTitle(greetingCard, product.category);

  const toggleAddon = (addonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrement = () => setQuantity((q) => Math.min(99, q + 1));

  const handleSubmit = (event) => {
    event.preventDefault();
    const safeQty = sanitizeQuantity(quantity);

    if (editingCartItem) {
      updateCustomization(editingCartItem.cartItemId, {
        wrapping: selectedWrapping,
        flowerColor: selectedFlowerColor,
        greetingCard,
        addons: selectedAddons,
        quantity: safeQty,
      });
      toast.success(`Kustomisasi ${product.name} diperbarui.`);
    } else {
      addItem({
        productId: product.id,
        name: product.name,
        image: product.image,
        basePrice,
        wrapping: selectedWrapping,
        flowerColor: selectedFlowerColor,
        greetingCard,
        addons: selectedAddons,
        quantity: safeQty,
      });
      toast.success(`${product.name} ditambahkan ke keranjang.`);
    }

    onClose();
    if (typeof onCompleted === 'function') {
      onCompleted();
    }
  };

  const handleDirectWhatsApp = async () => {
    if (isPreparingWhatsApp) return;
    setIsPreparingWhatsApp(true);
    try {
      const safeQty = sanitizeQuantity(quantity);
      const result = await triggerProductWhatsAppOrder({
        product,
        wrappingName: selectedWrapping.name,
        flowerColor: selectedFlowerColor,
        greetingCard,
        addons: selectedAddons,
        quantity: safeQty,
        unitPrice,
        totalPrice: unitPrice * safeQty,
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
      setIsPreparingWhatsApp(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={`Kustomisasi bouquet ${product.name}`}
      maxWidthClass="max-w-[1020px]"
    >
      <div className="flex items-center justify-between border-b border-[#E5E6DF] bg-[#FAF8F5] px-5 py-4 sm:px-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3A4D39]">
            {editingCartItem ? 'Ubah Pesanan' : 'Kustomisasi Bouquet'}
          </p>
          <h2 className="font-serif text-2xl font-normal text-[#1E241E] sm:text-[28px]">
            {product.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela kustomisasi"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#1E241E] transition-opacity hover:opacity-65"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <div className="botanical-scroll grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-y-auto px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: unboxed gallery & concise product prose */}
          <div className="lg:col-span-5">
            <ProductGallery
              images={product.gallery || [product.image]}
              productName={product.name}
            />

            <div className="mt-5 border-t border-[#E5E6DF] pt-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C6458]">
                  Harga Dasar Contoh
                </span>
                <span className="text-lg font-semibold text-[#1E241E] tabular-nums">
                  {formatRupiah(basePrice)}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C6458]">{product.description}</p>
              <p className="mt-2.5 text-xs text-[#5C6458]">
                Status: <span className="font-medium text-[#3A4D39]">{product.availability}</span>
              </p>
            </div>
          </div>

          {/* Right column: hairline-separated customization sections */}
          <div className="divide-y divide-[#E5E6DF] lg:col-span-7">
            {/* 01. Wrapping Selector */}
            <fieldset className="pb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <legend className="text-sm font-semibold text-[#1E241E]">
                  01 &middot; Pilih Warna Wrapping
                </legend>
                <span className="text-xs text-[#5C6458]">
                  Dipilih: <strong className="text-[#1E241E]">{selectedWrapping.name}</strong>
                </span>
              </div>
              <p className="mt-1 text-xs text-[#5C6458]">
                Opsi contoh warna kertas. Ketersediaan warna akan dikonfirmasi admin.
              </p>

              <div
                role="radiogroup"
                aria-label="Pilihan warna wrapping"
                className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
              >
                {WRAPPING_OPTIONS.map((option) => {
                  const isSelected = selectedWrapping.id === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedWrapping(option)}
                      className={`flex min-h-[50px] items-center gap-2.5 rounded-[6px] border px-3 py-2 text-left transition-colors ${
                        isSelected
                          ? 'border-[#3A4D39] bg-[#ECEFE9] text-[#1E241E]'
                          : 'border-[#E5E6DF] bg-[#FFFFFF] text-[#1E241E] hover:border-[#3A4D39]/45'
                      }`}
                    >
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                        style={{
                          backgroundColor: option.swatch,
                          borderColor: option.borderColor,
                        }}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3 w-3 text-[#1E241E]" />}
                      </span>
                      <span className="text-xs font-semibold leading-tight">{option.name}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 02. Flower Color Preference */}
            <fieldset className="py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <legend className="text-sm font-semibold text-[#1E241E]">
                  02 &middot; Nuansa Warna Bunga
                </legend>
                <span className="text-xs text-[#5C6458]">
                  Dipilih: <strong className="text-[#1E241E]">{selectedFlowerColor}</strong>
                </span>
              </div>
              <p className="mt-1 text-xs text-[#5C6458]">
                Menyesuaikan ketersediaan bunga segar harian bersama admin.
              </p>

              <div
                role="radiogroup"
                aria-label="Pilihan nuansa warna bunga"
                className="mt-3 flex flex-wrap gap-2"
              >
                {FLOWER_COLOR_OPTIONS.map((colorLabel) => {
                  const isSelected = selectedFlowerColor === colorLabel;
                  return (
                    <button
                      key={colorLabel}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedFlowerColor(colorLabel)}
                      className={`min-h-[40px] rounded-[6px] border px-3.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#3A4D39] bg-[#3A4D39] text-[#FAF8F5]'
                          : 'border-[#E5E6DF] bg-[#FFFFFF] text-[#1E241E] hover:border-[#3A4D39]/45'
                      }`}
                    >
                      {colorLabel}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 03. Greeting Card + Live Preview */}
            <div className="py-6">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="greeting-card-input" className="text-sm font-semibold text-[#1E241E]">
                  03 &middot; Pesan Kartu Ucapan (Gratis)
                </label>
                <span className="text-xs text-[#5C6458] tabular-nums">
                  {greetingCard.length} / {MAX_GREETING_CHARS}
                </span>
              </div>

              <textarea
                id="greeting-card-input"
                rows={3}
                maxLength={MAX_GREETING_CHARS}
                value={greetingCard}
                onChange={(e) => setGreetingCard(e.target.value.slice(0, MAX_GREETING_CHARS))}
                placeholder="Contoh: Happy Birthday! Semoga hari spesialmu dipenuhi kebahagiaan..."
                aria-describedby="greeting-card-hint"
                className="mt-2.5 w-full rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#1E241E] placeholder:text-[#777D73] focus:border-[#3A4D39] focus:outline-none"
              />

              <p id="greeting-card-hint" className="mt-1.5 text-xs text-[#5C6458]">
                Boleh dikosongkan untuk kartu polos, atau pilih contoh kalimat cepat:
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {GREETING_TEMPLATES.map((template, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setGreetingCard(template)}
                    className="rounded-[4px] border border-[#E5E6DF] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-medium text-[#3A4D39] transition-colors hover:border-[#3A4D39] hover:bg-[#ECEFE9]"
                  >
                    Contoh {idx + 1}
                  </button>
                ))}
                {greetingCard.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => setGreetingCard('')}
                    className="px-2.5 py-1.5 text-xs font-medium text-[#5C6458] underline underline-offset-2 hover:text-[#1E241E]"
                  >
                    Kosongkan
                  </button>
                )}
              </div>

              <div className="mt-4">
                <GreetingCardPreview
                  message={greetingCard}
                  occasionTitle={resolvedCardTitle}
                />
              </div>
            </div>

            {/* 04. Add-ons */}
            <fieldset className="py-6">
              <legend className="text-sm font-semibold text-[#1E241E]">
                04 &middot; Tambahan Gift Opsional
              </legend>
              <p className="mt-1 text-xs text-[#5C6458]">
                Kartu ucapan sudah gratis. Gift tambahan mengikuti estimasi contoh dan stok toko.
              </p>

              <div className="mt-3 divide-y divide-[#E5E6DF] border-t border-b border-[#E5E6DF]">
                {ADDON_OPTIONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className="flex min-h-[54px] items-start justify-between gap-3 py-3 transition-colors hover:bg-[#ECEFE9]/45"
                    >
                      <span className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="mt-0.5 h-4 w-4 accent-[#3A4D39]"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-[#1E241E]">
                            {addon.name}
                          </span>
                          <span className="block text-xs text-[#5C6458]">{addon.description}</span>
                        </span>
                      </span>

                      <span className="shrink-0 text-right">
                        <span className="block text-sm font-semibold text-[#1E241E] tabular-nums">
                          {addon.price > 0 ? `+ ${formatRupiah(addon.price)}` : addon.priceNote}
                        </span>
                        {addon.price > 0 && (
                          <span className="block text-[11px] text-[#5C6458]">Estimasi</span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* 05. Quantity & Calculation */}
            <div className="pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-semibold text-[#1E241E]">
                    05 &middot; Jumlah
                  </span>
                  <span className="text-xs text-[#5C6458]">Minimal 1 bouquet</span>
                </div>

                <div className="inline-flex items-center rounded-[6px] border border-[#E5E6DF] bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    aria-label="Kurangi jumlah bouquet"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#1E241E] transition-colors hover:bg-[#ECEFE9] disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    className="min-w-[42px] text-center text-sm font-semibold text-[#1E241E] tabular-nums"
                    aria-live="polite"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={handleIncrement}
                    disabled={quantity >= 99}
                    aria-label="Tambah jumlah bouquet"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#1E241E] transition-colors hover:bg-[#ECEFE9] disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <dl className="mt-4 space-y-1.5 border-t border-[#E5E6DF] pt-3.5 text-xs text-[#5C6458]">
                <div className="flex justify-between">
                  <dt>Harga dasar contoh</dt>
                  <dd className="font-medium text-[#1E241E] tabular-nums">
                    {formatRupiah(basePrice)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Wrapping ({selectedWrapping.name})</dt>
                  <dd className="font-medium text-[#1E241E] tabular-nums">
                    {wrappingExtra > 0 ? `+ ${formatRupiah(wrappingExtra)}` : 'Termasuk'}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Tambahan gift ({selectedAddons.length} dipilih)</dt>
                  <dd className="font-medium text-[#1E241E] tabular-nums">
                    {addonsExtra > 0 ? `+ ${formatRupiah(addonsExtra)}` : 'Gratis / Konfirmasi'}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E5E6DF] pt-2 text-sm font-semibold text-[#1E241E]">
                  <dt>
                    Total ({quantity} &times; {formatRupiah(unitPrice)})
                  </dt>
                  <dd className="tabular-nums">{formatRupiah(totalPrice)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Sticky bottom summary bar */}
        <div className="border-t border-[#E5E6DF] bg-[#FFFFFF] px-5 py-4 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-[#5C6458]">
                Estimasi total &middot; konfirmasi akhir via WhatsApp admin
              </p>
              <p className="text-xl font-bold text-[#1E241E] tabular-nums">
                {formatRupiah(totalPrice)}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <Button
                type="submit"
                variant="sage"
                size="md"
                className="w-full sm:w-auto"
              >
                {editingCartItem ? 'Simpan Perubahan' : 'Tambah ke Keranjang'}
              </Button>

              <Button
                type="button"
                variant="primary"
                size="md"
                disabled={isPreparingWhatsApp}
                onClick={handleDirectWhatsApp}
                className="w-full sm:w-auto"
              >
                {isPreparingWhatsApp ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Menyiapkan Pesanan...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Pesan via WhatsApp</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </Modal>
  );
}
