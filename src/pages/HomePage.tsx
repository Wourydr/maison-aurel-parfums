import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Star,
  ChevronDown,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import { FRAGRANCES, OLFACTORY_FAMILIES, OlfactoryFamily } from '../data/fragrances';
import { ProductCard } from '../components/ProductCard';
import { AnimatedHeroVisual } from '../components/AnimatedHeroVisual';
import { ScentFinder } from '../components/ScentFinder';
import { SavoirFaireSection } from '../components/SavoirFaireSection';
import { EngravingAtelier } from '../components/EngravingAtelier';
import { WaveLogo, OrangeMoneyLogo, CardBadge } from '../components/PaymentBadges';
import { useStore } from '../context/StoreContext';

const MARQUEE_ITEMS = [
  'EXTRAITS DE PARFUM 32% – 34%',
  'MACÉRATION LENTE 90 JOURS À GRASSE',
  'GRAVURE DORÉE SUR MESURE OFFERTE',
  'PAIEMENT INSTANTANÉ WAVE & ORANGE MONEY',
  'LIVRAISON COURSIER VIP EN 2H DAKAR & ABIDJAN',
  'EXPÉDITION INTERNATIONALE DHL 48H',
  '2 ÉCHANTILLONS OFFERTS DANS CHAQUE ÉCRIN',
];

const TESTIMONIALS = [
  {
    name: 'Amadou Diallo',
    role: 'Architecte · Dakar, Almadies',
    quote:
      'Oud Royal a une prestance rare. Commandé à 14h par Wave, livré à 15h50 avec mes initiales gravées à l’or fin. C’est le plus beau site e-commerce que j’aie utilisé au Sénégal.',
    product: 'Oud Royal 100 ml',
    payment: 'Wave',
  },
  {
    name: 'Aïssatou Koné',
    role: 'Directrice Artistique · Abidjan, Cocody',
    quote:
      'Le diagnostic olfactif m’a orientée vers Rose Nocturne et c’est un coup de foudre absolu. Paiement Orange Money validé en quelques secondes avec facture digitale immédiate.',
    product: 'Rose Nocturne 100 ml',
    payment: 'Orange Money',
  },
  {
    name: 'Jean-Baptiste Laurent',
    role: 'Entrepreneur · Paris 8e / Dakar',
    quote:
      'Rien à envier aux maisons de la Place Vendôme. Ambre du Désert à 34% tient plus de 20 heures. J’ai offert L’Écrin Découverte à mes partenaires à Dakar.',
    product: 'Ambre du Désert 100 ml',
    payment: 'Visa / MC',
  },
];

