import { Link, useLocation, useNavigate } from 'react-router-dom';
import Container from '../shared/Container';
import { buildConsultationUrl, WHATSAPP_DISPLAY_NUMBER } from '../../utils/whatsapp';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (event, sectionId) => {
    event.preventDefault();
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <footer className="border-t border-[#FAF8F5]/14 bg-[#263425] text-[#FAF8F5]">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-block font-serif text-[32px] leading-none font-normal tracking-[-0.025em] text-[#FAF8F5]"
            >
              Rey Florist
            </Link>
            <p className="mt-4 max-w-[40ch] text-sm leading-[1.75] text-[#DCE3D7]">
              Toko bunga lokal di Cianjur untuk rangkaian ulang tahun, anniversary, wisuda, ucapan
              selamat, hingga custom bouquet sesuai warna dan budget pilihanmu.
            </p>
            <p className="mt-5 max-w-[44ch] border-l border-[#D97757] pl-3.5 text-xs leading-relaxed text-[#DCE3D7]">
              Foto dan harga katalog pada halaman ini adalah data contoh estimasi. Stok bunga segar
              serta total akhir selalu dikonfirmasi oleh admin melalui WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DCE3D7]">
              Navigasi
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="inline-flex py-1 text-[#FAF8F5] transition-opacity hover:opacity-70">
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="inline-flex py-1 text-[#FAF8F5] transition-opacity hover:opacity-70"
                >
                  Katalog Bunga
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=custom-bouquet"
                  className="inline-flex py-1 text-[#FAF8F5] transition-opacity hover:opacity-70"
                >
                  Custom Bouquet
                </Link>
              </li>
              <li>
                <a
                  href="/#tentang-kami"
                  onClick={(e) => handleSectionLink(e, 'tentang-kami')}
                  className="inline-flex py-1 text-[#FAF8F5] transition-opacity hover:opacity-70"
                >
                  Layanan Atelier
                </a>
              </li>
              <li>
                <a
                  href="/#lokasi"
                  onClick={(e) => handleSectionLink(e, 'lokasi')}
                  className="inline-flex py-1 text-[#FAF8F5] transition-opacity hover:opacity-70"
                >
                  Lokasi Cianjur
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DCE3D7]">
              Toko &amp; Kontak
            </h2>
            <dl className="mt-5 space-y-4 text-sm text-[#DCE3D7]">
              <div>
                <dt className="sr-only">Alamat</dt>
                <dd className="font-medium text-[#FAF8F5]">
                  Jl. Siliwangi No. 45, Sawah Gede, Cianjur
                </dd>
                <dd className="mt-0.5 text-xs text-[#DCE3D7]">
                  Seberang Sekolah Mardi Yuana / area Joglo
                </dd>
              </div>

              <div>
                <dt className="sr-only">WhatsApp Admin</dt>
                <dd>
                  <a
                    href={buildConsultationUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex border-b border-[#FAF8F5]/35 pb-0.5 font-medium text-[#FAF8F5] transition-colors hover:border-[#D97757]"
                  >
                    WhatsApp Admin ({WHATSAPP_DISPLAY_NUMBER})
                  </a>
                </dd>
                <dd className="mt-1 text-xs text-[#DCE3D7]">
                  Jam operasional &amp; pengantaran dikonfirmasi langsung oleh admin
                </dd>
              </div>

              <div>
                <dt className="sr-only">Instagram</dt>
                <dd className="text-xs text-[#DCE3D7]">
                  Instagram resmi: belum ditautkan (menunggu konfirmasi pemilik)
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[#FAF8F5]/14 pt-6 text-xs text-[#DCE3D7] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Rey Florist Cianjur.</p>
          <p>Jl. Siliwangi No. 45 &middot; Sawah Gede, Cianjur</p>
        </div>
      </Container>
    </footer>
  );
}
