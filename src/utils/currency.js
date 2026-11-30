const idrFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

/**
 * Format numeric Rupiah amount cleanly (e.g. Rp 185.000).
 * Falls back to Rp 0 when input is not a valid finite number.
 */
export function formatRupiah(amount) {
  const safeValue = Number(amount);
  if (!Number.isFinite(safeValue) || safeValue < 0) {
    return idrFormatter.format(0);
  }
  return idrFormatter.format(Math.round(safeValue));
}
