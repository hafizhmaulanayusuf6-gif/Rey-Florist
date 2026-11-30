import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useCartStore, getCartDerived } from '../../store/cartStore';
import { buildConsultationUrl } from '../../utils/whatsapp';
import { useOverlayControls } from '../../hooks/useOverlayControls';
import { BOTANICAL_EASE } from '../shared/MotionPrimitives';
import Container from '../shared/Container';

export default function Navbar({ onOpenCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobilePanelRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const items = useCartStore((state) => state.items);
  const { totalQuantity } = getCartDerived(items);

  useOverlayControls(mobileMenuOpen, () => setMobileMenuOpen(false), mobilePanelRef);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [location.pathname]);

  const isDarkSurface = isHome && !isScrolled && !mobileMenuOpen;

  const handleAnchorClick = (event, sectionId) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  const navItems = [
    { label: 'Home', to: '/', isActive: location.pathname === '/' },
    { label: 'Shop', to: '/shop', isActive: location.pathname.startsWith('/shop') },
    { label: 'Tentang', href: '/#tentang-kami', sectionId: 'tentang-kami', isActive: false },
    { label: 'Lokasi', href: '/#lokasi', sectionId: 'lokasi', isActive: false },
  ];

  const whatsappUrl = buildConsultationUrl();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isDarkSurface
          ? 'border-b border-[#FAF8F5]/14 bg-[#3A4D39] text-[#FAF8F5]'
          : 'border-b border-[#E5E6DF] bg-[#FAF8F5] text-[#1E241E]'
      }`}
    >
      <Container>
        <div className="flex h-[68px] items-center justify-between sm:h-[76px]">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-baseline gap-2.5 py-1 transition-opacity hover:opacity-75"
          >
            <span className="font-serif text-[22px] font-medium tracking-[-0.025em] sm:text-[25px]">
              Rey Florist
            </span>
            <span
              className={`hidden text-[10px] font-semibold uppercase tracking-[0.2em] sm:inline ${
                isDarkSurface ? 'text-[#DCE3D7]' : 'text-[#5C6458]'
              }`}
            >
              Cianjur
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={item.isActive ? 'page' : undefined}
                  className={`relative py-2 text-[13px] font-medium tracking-[0.04em] transition-opacity hover:opacity-75 ${
                    isDarkSurface ? 'text-[#FAF8F5]' : 'text-[#1E241E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ duration: 0.3, ease: BOTANICAL_EASE }}
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] ${
                        isDarkSurface ? 'bg-[#D97757]' : 'bg-[#3A4D39]'
                      }`}
                    />
                  )}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.sectionId)}
                  className={`py-2 text-[13px] font-medium tracking-[0.04em] transition-opacity hover:opacity-75 ${
                    isDarkSurface ? 'text-[#DCE3D7] hover:text-[#FAF8F5]' : 'text-[#5C6458] hover:text-[#1E241E]'
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              aria-label={`Buka keranjang belanja, ${totalQuantity} item`}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-2 text-[13px] font-medium transition-opacity hover:opacity-75 ${
                isDarkSurface ? 'text-[#FAF8F5]' : 'text-[#1E241E]'
              }`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
              <span className="hidden sm:inline">Keranjang</span>
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${
                  totalQuantity > 0
                    ? 'bg-[#D97757] text-[#1E241E]'
                    : isDarkSurface
                      ? 'bg-[#FAF8F5]/14 text-[#FAF8F5]'
                      : 'bg-[#ECEFE9] text-[#5C6458]'
                }`}
              >
                {totalQuantity}
              </span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden min-h-[42px] items-center gap-2 rounded-[6px] border px-4 text-[13px] font-semibold transition-colors md:inline-flex ${
                isDarkSurface
                  ? 'border-[#FAF8F5]/35 text-[#FAF8F5] hover:border-[#FAF8F5] hover:bg-[#FAF8F5]/10'
                  : 'border-[#3A4D39] bg-[#3A4D39] text-[#FAF8F5] hover:bg-[#263425]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border transition-colors md:hidden ${
                isDarkSurface
                  ? 'border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#FAF8F5]/10'
                  : 'border-[#E5E6DF] bg-[#FFFFFF] text-[#1E241E] hover:bg-[#ECEFE9]'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            ref={mobilePanelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: BOTANICAL_EASE }}
            className="border-t border-[#E5E6DF] bg-[#FAF8F5] text-[#1E241E] shadow-[0_20px_44px_rgba(30,36,30,0.14)] focus:outline-none md:hidden"
          >
            <Container className="py-5">
              <nav aria-label="Navigasi seluler" className="divide-y divide-[#E5E6DF]">
                {navItems.map((item) =>
                  item.to ? (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={item.isActive ? 'page' : undefined}
                      className={`flex min-h-[52px] items-center justify-between font-serif text-2xl transition-colors ${
                        item.isActive ? 'text-[#3A4D39] italic' : 'text-[#1E241E]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.isActive && (
                        <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#5C6458] not-italic">
                          Aktif
                        </span>
                      )}
                    </Link>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.sectionId)}
                      className="flex min-h-[52px] items-center font-serif text-2xl text-[#1E241E]"
                    >
                      {item.label}
                    </a>
                  )
                )}
              </nav>

              <div className="mt-5 flex flex-col gap-3 border-t border-[#E5E6DF] pt-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#3A4D39] px-4 text-sm font-semibold text-[#FAF8F5]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
                <p className="text-center text-xs text-[#5C6458]">
                  Jl. Siliwangi No. 45, Sawah Gede, Cianjur
                </p>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
