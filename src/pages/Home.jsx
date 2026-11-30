import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle, Navigation } from 'lucide-react';
import { FEATURED_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import {
  buildConsultationUrl,
  buildCustomBouquetUrl,
  WHATSAPP_DISPLAY_NUMBER,
} from '../utils/whatsapp';
import { normalizeSectionFromHash } from '../hooks/useActiveSection';
import Container from '../components/shared/Container';
import Button from '../components/shared/Button';
import ProductGrid from '../components/product/ProductGrid';
import EditorialHero from '../components/home/EditorialHero';
import {
  EditorialImageReveal,
  ParallaxLayer,
  Reveal,
} from '../components/shared/MotionPrimitives';

const SERVICE_PILLARS = [
  {
    index: '01',
    title: 'Express 1 Jam Jadi',
    description:
      'Pesanan mendadak dirangkai rapi dan cepat di atelier Cianjur mengikuti konfirmasi antrean admin.',
  },
  {
    index: '02',
    title: 'Gratis Kartu Ucapan',
    description:
      'Setiap bouquet hadir bersama kartu ucapan fisik. Tulis kalimatmu dan lihat pratinjaunya sebelum memesan.',
  },
  {
    index: '03',
    title: 'Custom Wrapping & Budget',
    description:
      'Sesuaikan nuansa kertas wrapping, gaya rangkaian, dan rentang budget agar benar-benar pas untuk penerimanya.',
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Jl.+Siliwangi+No.+45+Sawah+Gede+Cianjur';

function CollectionFigure({ category, aspectClass, archTop = false, indexLabel, className = '' }) {
  return (
    <Link to={`/shop?category=${category.slug}`} className={`group block ${className}`}>
      <EditorialImageReveal className={archTop ? 'rounded-t-full' : ''}>
        <div className={`${aspectClass} w-full overflow-hidden bg-[#E5E9DF]`}>
          <img
            src={category.image}
            alt={`Koleksi bunga ${category.name} Rey Florist`}
            width={640}
            height={800}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </EditorialImageReveal>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#1E241E]/14 pt-3.5">
        <div>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C6458]">
            {indexLabel}
          </span>
          <h3 className="mt-1 font-serif text-[26px] leading-tight font-normal text-[#1E241E] transition-colors group-hover:text-[#3A4D39] sm:text-[30px]">
            {category.name}
          </h3>
          <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-[#5C6458]">
            {category.tagline}
          </p>
        </div>

        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-[#3A4D39] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export default function Home({ onSelectProduct }) {
  const location = useLocation();
  const bestSellers = PRODUCTS.filter((product) => product.isBestSeller).slice(0, 4);

  const birthdayCat = FEATURED_CATEGORIES.find((c) => c.slug === 'birthday');
  const anniversaryCat = FEATURED_CATEGORIES.find((c) => c.slug === 'anniversary');
  const graduationCat = FEATURED_CATEGORIES.find((c) => c.slug === 'graduation');
  const congratsCat = FEATURED_CATEGORIES.find((c) => c.slug === 'congratulations');
  const customCat = FEATURED_CATEGORIES.find((c) => c.slug === 'custom-bouquet');

  useEffect(() => {
    const normalized = normalizeSectionFromHash(location.hash);
    if (!normalized) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      if (normalized === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(normalized);
      if (!el) return;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
      window.scrollTo({ top, behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div>
      {/* SECTION 01: MONUMENTAL GARDENIA x FLOWER EDITORIAL HERO */}
      <EditorialHero />

      {/* SECTION 02: ARCHITECTURAL SERVICE STRIP (Zero icon cards, pure editorial typography) */}
      <section id="tentang" className="scroll-mt-[84px] border-b border-[#E5E6DF] bg-[#FAF8F5]">
        <Container className="py-16 sm:py-24">
          <Reveal className="flex flex-col gap-4 pb-10 sm:pb-14 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[16ch] font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.08] font-normal text-[#1E241E]">
              Lebih dari sekadar <em className="font-normal italic text-[#3A4D39]">rangkaian bunga.</em>
            </h2>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#5C6458]">
              Kami merangkai setiap pesanan secara personal di Cianjur, menjaga kerapian bentuk,
              kesegaran tangkai, dan ketepatan waktu untuk momen pentingmu.
            </p>
          </Reveal>

          <ol className="grid grid-cols-1 divide-y divide-[#E5E6DF] border-t border-[#E5E6DF] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {SERVICE_PILLARS.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.08}
                className="py-8 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:pr-0"
              >
                <li>
                  <span className="font-serif text-sm tracking-[0.12em] text-[#3A4D39]">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-serif text-[25px] leading-snug font-normal text-[#1E241E] sm:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-[15px] leading-[1.7] text-[#5C6458]">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* SECTION 03: FLORAL COLLECTIONS (Asymmetric editorial lookbook spread, unboxed) */}
      <section className="bg-[#FAF8F5] py-20 sm:py-28 lg:py-32">
        <Container>
          <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3A4D39]">
                Koleksi Berdasarkan Momen
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.15rem,4.4vw,3.75rem)] leading-[1.06] font-normal text-[#1E241E]">
                Temukan bunga untuk setiap cerita.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 lg:pb-1">
              <p className="text-[15px] leading-relaxed text-[#5C6458]">
                Pilih momen yang ingin kamu rayakan, lalu atur pilihan warna wrapping serta kalimat
                di kartu ucapan secara langsung.
              </p>
              <Link
                to="/shop"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 border-b border-[#3A4D39] pb-1 text-sm font-semibold text-[#3A4D39] transition-opacity hover:opacity-75"
              >
                <span>Lihat seluruh katalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Editorial Spread Row 1: Monumental Birthday left + staggered Anniversary & Graduation right */}
          <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
            {birthdayCat && (
              <div className="lg:col-span-6">
                <CollectionFigure
                  category={birthdayCat}
                  aspectClass="aspect-[4/5]"
                  indexLabel="Koleksi 01"
                />
              </div>
            )}

            <div className="space-y-12 lg:col-span-5 lg:col-start-8 lg:pt-20 lg:space-y-16">
              {anniversaryCat && (
                <CollectionFigure
                  category={anniversaryCat}
                  aspectClass="aspect-[4/3]"
                  indexLabel="Koleksi 02"
                />
              )}

              {graduationCat && (
                <div className="lg:pl-10">
                  <CollectionFigure
                    category={graduationCat}
                    aspectClass="aspect-[4/5]"
                    indexLabel="Koleksi 03"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Editorial Spread Row 2: Wide Congratulations left + Sculptural Arched Custom Bouquet right */}
          <div className="mt-14 grid grid-cols-1 items-end gap-12 border-t border-[#E5E6DF] pt-14 lg:mt-24 lg:grid-cols-12 lg:gap-10 lg:pt-20">
            {congratsCat && (
              <div className="lg:col-span-7">
                <CollectionFigure
                  category={congratsCat}
                  aspectClass="aspect-[16/10]"
                  indexLabel="Koleksi 04"
                />
              </div>
            )}

            {customCat && (
              <div className="lg:col-span-4 lg:col-start-9">
                <CollectionFigure
                  category={customCat}
                  aspectClass="aspect-[3/4]"
                  archTop
                  indexLabel="Koleksi 05 · Personal"
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* SECTION 04: BEST SELLERS (FLO commercial clarity on Soft Sage) */}
      <section className="bg-[#ECEFE9] py-20 sm:py-28">
        <Container>
          <Reveal className="flex flex-col gap-5 border-b border-[#1E241E]/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3A4D39]">
                Pilihan Unggulan &middot; Data Contoh
              </p>
              <h2 className="mt-2.5 font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.08] font-normal text-[#1E241E]">
                Pilihan yang paling disukai.
              </h2>
            </div>

            <Link
              to="/shop"
              className="inline-flex min-h-[44px] items-center gap-2 self-start border-b border-[#1E241E]/35 pb-1 text-sm font-semibold text-[#1E241E] transition-colors hover:border-[#3A4D39] hover:text-[#3A4D39] sm:self-auto"
            >
              <span>Lihat Semua Koleksi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 sm:mt-12">
            <ProductGrid products={bestSellers} onSelectProduct={onSelectProduct} columns={4} />
          </div>
        </Container>
      </section>

      {/* SECTION 05: CUSTOM BOUQUET VISUAL CAMPAIGN (Deep Sage asymmetric campaign spread) */}
      <section className="bg-[#3A4D39] py-20 text-[#FAF8F5] sm:py-28 lg:py-32">
        <Container>
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DCE3D7]">
              Kampanye Custom Bouquet &middot; Cianjur
            </p>
            <h2 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.35rem,5.4vw,4.75rem)] leading-[1.02] font-normal tracking-[-0.025em] text-[#FAF8F5]">
              Bayangkan. Pilih.{' '}
              <em className="font-normal italic text-[#F4E6DA]">Kami Rangkai.</em>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            {/* Overlapping two-photograph editorial campaign visual */}
            <div className="relative pb-10 lg:col-span-6 lg:pb-12">
              <EditorialImageReveal className="w-[84%] sm:w-[80%]">
                <div className="aspect-[4/5] w-full bg-[#263425]">
                  <img
                    src="/images/products/custom-atelier.jpg"
                    alt="Ilustrasi florist merangkai dan mengikat pita satin pada bouquet custom"
                    width={540}
                    height={675}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </EditorialImageReveal>

              <ParallaxLayer
                offset={26}
                className="absolute right-0 bottom-0 w-[44%] max-w-[240px]"
              >
                <div className="aspect-[3/4] overflow-hidden border-[6px] border-[#3A4D39] bg-[#263425]">
                  <img
                    src="/images/wrapping/wrapping-detail.jpg"
                    alt="Ilustrasi pilihan kertas wrapping matte dalam warna warm cream, sage green, dusty pink, dan kraft"
                    width={240}
                    height={320}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ParallaxLayer>
            </div>

            {/* Open editorial campaign prose & actions */}
            <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
              <p className="text-[16px] leading-[1.75] text-[#E7ECE4] sm:text-[17px]">
                Memiliki bunga impian sendiri? Ceritakan keinginanmu, pilih warna dan gaya yang
                disukai, lalu biarkan kami membantu mewujudkannya.
              </p>

              <dl className="mt-8 divide-y divide-[#FAF8F5]/16 border-t border-b border-[#FAF8F5]/16 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-[#DCE3D7]">Palet Wrapping</dt>
                  <dd className="text-right font-medium text-[#FAF8F5]">
                    Warm Cream, Sage, Dusty Pink, Kraft
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-[#DCE3D7]">Fleksibilitas Budget</dt>
                  <dd className="text-right font-medium text-[#FAF8F5]">
                    Disesuaikan lewat diskusi admin
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-[#DCE3D7]">Kartu Ucapan</dt>
                  <dd className="text-right font-medium text-[#FAF8F5]">
                    Gratis di setiap rangkaian
                  </dd>
                </div>
              </dl>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button
                  to="/shop?category=custom-bouquet"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Buat Bouquet Impianmu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <a
                  href={buildCustomBouquetUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border-b border-[#FAF8F5]/45 pb-1 text-sm font-medium text-[#FAF8F5] transition-colors hover:border-[#D97757] hover:text-[#F4E6DA] sm:justify-start"
                >
                  <span>Diskusi di WhatsApp</span>
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* SECTION 06: BOTANICAL VISUAL GALLERY (Unboxed magazine photo essay) */}
      <section className="bg-[#FAF8F5] py-20 sm:py-28 lg:py-32">
        <Container>
          <Reveal className="max-w-[680px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3A4D39]">
              Jurnal Visual &middot; Ilustrasi Contoh
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08] font-normal text-[#1E241E]">
              Dirangkai dengan perhatian pada setiap detail.
            </h2>
          </Reveal>

          {/* Magazine row 1: wide flatlay + open editorial note */}
          <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:mt-16 lg:grid-cols-12">
            <figure className="lg:col-span-8">
              <EditorialImageReveal>
                <div className="aspect-[16/10] w-full bg-[#ECEFE9]">
                  <img
                    src="/images/gallery/florist-craft.jpg"
                    alt="Ilustrasi meja perangkaian mawar segar, daun eucalyptus, pita linen, dan kartu ucapan"
                    width={840}
                    height={525}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </EditorialImageReveal>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[#5C6458]">
                <span>Fig. 01 &middot; Persiapan bunga segar &amp; kartu ucapan</span>
                <span>Foto ilustrasi</span>
              </figcaption>
            </figure>

            <Reveal delay={0.1} className="lg:col-span-3 lg:col-start-10 lg:pb-7">
              <p className="border-l border-[#3A4D39]/35 pl-4 text-sm leading-[1.75] text-[#5C6458]">
                Dari pemilihan helai kertas wrapping hingga simpul pita akhir, proporsi warna dan
                ruang selalu dijaga tetap seimbang. Foto karya asli toko akan menggantikan
                ilustrasi ini setelah tersedia.
              </p>
            </Reveal>
          </div>

          {/* Magazine row 2: asymmetrical offset diptych */}
          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-20 lg:grid-cols-12">
            <figure className="lg:col-span-4 lg:col-start-2">
              <EditorialImageReveal>
                <div className="aspect-[3/4] w-full bg-[#ECEFE9]">
                  <img
                    src="/images/wrapping/wrapping-detail.jpg"
                    alt="Ilustrasi lapisan kertas wrapping warna warm cream, sage green, dusty pink, dan kraft"
                    width={420}
                    height={560}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </EditorialImageReveal>
              <figcaption className="mt-3 text-xs text-[#5C6458]">
                Fig. 02 &middot; Eksplorasi tekstur kertas wrapping matte
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 lg:col-start-7 lg:mt-20">
              <EditorialImageReveal delay={0.1}>
                <div className="aspect-[4/3] w-full bg-[#ECEFE9]">
                  <img
                    src="/images/hero/botanical-macro.jpg"
                    alt="Ilustrasi detail dedaunan hijau eucalyptus segar dalam cahaya alami"
                    width={540}
                    height={405}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </EditorialImageReveal>
              <figcaption className="mt-3 text-xs text-[#5C6458]">
                Fig. 03 &middot; Dedaunan botanical penyeimbang komposisi warna
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* SECTION 07: RESTRAINED HONEST CUSTOMER STORIES NOTE (No fake testimonial cards) */}
      <section className="border-y border-[#E5E6DF] bg-[#FAF8F5] py-16 sm:py-20">
        <Container>
          <Reveal className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3A4D39]">
                Cerita Pelanggan
              </p>
              <p className="mt-1 text-xs text-[#5C6458]">Menunggu kurasi ulasan asli</p>
            </div>

            <div className="lg:col-span-6">
              <p className="font-serif text-[22px] leading-[1.45] font-normal italic text-[#1E241E] sm:text-[26px]">
                &ldquo;Kami hanya menampilkan cerita asli dari pelanggan Rey Florist Cianjur. Ruang
                ini sedang kami siapkan untuk ulasan terverifikasi tanpa testimoni buatan.&rdquo;
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <a
                href={buildConsultationUrl('berbagi ulasan pengalaman memesan di Rey Florist')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#3A4D39] pb-1 text-sm font-semibold text-[#3A4D39] transition-opacity hover:opacity-75"
              >
                <span>Bagikan pengalamanmu</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* SECTION 08: LOCATION & CONTACT (Architectural spread on Soft Sage) */}
      <section id="lokasi" className="scroll-mt-[84px] bg-[#ECEFE9] py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3A4D39]">
                Kunjungi Toko Kami
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.08] font-normal text-[#1E241E]">
                Temukan kami di Cianjur.
              </h2>

              <p className="mt-6 max-w-[28ch] font-serif text-[24px] leading-snug font-normal text-[#1E241E] sm:text-[30px]">
                Rey Florist &middot; Jl. Siliwangi No. 45, Sawah Gede, Cianjur.
              </p>

              <dl className="mt-8 divide-y divide-[#1E241E]/12 border-t border-b border-[#1E241E]/12 text-sm">
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C6458]">
                    Patokan Lokasi
                  </dt>
                  <dd className="text-[#1E241E] sm:col-span-2">
                    Seberang Sekolah Mardi Yuana / area Joglo, Cianjur.
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C6458]">
                    WhatsApp Admin
                  </dt>
                  <dd className="font-semibold text-[#1E241E] sm:col-span-2">
                    {WHATSAPP_DISPLAY_NUMBER}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C6458]">
                    Jam Buka &amp; Kirim
                  </dt>
                  <dd className="text-[#5C6458] sm:col-span-2">
                    Konfirmasi jam operasional dan area pengantaran langsung ke admin via WhatsApp.
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={MAPS_URL} external variant="sage" size="md" className="w-full sm:w-auto">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Google Maps</span>
                </Button>
                <Button
                  href={buildConsultationUrl('kunjungan ke Rey Florist Jl. Siliwangi No. 45 Cianjur')}
                  external
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hubungi Admin</span>
                </Button>
              </div>
            </Reveal>

            <div className="lg:col-span-4 lg:col-start-9">
              <EditorialImageReveal className="rounded-t-full">
                <div className="aspect-[4/5] w-full bg-[#DCE2D7]">
                  <img
                    src="/images/products/sage-serenade.jpg"
                    alt="Contoh rangkaian mawar putih dan eucalyptus dari Rey Florist Cianjur"
                    width={440}
                    height={550}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </EditorialImageReveal>
              <p className="mt-3 text-center text-xs text-[#5C6458]">
                Pengambilan langsung tersedia di area Sawah Gede, Cianjur
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 09: MONUMENTAL FULL-BLEED FINAL BRAND STATEMENT */}
      <section className="bg-[#3A4D39] py-24 text-[#FAF8F5] sm:py-32">
        <Container className="text-center">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DCE3D7]">
              Rey Florist &middot; Cianjur
            </p>
            <h2 className="mx-auto mt-5 max-w-[16ch] font-serif text-[clamp(2.4rem,6vw,5.25rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[#FAF8F5]">
              Make someone&apos;s day{' '}
              <em className="font-normal italic text-[#F4E6DA]">a little more beautiful.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-[44ch] text-[15px] leading-relaxed text-[#E7ECE4] sm:text-[17px]">
              Temukan rangkaian bunga yang tepat untuk menyampaikan perasaanmu.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Button to="/shop" variant="primary" size="lg" className="w-full sm:w-auto">
                <span>Mulai Pilih Bunga</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={buildConsultationUrl()}
                external
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi Kami</span>
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