export const HomePage: React.FC = () => {
  const [selectedFamily, setSelectedFamily] = useState<'Tous' | OlfactoryFamily>('Tous');
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const { seedDemoCart } = useStore();
  const navigate = useNavigate();

  const filteredProducts =
    selectedFamily === 'Tous'
      ? FRAGRANCES
      : FRAGRANCES.filter((f) => f.family === selectedFamily);

  return (
    <main className="relative">
      {/* ================================================================ */}
      {/* 1. CINEMATIC FULL-VIEWPORT HERO (MOBILE VERTICAL STAGE + DESKTOP)*/}
      {/* ================================================================ */}
      <section
        ref={heroRef}
        className="relative lg:min-h-[100svh] flex flex-col lg:flex-row lg:items-center pt-24 lg:pt-28 pb-16 lg:pb-20 overflow-hidden bg-[#0A0908]"
      >
        {/* DESKTOP: Full-Bleed Panoramic Animated Hero Background */}
        <div className="hidden lg:block absolute inset-0 z-0">
          <AnimatedHeroVisual scrollY={heroImageY} variant="desktop" />
        </div>

        {/* MOBILE: Dedicated Unobstructed Animated Bottle Stage Above Headline */}
        <div className="lg:hidden relative w-full h-[38svh] min-h-[250px] max-h-[340px] overflow-hidden -mt-4 mb-1">
          <AnimatedHeroVisual variant="mobile" />
          <div className="absolute bottom-4 right-3.5 z-10 px-3 py-1 rounded-full bg-[#0A0908]/78 backdrop-blur-md border border-[#C8A26A]/35 text-[10px] font-mono-lux text-[#E6C994]">
            EXTRAIT 32% · GRASSE
          </div>
        </div>

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#161310]/85 backdrop-blur-md border border-[#C8A26A]/32 mb-5 sm:mb-7"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E6C994] shrink-0" />
              <span className="text-[9.5px] sm:text-[10.5px] tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#E6C994]">
                Collection 2026 · Paris · Dakar · Abidjan
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[44px] sm:text-6xl lg:text-[78px] leading-[0.98] font-light tracking-[-0.01em] text-[#F4EFE6]"
            >
              L’Art de{' '}
              <span className="italic text-gold-gradient font-normal">l’Invisible</span>
              <span className="block text-[26px] sm:text-4xl lg:text-5xl text-[#F4EFE6]/85 mt-2.5 sm:mt-3 font-light">
                Extraits de Parfum d’Exception
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="text-sm sm:text-base text-[#D6CEC2]/85 max-w-xl mt-4 sm:mt-6 leading-relaxed font-light"
            >
              Concentrés jusqu’à <strong className="text-[#E6C994] font-medium">34% d’essences pures</strong> et macérés 90 jours en amphores. Gravure personnalisée à la feuille d’or offerte, livraison coursier en 2h et paiement instantané par Wave ou Orange Money.
            </motion.p>

            {/* Primary & Secondary CTAs (Full-width stacked thumb targets on small mobile) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-9"
            >
              <Link
                to="/collection"
                className="gold-shimmer-btn px-7 sm:px-8 py-4 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2.5 shadow-[0_14px_45px_rgba(200,162,106,0.32)]"
              >
                <span>Explorer la Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() =>
                  document.getElementById('diagnostic')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-7 py-4 rounded-full bg-[#141210]/82 backdrop-blur-md border border-[#C8A26A]/40 hover:border-[#E6C994] text-[#F4EFE6] hover:text-[#E6C994] text-xs tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C8A26A]" />
                <span>Trouver mon Sillage</span>
              </button>
            </motion.div>

            {/* Trust Micro-Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-8 sm:mt-12 pt-6 sm:pt-7 border-t border-[#C8A26A]/18 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <div className="flex items-center gap-2 text-xs text-[#D6CEC2]/85">
                <Truck className="w-4 h-4 text-[#C8A26A]" />
                <span>Livraison VIP 2h Dakar & Abidjan</span>
              </div>
              <div className="flex items-center gap-2">
                <WaveLogo className="h-6" />
                <OrangeMoneyLogo className="h-6" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Cue (Desktop) */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          onClick={() =>
            document.getElementById('collection-signature')?.scrollIntoView({ behavior: 'smooth' })
          }
          aria-label="Défiler vers la collection"
          className="hidden lg:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[10px] tracking-[0.3em] uppercase text-[#C8A26A]/80 hover:text-[#E6C994] cursor-pointer"
        >
          <span>Découvrir</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </section>

      {/* ================================================================ */}
      {/* 2. INFINITE GOLD HAIRLINE MARQUEE                                */}
      {/* ================================================================ */}
      <div className="relative py-4 border-y border-[#C8A26A]/18 bg-[#0E0C0A] overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-6 text-[11px] tracking-[0.28em] uppercase text-[#E6C994]/90 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[#C8A26A]/55">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ================================================================ */}
      {/* 3. LA COLLECTION SIGNATURE (FILTERABLE GALLERY)                  */}
      {/* ================================================================ */}
      <section
        id="collection-signature"
        className="relative py-16 sm:py-28 lg:py-32 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <span className="text-[10.5px] sm:text-[11px] tracking-[0.28em] uppercase text-[#C8A26A]">
              La Maison · Cuvées Numérotées
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#F4EFE6] mt-2 font-light">
              La Collection <span className="italic text-[#E6C994]">Signature</span>
            </h2>
          </div>

          {/* Horizontal Swipe Filter Pills on Mobile, Wrap on Desktop */}
          <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar -mx-3.5 px-3.5 sm:mx-0 sm:px-0 pb-1">
            {(['Tous', ...OLFACTORY_FAMILIES] as const).map((fam) => {
              const active = selectedFamily === fam;
              return (
                <button
                  key={fam}
                  onClick={() => setSelectedFamily(fam)}
                  className={`px-4 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C8A26A] text-[#0A0908] font-semibold shadow-[0_0_24px_rgba(200,162,106,0.3)]'
                      : 'bg-[#141210] border border-[#C8A26A]/18 text-[#9E9589] hover:text-[#F4EFE6] hover:border-[#C8A26A]/45'
                  }`}
                >
                  {fam}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Luxury Boutique Grid on Mobile -> 4-Column Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((fragrance, idx) => (
            <ProductCard key={fragrance.id} fragrance={fragrance} index={idx} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[#C8A26A]/38 hover:border-[#E6C994] hover:bg-[#171411] text-xs tracking-[0.22em] uppercase text-[#E6C994] transition-all"
          >
            <span>Explorer tout le catalogue & filtres avancés</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. INTERACTIVE OLFACTORY SCENT FINDER                            */}
      {/* ================================================================ */}
      <ScentFinder />

      {/* ================================================================ */}
      {/* 5. SAVOIR-FAIRE & INTERACTIVE PYRAMID                            */}
      {/* ================================================================ */}
      <SavoirFaireSection />

      {/* ================================================================ */}
      {/* 6. LIVE BOTTLE ENGRAVING ATELIER                                 */}
      {/* ================================================================ */}
      <EngravingAtelier />

      {/* ================================================================ */}
      {/* 7. LOCAL & INTERNATIONAL LUXURY PAYMENT EXPERIENCE SHOWCASE      */}
      {/* ================================================================ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#161310] via-[#100E0C] to-[#0A0908] border border-[#C8A26A]/25 p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#1DC4FF]/8 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#FF6600]/8 blur-[100px] pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-[#C8A26A]">
                <Smartphone className="w-3.5 h-3.5" />
                Paiement Mobile Instantané · 0% Frais Cachés
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFE6] font-light leading-tight">
                Réglez en 15 secondes via{' '}
                <span className="text-[#1DC4FF]">Wave</span>,{' '}
                <span className="text-[#FF6600]">Orange Money</span> ou Carte Bancaire
              </h2>
              <p className="text-sm sm:text-base text-[#9E9589] leading-relaxed max-w-2xl">
                Pensé pour la clientèle exigeante de Dakar, Abidjan, Bamako et de la diaspora : scannez un QR Code Wave, validez un code OTP Orange Money ou payez par Visa/Mastercard. Reçu officiel et suivi coursier envoyés instantanément.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WaveLogo />
                <OrangeMoneyLogo />
                <CardBadge />
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    seedDemoCart();
                    navigate('/checkout');
                  }}
                  className="gold-shimmer-btn px-8 py-4 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>Tester le Paiement Wave / Orange Money</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {[
                {
                  title: 'Wave QR Code & Push Mobile',
                  desc: 'Validation instantanée dans votre app Wave avec zéro frais supplémentaire.',
                  accent: 'border-[#1DC4FF]/30 bg-[#1DC4FF]/6',
                },
                {
                  title: 'Orange Money OTP (#144#)',
                  desc: 'Flux sécurisé natif Sénégal & Côte d’Ivoire avec confirmation SMS immédiate.',
                  accent: 'border-[#FF6600]/30 bg-[#FF6600]/6',
                },
                {
                  title: 'Garantie Authenticité & Facture PDF',
                  desc: 'Numéro de lot Grasse, suivi livreur en direct et reçu officiel téléchargeable.',
                  accent: 'border-[#C8A26A]/28 bg-[#C8A26A]/6',
                },
              ].map((card) => (
                <div key={card.title} className={`p-4 rounded-2xl border ${card.accent}`}>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#E6C994] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#F4EFE6]">{card.title}</p>
                      <p className="text-xs text-[#9E9589] mt-1 leading-relaxed">{card.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 8. CLIENT TESTIMONIALS & SOCIAL PROOF                            */}
      {/* ================================================================ */}
      <section className="pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#C8A26A]">
            Voix du Cercle Privé
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFE6] mt-2 font-light">
            Plébiscité de <span className="italic text-[#E6C994]">Dakar à Paris</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-7 rounded-2xl bg-[#110F0D] border border-[#C8A26A]/15 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C8A26A] text-[#C8A26A]" />
                  ))}
                </div>
                <p className="font-display text-xl text-[#F4EFE6]/92 leading-relaxed italic">
                  « {t.quote} »
                </p>
              </div>

              <div className="pt-4 border-t border-[#C8A26A]/12 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-[#F4EFE6]">{t.name}</p>
                  <p className="text-[11px] text-[#9E9589]">{t.role}</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1B1714] border border-[#C8A26A]/22 text-[10px] text-[#E6C994]">
                  <ShieldCheck className="w-3 h-3 text-[#C8A26A]" />
                  {t.payment}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};
