import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FRAGRANCES } from '../data/fragrances';

export const Navbar: React.FC = () => {
  const {
    currency,
    setCurrency,
    formatPrice,
    cartCount,
    openCart,
    wishlist,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.hash]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const searchResults = searchQuery.trim()
    ? FRAGRANCES.filter((f) => {
        const q = searchQuery.toLowerCase();
        return (
          f.name.toLowerCase().includes(q) ||
          f.family.toLowerCase().includes(q) ||
          f.tagline.toLowerCase().includes(q) ||
          f.pyramid.top.some((n) => n.name.toLowerCase().includes(q)) ||
          f.pyramid.heart.some((n) => n.name.toLowerCase().includes(q)) ||
          f.pyramid.base.some((n) => n.name.toLowerCase().includes(q))
        );
      })
    : FRAGRANCES.slice(0, 4);

  return (
    <>
      {/* Top Scroll Progress Gold Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#8E6E40] via-[#E6C994] to-[#C8A26A] origin-left z-[70]"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 safe-top no-print ${
          scrolled
            ? 'bg-[#0A0908]/92 backdrop-blur-xl border-b border-[#C8A26A]/16 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
            : 'bg-gradient-to-b from-[#0A0908]/94 via-[#0A0908]/62 to-transparent'
        }`}
      >
        {/* Top Prestige Announcement Ribbon */}
        <div
          className={`transition-all duration-400 overflow-hidden border-b border-[#C8A26A]/10 bg-[#12100E]/92 ${
            scrolled ? 'max-h-0 opacity-0 border-transparent' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 h-8 sm:h-9 flex items-center justify-between text-[9.5px] sm:text-[10.5px] tracking-[0.1em] sm:tracking-[0.2em] uppercase text-[#C8A26A]/90">
            <span className="hidden md:inline-flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              Gravure dorée sur mesure offerte sur chaque flacon
            </span>
            <span className="mx-auto md:mx-0 text-center text-[#F4EFE6]/88 truncate">
              Livraison 2h Dakar & Abidjan ·{' '}
              <span className="text-[#1DC4FF] font-semibold">Wave</span> &{' '}
              <span className="text-[#FF6600] font-semibold">Orange Money</span>
            </span>
            <span className="hidden lg:inline text-[#9E9589]">
              Code <span className="text-[#E6C994] font-mono-lux">AUREL10</span> (-10%)
            </span>
          </div>
        </div>

        {/* Main Navigation Row (3-col mobile grid prevents any logo/icon overlap down to 320px) */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-15 sm:h-18 grid grid-cols-[1fr_auto_1fr] lg:flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Navigation Links (Desktop) + Hamburger (Mobile) */}
          <div className="flex items-center gap-2 sm:gap-6 lg:flex-1 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Ouvrir le menu"
              className="lg:hidden p-2 -ml-1.5 text-[#F4EFE6] hover:text-[#E6C994] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav className="hidden lg:flex items-center gap-7 text-[11.5px] tracking-[0.2em] uppercase font-medium">
              <Link
                to="/collection"
                className={`transition-colors hover:text-[#E6C994] ${
                  location.pathname === '/collection' ? 'text-[#E6C994]' : 'text-[#F4EFE6]/80'
                }`}
              >
                Collection
              </Link>
              <button
                onClick={() => scrollToSection('diagnostic')}
                className="text-[#F4EFE6]/80 hover:text-[#E6C994] transition-colors cursor-pointer"
              >
                Diagnostic
              </button>
              <button
                onClick={() => scrollToSection('atelier-gravure')}
                className="text-[#F4EFE6]/80 hover:text-[#E6C994] transition-colors cursor-pointer"
              >
                Gravure
              </button>
              <button
                onClick={() => scrollToSection('savoir-faire')}
                className="text-[#F4EFE6]/80 hover:text-[#E6C994] transition-colors cursor-pointer"
              >
                Savoir-Faire
              </button>
            </nav>
          </div>

          {/* Center Brand Monogram */}
          <Link
            to="/"
            className="flex flex-col items-center group shrink-0 justify-self-center"
            aria-label="Maison Aurel Accueil"
          >
            <span className="font-display text-[16px] sm:text-2xl lg:text-[27px] tracking-[0.14em] sm:tracking-[0.28em] font-normal text-[#F4EFE6] group-hover:text-[#E6C994] transition-colors leading-none whitespace-nowrap">
              MAISON AUREL
            </span>
            <span className="text-[7.5px] sm:text-[9px] tracking-[0.26em] sm:tracking-[0.42em] uppercase text-[#C8A26A]/85 mt-0.5 sm:mt-1">
              Haute Parfumerie
            </span>
          </Link>

          {/* Right Utilities */}
          <div className="flex items-center justify-end gap-1 sm:gap-3.5 lg:flex-1 min-w-0">
            {/* Currency Switcher XOF / EUR */}
            <div
              className="hidden sm:flex items-center rounded-full bg-[#161412] border border-[#C8A26A]/22 p-0.5 text-[10.5px] font-mono-lux"
              role="group"
              aria-label="Devise"
            >
              <button
                onClick={() => setCurrency('XOF')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  currency === 'XOF'
                    ? 'bg-[#C8A26A] text-[#0A0908] font-semibold'
                    : 'text-[#9E9589] hover:text-[#F4EFE6]'
                }`}
              >
                FCFA
              </button>
              <button
                onClick={() => setCurrency('EUR')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  currency === 'EUR'
                    ? 'bg-[#C8A26A] text-[#0A0908] font-semibold'
                    : 'text-[#9E9589] hover:text-[#F4EFE6]'
                }`}
              >
                EUR €
              </button>
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Rechercher un parfum"
              className="p-1.5 sm:p-2 text-[#F4EFE6]/80 hover:text-[#E6C994] transition-colors cursor-pointer"
            >
              <Search className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
            </button>

            <Link
              to="/collection?filter=wishlist"
              aria-label="Mes favoris"
              className="hidden sm:inline-flex relative p-2 text-[#F4EFE6]/80 hover:text-[#E6C994] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#C8A26A]" />
              )}
            </Link>

            <button
              onClick={openCart}
              aria-label="Ouvrir votre panier"
              className="relative inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#C8A26A]/32 bg-[#161412]/80 hover:border-[#E6C994] hover:bg-[#1E1A16] px-2.5 sm:px-3.5 py-1.5 transition-all cursor-pointer group"
            >
              <ShoppingBag className="w-4 h-4 text-[#E6C994] group-hover:scale-105 transition-transform" />
              <span className="hidden md:inline text-[11px] tracking-[0.16em] uppercase text-[#F4EFE6]">
                Écrin
              </span>
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8A26A] text-[#0A0908] text-[10px] font-bold flex items-center justify-center font-mono-lux">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#080706]/92 backdrop-blur-xl flex flex-col items-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] tracking-[0.28em] uppercase text-[#C8A26A]">
                  Rechercher une création ou une note olfactive
                </span>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-2 text-[#9E9589] hover:text-[#F4EFE6] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative border-b border-[#C8A26A]/45 pb-3 mb-8">
                <Search className="w-5 h-5 text-[#C8A26A] absolute left-0 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Oud, Rose de Damas, Vanille, Safran, Néroli..."
                  className="w-full bg-transparent pl-9 pr-4 py-2 font-display text-2xl sm:text-3xl text-[#F4EFE6] placeholder:text-[#9E9589]/55 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[55vh] overflow-y-auto pr-1">
                {searchResults.map((item) => (
                  <Link
                    key={item.id}
                    to={`/produit/${item.slug}`}
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-[#141210]/90 border border-[#C8A26A]/14 hover:border-[#C8A26A]/45 transition-all group"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-18 object-cover rounded-lg border border-[#C8A26A]/15"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg text-[#F4EFE6] group-hover:text-[#E6C994] transition-colors truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#9E9589] truncate">{item.family} · {item.concentration}</p>
                      <p className="text-xs font-mono-lux text-[#C8A26A] mt-1">
                        Dès {formatPrice(item.sizes[0].priceXof, item.sizes[0].priceEur)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C8A26A]/60 group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>
                ))}
                {searchResults.length === 0 && (
                  <p className="col-span-2 text-center py-8 text-[#9E9589] font-display text-xl">
                    Aucune création ne correspond à « {searchQuery} ».
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Fullscreen Luxury Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 h-[100dvh] z-[85] bg-[#080706]/97 backdrop-blur-2xl flex flex-col justify-between p-5 safe-top safe-bottom overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#C8A26A]/18 pb-4">
              <div>
                <span className="font-display text-2xl tracking-[0.22em] text-[#F4EFE6]">
                  MAISON AUREL
                </span>
                <p className="text-[9px] tracking-[0.35em] uppercase text-[#C8A26A]">
                  Haute Parfumerie · Paris · Dakar · Abidjan
                </p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fermer le menu"
                className="p-2.5 rounded-full border border-[#C8A26A]/25 text-[#F4EFE6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3.5 my-auto py-6">
              {[
                { label: 'Accueil', action: () => navigate('/') },
                { label: 'La Collection (8 Créations)', action: () => navigate('/collection') },
                { label: 'Diagnostic Olfactif IA', action: () => scrollToSection('diagnostic') },
                { label: 'Atelier Gravure Dorée', action: () => scrollToSection('atelier-gravure') },
                { label: 'Savoir-Faire & Pyramide', action: () => scrollToSection('savoir-faire') },
                { label: 'Mes Favoris', action: () => navigate('/collection?filter=wishlist') },
                { label: 'Paiement Wave & Orange Money', action: () => navigate('/checkout') },
              ].map((link, idx) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    link.action();
                  }}
                  className="text-left font-display text-2xl sm:text-3xl text-[#F4EFE6] hover:text-[#E6C994] transition-colors flex items-center justify-between border-b border-[#C8A26A]/10 pb-3"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#C8A26A]/70 shrink-0" />
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center justify-between pt-4 border-t border-[#C8A26A]/18">
              <span className="text-xs uppercase tracking-[0.2em] text-[#9E9589]">Devise</span>
              <div className="flex items-center rounded-full bg-[#161412] border border-[#C8A26A]/25 p-1 text-xs font-mono-lux">
                <button
                  onClick={() => setCurrency('XOF')}
                  className={`px-3.5 py-1.5 rounded-full ${
                    currency === 'XOF' ? 'bg-[#C8A26A] text-[#0A0908] font-bold' : 'text-[#9E9589]'
                  }`}
                >
                  FCFA
                </button>
                <button
                  onClick={() => setCurrency('EUR')}
                  className={`px-3.5 py-1.5 rounded-full ${
                    currency === 'EUR' ? 'bg-[#C8A26A] text-[#0A0908] font-bold' : 'text-[#9E9589]'
                  }`}
                >
                  EUR €
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
