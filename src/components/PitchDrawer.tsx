import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  TrendingUp,
  Smartphone,
  Wand2,
  Award,
  CheckCircle2,
  EyeOff,
  ShoppingBag,
  ArrowUpRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const PitchDrawer: React.FC = () => {
  const {
    isPitchDrawerOpen,
    setPitchDrawerOpen,
    hidePitchBadge,
    setHidePitchBadge,
    seedDemoCart,
  } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hideOnMobileFocusedRoute =
    location.pathname.startsWith('/checkout') ||
    location.pathname.startsWith('/produit/') ||
    (location.pathname === '/' && !scrolledPastHero);

  const jumpTo = (path: string, hash?: string) => {
    setPitchDrawerOpen(false);
    navigate(path);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  const handleDemoCheckout = () => {
    seedDemoCart();
    setPitchDrawerOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      {/* Discreet Floating Pitch Pill for Merchant Demos (hidden on mobile checkout/product to prevent button collisions) */}
      {!hidePitchBadge && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          onClick={() => setPitchDrawerOpen(true)}
          className={`${
            hideOnMobileFocusedRoute ? 'hidden lg:flex' : 'flex'
          } fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-3.5 sm:left-5 z-30 no-print group items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#141210]/92 backdrop-blur-xl border border-[#C8A26A]/45 shadow-[0_8px_32px_rgba(0,0,0,0.65)] hover:border-[#E6C994] transition-all cursor-pointer`}
        >
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E6C994] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#C8A26A]" />
          </span>
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#F4EFE6] group-hover:text-[#E6C994] transition-colors">
            <span className="sm:hidden">Démo 10k$</span>
            <span className="hidden sm:inline">Dossier Démo · Site 10 000$</span>
          </span>
        </motion.button>
      )}

      {/* Executive Merchant Pitch Drawer */}
      <AnimatePresence>
        {isPitchDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPitchDrawerOpen(false)}
              className="fixed inset-0 z-[88] bg-black/75 backdrop-blur-sm no-print"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 300 }}
              className="fixed top-0 left-0 h-[100dvh] z-[89] w-full max-w-[460px] bg-[#0D0B0A] border-r border-[#C8A26A]/28 flex flex-col shadow-[0_0_90px_rgba(0,0,0,0.92)] safe-top no-print"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#C8A26A]/18 flex items-start justify-between gap-4 bg-gradient-to-b from-[#17130F] to-[#0D0B0A]">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.26em] uppercase text-[#C8A26A]">
                    <Award className="w-3.5 h-3.5" />
                    Présentation Commerçant · ROI
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#F4EFE6] mt-1">
                    Pourquoi rénover votre site ?
                  </h2>
                  <p className="text-xs text-[#9E9589] mt-1 leading-relaxed">
                    Démonstration interactive d’un e-commerce haute gamme conçu pour transformer vos visiteurs en clients VIP.
                  </p>
                </div>
                <button
                  onClick={() => setPitchDrawerOpen(false)}
                  className="p-2 rounded-full border border-[#C8A26A]/25 text-[#9E9589] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* ROI Impact Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: '+185%', label: 'Taux de conversion mobile', icon: TrendingUp },
                    { value: '+42%', label: 'Panier moyen (Upsell & Gravure)', icon: Sparkles },
                    { value: '15 sec', label: 'Paiement Wave / Orange Money', icon: Smartphone },
                    { value: '24/7', label: 'Ventes automatiques & reçus', icon: Wand2 },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-3.5 rounded-2xl bg-[#141210] border border-[#C8A26A]/16"
                    >
                      <stat.icon className="w-4 h-4 text-[#C8A26A] mb-2" />
                      <p className="font-display text-2xl text-[#E6C994] font-semibold leading-none">
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-[#9E9589] mt-1.5 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Before / After Comparison */}
                <div className="rounded-2xl bg-[#13110F] border border-[#C8A26A]/18 p-4 space-y-3">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#C8A26A] font-medium">
                    Site Basique vs. Architecture 10 000$
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-start gap-2.5 text-[#9E9589]">
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>
                        <strong className="text-[#F4EFE6]/80">Avant :</strong> Commande manuelle par DM WhatsApp, photos génériques, zéro paiement en ligne, 70% d’abandon.
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-[#F4EFE6]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#E6C994]">Après :</strong> Expérience maison de luxe, diagnostic olfactif IA, gravure live sur flacon, encaissement instantané{' '}
                        <span className="text-[#1DC4FF]">Wave</span> &{' '}
                        <span className="text-[#FF6600]">Orange Money</span> + facture automatique.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive Feature Tour Checklist */}
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#9E9589] mb-3">
                    Tester chaque module en 1 clic
                  </p>
                  <div className="space-y-2">
                    {[
                      {
                        title: '1. Diagnostic Olfactif Interactif',
                        desc: 'Recommande automatiquement le bon parfum en 3 questions',
                        action: () => jumpTo('/', 'diagnostic'),
                      },
                      {
                        title: '2. Atelier Gravure Live sur Flacon',
                        desc: 'Le client voit son nom gravé à l’or fin en temps réel',
                        action: () => jumpTo('/', 'atelier-gravure'),
                      },
                      {
                        title: '3. Fiche Produit Haute Couture',
                        desc: 'Pyramide olfactive, formats 50/100/200ml, tenue & stock rare',
                        action: () => jumpTo('/produit/oud-royal'),
                      },
                      {
                        title: '4. Paiement Wave QR & Orange Money OTP',
                        desc: 'Parcours complet avec reçu officiel imprimable & suivi',
                        action: handleDemoCheckout,
                      },
                      {
                        title: '5. Catalogue Filtrable & Multi-devises',
                        desc: 'Bascule instantanée FCFA / EUR et recherche par note',
                        action: () => jumpTo('/collection'),
                      },
                    ].map((feat) => (
                      <button
                        key={feat.title}
                        onClick={feat.action}
                        className="w-full text-left p-3.5 rounded-xl bg-[#151210] hover:bg-[#1C1814] border border-[#C8A26A]/14 hover:border-[#C8A26A]/45 transition-all flex items-center justify-between gap-3 group cursor-pointer"
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#F4EFE6] group-hover:text-[#E6C994] transition-colors">
                            {feat.title}
                          </p>
                          <p className="text-[11px] text-[#9E9589] mt-0.5">{feat.desc}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#C8A26A] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Quick Demo Actions */}
              <div className="p-5 safe-bottom border-t border-[#C8A26A]/18 bg-[#110F0D] space-y-2.5">
                <button
                  onClick={handleDemoCheckout}
                  className="gold-shimmer-btn w-full py-3.5 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Remplir Panier & Démo Wave / OM</span>
                </button>
                <button
                  onClick={() => {
                    setHidePitchBadge(true);
                    setPitchDrawerOpen(false);
                  }}
                  className="w-full py-2 text-[11px] text-[#9E9589] hover:text-[#F4EFE6] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Masquer le badge (présentation 100% immersive)</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
