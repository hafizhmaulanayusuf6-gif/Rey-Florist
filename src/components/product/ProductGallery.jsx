import { useEffect, useState } from 'react';

const FALLBACK_IMAGE = '/images/hero/hero-bouquet.jpg';

export default function ProductGallery({ images = [], productName }) {
  const validImages = images.length > 0 ? images : [FALLBACK_IMAGE];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [productName]);

  const currentSrc = validImages[activeIndex] || validImages[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECEFE9]">
        <img
          src={currentSrc}
          alt={`Foto contoh ${productName} tampilan ${activeIndex + 1}`}
          width={560}
          height={700}
          onError={(e) => {
            if (e.currentTarget.dataset.fallbackApplied) return;
            e.currentTarget.dataset.fallbackApplied = 'true';
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover"
        />
        <span className="absolute right-3 bottom-3 bg-[#1E241E]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FAF8F5]">
          Foto ilustrasi contoh
        </span>
      </div>

      {validImages.length > 1 && (
        <div className="flex items-center gap-2.5" role="list" aria-label="Pilihan tampilan foto">
          {validImages.map((src, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Tampilkan foto ${idx + 1} dari ${productName}`}
                aria-pressed={isSelected}
                className={`relative h-16 w-14 overflow-hidden border transition-opacity ${
                  isSelected
                    ? 'border-[#3A4D39] opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" width={56} height={64} className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
