import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { getProductById } from './data/products';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import ProductCustomizer from './components/product/ProductCustomizer';
import ToastProvider from './components/ui/Toast';
import Home from './pages/Home';
import Shop from './pages/Shop';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [cartOpen, setCartOpen] = useState(false);
  const [customizerState, setCustomizerState] = useState({
    isOpen: false,
    product: null,
    editingCartItem: null,
  });

  const handleSelectProduct = (product) => {
    setCustomizerState({
      isOpen: true,
      product,
      editingCartItem: null,
    });
  };

  const handleEditCartItem = (cartItem) => {
    const matchedProduct = getProductById(cartItem.productId) || {
      id: cartItem.productId,
      name: cartItem.name,
      category: 'custom-bouquet',
      categoryLabel: 'Custom Bouquet',
      price: cartItem.basePrice,
      image: cartItem.image,
      gallery: [cartItem.image],
      description: 'Rangkaian pilihan dari keranjang belanja Anda.',
      availability: 'Konfirmasi ketersediaan ke admin',
    };

    setCustomizerState({
      isOpen: true,
      product: matchedProduct,
      editingCartItem: cartItem,
    });
  };

  const handleCloseCustomizer = () => {
    setCustomizerState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#FAF8F5] text-[#1E241E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[10px] focus:bg-[#3A4D39] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF8F5]"
      >
        Lompat ke konten utama
      </a>

      <ScrollToTop />
      <Navbar onOpenCart={() => setCartOpen(true)} />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<Home onSelectProduct={handleSelectProduct} />} />
          <Route path="/shop" element={<Shop onSelectProduct={handleSelectProduct} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <ProductCustomizer
        product={customizerState.product}
        editingCartItem={customizerState.editingCartItem}
        isOpen={customizerState.isOpen}
        onClose={handleCloseCustomizer}
        onCompleted={() => setCartOpen(true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onEditItem={handleEditCartItem}
      />

      <ToastProvider />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
