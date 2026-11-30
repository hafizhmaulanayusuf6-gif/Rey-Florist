import Container from '../components/shared/Container';
import Button from '../components/shared/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[75dvh] items-center bg-[#FAF8F5] pt-28 pb-20">
      <Container className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3A4D39]">404</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#1E241E] sm:text-5xl">
          Halaman tidak ditemukan.
        </h1>
        <p className="mx-auto mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[#5C6458]">
          Tautan yang kamu tuju mungkin telah berpindah. Silakan kembali ke beranda atau lihat
          koleksi bunga Rey Florist Cianjur.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" variant="sage" size="md">
            Kembali ke Beranda
          </Button>
          <Button to="/shop" variant="outline" size="md">
            Lihat Katalog Bunga
          </Button>
        </div>
      </Container>
    </section>
  );
}
