import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { PitchDrawer } from './components/PitchDrawer';
import { LuxuryFooter } from './components/LuxuryFooter';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const LuxuryToast: React.FC = () => {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          className="fixed top-[calc(env(safe-area-inset-top)+4.5rem)] sm:top-auto sm:bottom-20 left-3.5 right-3.5 sm:left-auto sm:right-5 z-[92] sm:max-w-sm rounded-2xl bg-[#141210]/96 backdrop-blur-xl border border-[#C8A26A]/45 px-4 py-3.5 shadow-[0_14px_50px_rgba(0,0,0,0.85)] flex items-start gap-3 no-print"
        >
          <span className="w-7 h-7 rounded-full bg-[#C8A26A]/18 border border-[#C8A26A]/40 flex items-center justify-center text-[#E6C994] shrink-0 mt-0.5">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#F4EFE6]">{toast.title}</p>
            {toast.subtitle && (
              <p className="text-[11px] text-[#9E9589] mt-0.5 leading-snug">{toast.subtitle}</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-[#0A0908] text-[#F4EFE6] relative selection:bg-[#C8A26A]/35">
          {/* Subtle Obsidian Paper Grain */}
          <div className="film-grain" aria-hidden="true" />

          <Preloader />
          <Navbar />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/produit/:slug" element={<ProductDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>

          <LuxuryFooter />
          <CartDrawer />
          <QuickViewModal />
          <PitchDrawer />
          <LuxuryToast />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
};

export default App;
