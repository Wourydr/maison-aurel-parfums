import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Phone, Clock, Send, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { BOUTIQUES } from '../data/fragrances';
import { PaymentTrustRow } from './PaymentBadges';
import { useStore } from '../context/StoreContext';

export const LuxuryFooter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const { showToast, setPitchDrawerOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hideFloatingOnMobile =
    location.pathname.startsWith('/checkout') ||
    location.pathname.startsWith('/produit/') ||
    (location.pathname === '/' && !scrolledPastHero);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Bienvenue dans le Cercle Privé Maison Aurel', 'Votre code -10% : AUREL10');
  };

  return (
    <footer className="relative bg-[#070605] border-t border-[#C8A26A]/18 pt-20 pb-12 overflow-hidden no-print">
      {/* Subtle Top Gold Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#C8A26A]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-[#161310] via-[#110F0D] to-[#0B0908] border border-[#C8A26A]/22 p-8 sm:p-12 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#C8A26A]">
              Le Cercle Privé Maison Aurel
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFE6] mt-2 leading-tight">
              Accédez aux éditions numérotées & recevez{' '}
              <span className="italic text-[#E6C994]">-10% sur votre premier flacon</span>
            </h3>
            <p className="text-sm text-[#9E9589] mt-2 max-w-xl">
              Invitations aux soirées olfactives à Dakar, Abidjan et Paris, avant-premières des cuvées macérées et conseils privés de nos nez parfumeurs.
            </p>
          </div>
          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="p-4 rounded-2xl bg-emerald-950/35 border border-emerald-500/35 flex items-center gap-3 text-emerald-200 text-sm">
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="font-medium">Inscription confirmée au Cercle Privé</p>
                  <p className="text-xs text-emerald-300/80">
                    Utilisez le code <strong className="font-mono-lux">AUREL10</strong> lors du paiement.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="flex-1 bg-[#0A0908] border border-[#C8A26A]/28 rounded-full px-5 py-3.5 text-sm text-[#F4EFE6] placeholder:text-[#9E9589]/70 focus:outline-none focus:border-[#E6C994]"
                />
                <button
                  type="submit"
                  className="gold-shimmer-btn px-7 py-3.5 rounded-full bg-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <span>Rejoindre</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Boutiques Row (Dakar / Abidjan / Paris) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {BOUTIQUES.map((b) => (
            <div
              key={b.city}
              className="p-6 rounded-2xl bg-[#0F0D0B] border border-[#C8A26A]/14 hover:border-[#C8A26A]/35 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-display text-2xl text-[#E6C994]">{b.city}</h4>
                <span className="text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-[#C8A26A]/10 text-[#C8A26A]">
                  Flagship
                </span>
              </div>
              <p className="text-xs text-[#F4EFE6]/90 font-medium mb-2">{b.district}</p>
              <ul className="space-y-2 text-xs text-[#9E9589]">
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C8A26A] shrink-0 mt-0.5" />
                  <span>{b.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C8A26A] shrink-0" />
                  <span>{b.hours}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#C8A26A] shrink-0" />
                  <span className="font-mono-lux">{b.phone}</span>
                </li>
              </ul>
              <p className="mt-4 pt-3 border-t border-[#C8A26A]/10 text-[11px] text-[#C8A26A]/90">
                ✦ {b.delivery}
              </p>
            </div>
          ))}
        </div>

        {/* Links & Brand Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#C8A26A]/14">
          <div className="space-y-4">
            <div>
              <span className="font-display text-2xl tracking-[0.28em] text-[#F4EFE6]">
                MAISON AUREL
              </span>
              <p className="text-[9.5px] tracking-[0.38em] uppercase text-[#C8A26A] mt-1">
                Haute Parfumerie · Depuis 2019
              </p>
            </div>
            <p className="text-xs text-[#9E9589] leading-relaxed">
              Extraits de parfum d’exception concentrés jusqu’à 34%, macérés 90 jours à Grasse et livrés en écrin laqué avec gravure personnalisée.
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] text-[#E6C994]">
              <ShieldCheck className="w-4 h-4 text-[#C8A26A]" />
              <span>Transactions cryptées SSL 256-bit</span>
            </div>
          </div>

          <div>
            <h5 className="text-[11px] tracking-[0.24em] uppercase text-[#C8A26A] mb-4">
              La Collection
            </h5>
            <ul className="space-y-2.5 text-xs text-[#9E9589]">
              <li>
                <Link to="/produit/oud-royal" className="hover:text-[#F4EFE6] transition-colors">
                  Oud Royal · 32%
                </Link>
              </li>
              <li>
                <Link to="/produit/rose-nocturne" className="hover:text-[#F4EFE6] transition-colors">
                  Rose Nocturne · 30%
                </Link>
              </li>
              <li>
                <Link to="/produit/ambre-du-desert" className="hover:text-[#F4EFE6] transition-colors">
                  Ambre du Désert · 34%
                </Link>
              </li>
              <li>
                <Link to="/produit/vanille-noire" className="hover:text-[#F4EFE6] transition-colors">
                  Vanille Noire · 30%
                </Link>
              </li>
              <li>
                <Link to="/produit/ecrin-decouverte" className="hover:text-[#F4EFE6] transition-colors">
                  L’Écrin Découverte 5 × 10 ml
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] tracking-[0.24em] uppercase text-[#C8A26A] mb-4">
              Services Maison
            </h5>
            <ul className="space-y-2.5 text-xs text-[#9E9589]">
              <li>
                <Link to="/collection" className="hover:text-[#F4EFE6] transition-colors">
                  Catalogue Complet
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-[#F4EFE6] transition-colors">
                  Paiement Wave & Orange Money
                </Link>
              </li>
              <li>
                <span className="text-[#9E9589]">Gravure dorée offerte à la main</span>
              </li>
              <li>
                <span className="text-[#9E9589]">Livraison Express 2h Dakar & Abidjan</span>
              </li>
              <li>
                <button
                  onClick={() => setPitchDrawerOpen(true)}
                  className="text-[#C8A26A] hover:text-[#E6C994] transition-colors cursor-pointer"
                >
                  ✦ Ouvrir le Dossier Démo Commerçant
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="text-[11px] tracking-[0.24em] uppercase text-[#C8A26A]">
              Paiements Sécurisés
            </h5>
            <PaymentTrustRow />
            <p className="text-[11px] text-[#9E9589] leading-relaxed">
              Validation instantanée sans frais cachés via Wave, Orange Money, Visa, Mastercard ou paiement à la livraison.
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9E9589]">
          <p>© 2026 MAISON AUREL — Haute Parfumerie. Tous droits réservés.</p>
          <p className="font-mono-lux text-[10.5px] text-[#C8A26A]/80">
            EXPÉRIENCE E-COMMERCE LUXE · CONCEPTION SUR-MESURE
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Concierge VIP Button (Bottom Right, hidden on mobile checkout/product sticky bars) */}
      <button
        onClick={() =>
          showToast(
            'Conciergerie WhatsApp VIP disponible 7j/7',
            'Conseiller olfactif privé : +221 77 840 12 00 · Réponse < 3 min'
          )
        }
        aria-label="Conciergerie WhatsApp VIP"
        className={`${
          hideFloatingOnMobile ? 'hidden lg:flex' : 'flex'
        } fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3.5 sm:right-5 z-30 no-print group items-center gap-2.5 p-2 sm:pl-3.5 sm:pr-4 sm:py-2.5 rounded-full bg-[#12100E]/92 backdrop-blur-xl border border-emerald-500/35 hover:border-emerald-400 shadow-[0_8px_32px_rgba(0,0,0,0.65)] transition-all cursor-pointer`}
      >
        <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
          <MessageCircle className="w-4 h-4" />
        </span>
        <span className="hidden sm:inline text-[11px] tracking-[0.14em] uppercase text-[#F4EFE6] group-hover:text-emerald-300 transition-colors">
          Concierge VIP
        </span>
      </button>
    </footer>
  );
};
