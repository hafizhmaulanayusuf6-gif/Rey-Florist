import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildConsultationUrl } from '../../utils/whatsapp';
import Container from '../shared/Container';
import Button from '../shared/Button';
import { BOTANICAL_EASE, ParallaxLayer } from '../shared/MotionPrimitives';

export default function EditorialHero() {
  const whatsappUrl = buildConsultationUrl();

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[#3A4D39] pt-[82px] pb-16 text-[#FAF8F5] sm:pt-[96px] sm:pb-24 lg:pt-[96px] lg:pb-24"
    >
      <Container>
        {/* Editorial folio bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: BOTANICAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF8F5]/16 pb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#DCE3D7] sm:text-[11px]"
        >
          <span>Rey Florist &middot; Cianjur</span>
          <span className="hidden md:inline">Botanical Atelier &amp; Custom Bouquet</span>
          <span>Jl. Siliwangi No. 45</span>
        </motion.div>

        {/* Monumental 2-line sweeping Playfair Display headline (Gardenia x FLOWER influence) */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: BOTANICAL_EASE }}
          className="mt-5 font-serif text-[clamp(2.15rem,4.95vw,4.65rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[#FAF8F5] sm:mt-7"
        >
          <span className="block">Setiap momen indah,</span>
          <span className="mt-0.5 block lg:pl-[5%]">
            layak ditemani{' '}
            <em className="font-normal italic text-[#F4E6DA]">bunga yang istimewa.</em>
          </span>
        </motion.h1>

        {/* DESKTOP ART-DIRECTED 3-ZONE BOTANICAL COLLAGE */}
        <div className="mt-9 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left anchor: macro foliage study + quiet service whisper */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08, ease: BOTANICAL_EASE }}
            className="lg:col-span-3 lg:pt-12"
          >
            <div className="aspect-square w-full max-w-[230px] overflow-hidden bg-[#263425]">
              <img
                src="/images/hero/botanical-macro.jpg"
                alt="Detail daun eucalyptus dan dedaunan segar bernuansa sage gelap"
                width={320}
                height={320}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 max-w-[230px] border-t border-[#FAF8F5]/20 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DCE3D7]">
                Keunggulan Atelier
              </p>
              <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-[#E7ECE4]">
                <li>Express 1 Jam Jadi</li>
                <li>Gratis Kartu Ucapan</li>
                <li>Custom Wrapping &amp; Budget</li>
              </ul>
            </div>
          </motion.div>

          {/* Center sculptural centerpiece: unboxed portrait + layered organic arch inset */}
          <motion.div
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.05, ease: BOTANICAL_EASE }}
            className="relative lg:col-span-5"
          >
            <ParallaxLayer offset={16}>
              <div className="aspect-[4/5] max-h-[590px] w-full overflow-hidden bg-[#263425]">
                <img
                  src="/images/hero/hero-bouquet.jpg"
                  alt="Contoh rangkaian bunga mawar peach, ranunculus gading, dan daun eucalyptus dari Rey Florist Cianjur"
                  width={580}
                  height={725}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </ParallaxLayer>

            {/* Non-text overlapping botanical arch detail inspired by Gardenia */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: BOTANICAL_EASE }}
              className="pointer-events-none absolute bottom-8 -left-9 z-10 w-[128px]"
              aria-hidden="true"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-t-full border-[5px] border-[#3A4D39] bg-[#263425]">
                <img
                  src="/images/products/terracotta-bloom.jpg"
                  alt=""
                  width={128}
                  height={170}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            <p className="mt-2.5 text-right text-[11px] tracking-[0.08em] text-[#DCE3D7]">
              Ilustrasi rangkaian &middot; Sawah Gede, Cianjur
            </p>
          </motion.div>

          {/* Right editorial column: circular study + supporting copy + decisive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.1, ease: BOTANICAL_EASE }}
            className="flex flex-col justify-between lg:col-span-4 lg:pt-4 lg:pl-4"
          >
            <div className="flex items-center gap-4 border-b border-[#FAF8F5]/16 pb-5">
              <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full border border-[#FAF8F5]/20 bg-[#263425]">
                <img
                  src="/images/gallery/florist-craft.jpg"
                  alt="Ilustrasi meja perangkaian bunga segar dan pita linen"
                  width={72}
                  height={72}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-xs leading-relaxed text-[#DCE3D7]">
                Dirangkai langsung di Cianjur, tepat di seberang Sekolah Mardi Yuana / area Joglo.
              </p>
            </div>

            <p className="mt-7 max-w-[36ch] text-[15px] leading-[1.72] text-[#E7ECE4] xl:text-[16px]">
              Temukan rangkaian bunga pilihan untuk menyampaikan perasaan, merayakan momen, dan
              menciptakan kenangan yang tak terlupakan.
            </p>

            <div className="mt-8 flex flex-col items-start gap-4">
              <Button to="/shop" variant="primary" size="lg" className="min-w-[230px]">
                <span>Jelajahi Koleksi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#FAF8F5]/45 pb-1 text-sm font-medium text-[#FAF8F5] transition-colors hover:border-[#D97757] hover:text-[#F4E6DA]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Konsultasi WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* MOBILE DEDICATED EDITORIAL COMPOSITION (< lg) */}
        <div className="mt-6 lg:hidden">
          <div className="relative pb-6">
            <div className="aspect-[4/5] w-[84%] overflow-hidden bg-[#263425]">
              <img
                src="/images/hero/hero-bouquet.jpg"
                alt="Contoh rangkaian bunga mawar peach, ranunculus gading, dan daun eucalyptus dari Rey Florist Cianjur"
                width={460}
                height={575}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              className="absolute right-0 bottom-0 w-[36%] max-w-[155px] overflow-hidden border-[4px] border-[#3A4D39] bg-[#263425]"
              aria-hidden="true"
            >
              <div className="aspect-square">
                <img
                  src="/images/hero/botanical-macro.jpg"
                  alt=""
                  width={155}
                  height={155}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-5">
            <p className="max-w-[44ch] text-[15px] leading-[1.68] text-[#E7ECE4]">
              Temukan rangkaian bunga pilihan untuk menyampaikan perasaan, merayakan momen, dan
              menciptakan kenangan yang tak terlupakan.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button to="/shop" variant="primary" size="lg" className="w-full sm:w-auto">
                <span>Jelajahi Koleksi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={whatsappUrl}
                external
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Konsultasi WhatsApp</span>
              </Button>
            </div>

            <p className="mt-6 border-t border-[#FAF8F5]/16 pt-4 text-xs leading-relaxed text-[#DCE3D7]">
              Express 1 Jam Jadi &middot; Gratis Kartu Ucapan &middot; Custom Wrapping &amp; Budget
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
