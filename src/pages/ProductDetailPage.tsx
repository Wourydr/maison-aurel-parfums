import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Heart,
  ShoppingBag,
  Sparkles,
  Gift,
  Truck,
  ShieldCheck,
  Check,
  ChevronDown,
  ZoomIn,
  X,
  PenTool,
  Flame,
  Clock,
  Wind,
  Zap,
} from 'lucide-react';
import { FRAGRANCES, ProductReview } from '../data/fragrances';
import { EngravingFont, useStore } from '../context/StoreContext';
import { PaymentTrustRow } from '../components/PaymentBadges';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = FRAGRANCES.find((f) => f.slug === slug) || FRAGRANCES[0];

  const { formatPrice, addToCart, closeCart, wishlist, toggleWishlist, showToast } = useStore();
  const isWished = wishlist.includes(product.id);

  const [selectedSizeIdx, setSelectedSizeIdx] = useState(product.sizes.length > 1 ? 1 : 0);
  const [activeSlide, setActiveSlide] = useState<'studio' | 'engraving' | 'atelier'>('studio');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Personalization state
  const [enableEngraving, setEnableEngraving] = useState(false);
  const [engravingText, setEngravingText] = useState('');
  const [engravingFont, setEngravingFont] = useState<EngravingFont>('serif');
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftNote, setGiftNote] = useState('');

  // Accordion & sticky bar
  const [openAccordion, setOpenAccordion] = useState<string>('story');
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Interactive reviews
  const [localReviews, setLocalReviews] = useState<ProductReview[]>(product.reviews);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState('Dakar');
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedSizeIdx(product.sizes.length > 1 ? 1 : 0);
    setActiveSlide('studio');
    setEnableEngraving(false);
    setEngravingText('');
    setLocalReviews(product.reviews);
  }, [product.id]);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 640);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeSize = product.sizes[selectedSizeIdx] || product.sizes[0];
  const related = FRAGRANCES.filter((f) => f.id !== product.id).slice(0, 4);

  const buildCartPayload = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    sizeMl: activeSize.ml,
    priceXof: activeSize.priceXof,
    priceEur: activeSize.priceEur,
    quantity: 1,
    engravingText: enableEngraving && engravingText.trim() ? engravingText.trim() : undefined,
    engravingFont: enableEngraving ? engravingFont : undefined,
    giftWrap,
    giftNote: giftWrap && giftNote.trim() ? giftNote.trim() : undefined,
  });

  const handleAddToCart = () => {
    addToCart(buildCartPayload());
  };

  const handleExpressCheckout = () => {
    addToCart(buildCartPayload(), { openDrawer: false });
    closeCart();
    navigate('/checkout');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    const next: ProductReview = {
      id: `user-${Date.now()}`,
      author: reviewAuthor.trim(),
      city: reviewCity.trim() || 'Dakar',
      rating: 5,
      date: 'À l’instant',
      title: 'Avis Client Maison Aurel',
      comment: reviewComment.trim(),
      verified: true,
      paymentUsed: 'Wave',
    };
    setLocalReviews((prev) => [next, ...prev]);
    setReviewAuthor('');
    setReviewComment('');
    setShowReviewForm(false);
    showToast('Merci pour votre avis !', 'Votre retour a été publié dans le Cercle Privé.');
  };

  return (
    <main className="min-h-screen pt-28 pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#9E9589] mb-8">
          <Link to="/" className="hover:text-[#E6C994] transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-[#E6C994] transition-colors">
            Collection
          </Link>
          <span>/</span>
          <span className="text-[#C8A26A]">{product.name}</span>
        </nav>

        {/* ============================================================ */}
        {/* MAIN PRODUCT SPLIT STAGE                                     */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Multi-View Luxury Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border border-[#C8A26A]/24 bg-[#0B0A09] shadow-[0_28px_90px_rgba(0,0,0,0.8)]">
              {/* Dynamic Signature Fragrance Glow */}
              <div
                className="absolute -inset-8 opacity-45 blur-3xl pointer-events-none"
                style={{ background: product.accentGlow }}
              />

              <AnimatePresence mode="wait">
                {activeSlide === 'studio' && (
                  <motion.div
                    key="slide-studio"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative aspect-[3/4] cursor-zoom-in group"
                    onClick={() => setLightboxOpen(true)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-[#0A0908]/80 backdrop-blur-md border border-[#C8A26A]/35 text-[11px] text-[#E6C994] inline-flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Inspecter le flacon
                    </span>
                  </motion.div>
                )}

                {activeSlide === 'engraving' && (
                  <motion.div
                    key="slide-engraving"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative aspect-[3/4]"
                  >
                    <img
                      src="/images/bottle-engraving-blank.jpg"
                      alt="Aperçu gravure flacon"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute flex flex-col items-center justify-between text-center px-3 py-3 pointer-events-none"
                      style={{ left: '38.5%', right: '38%', top: '45%', bottom: '33.5%' }}
                    >
                      <span className="text-[8px] tracking-[0.26em] uppercase text-[#4B3C2B]/85">
                        MAISON AUREL
                      </span>
                      <div className="my-auto">
                        <p className="font-display text-base sm:text-lg font-semibold tracking-[0.08em] text-[#2D2218] uppercase leading-tight">
                          {product.name}
                        </p>
                        <p className="text-[7px] tracking-[0.2em] uppercase text-[#5C4934] mt-1">
                          {product.concentration}
                        </p>
                      </div>
                      <div className="w-full pt-1 border-t border-[#9E7E4C]/35">
                        <span className="text-[6px] tracking-[0.22em] uppercase text-[#7C6342] block">
                          GRAVURE SUR MESURE
                        </span>
                        <p
                          className={`truncate engraved-foil ${
                            engravingFont === 'script'
                              ? 'font-display italic text-base'
                              : 'font-display uppercase text-xs tracking-[0.2em] font-semibold'
                          }`}
                        >
                          {engravingText.trim() || 'VOS INITIALES'}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeSlide === 'atelier' && (
                  <motion.div
                    key="slide-atelier"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative aspect-[3/4] bg-[#0E0C0A] p-8 sm:p-12 flex flex-col justify-between"
                  >
                    <div className="border border-[#C8A26A]/35 rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between bg-gradient-to-b from-[#17130F] to-[#0D0B0A]">
                      <div>
                        <span className="text-[10.5px] font-mono-lux tracking-[0.28em] uppercase text-[#C8A26A]">
                          CERTIFICAT DE CUVÉE · GRASSE
                        </span>
                        <h3 className="font-display text-4xl text-[#F4EFE6] mt-2">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#9E9589] mt-1">{product.perfumer}</p>
                      </div>

                      <div className="space-y-4 my-auto py-6 border-y border-[#C8A26A]/18 font-mono-lux text-xs">
                        <div className="flex justify-between">
                          <span className="text-[#9E9589]">NUMÉRO DE LOT</span>
                          <span className="text-[#E6C994]">{product.batchNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#9E9589]">CONCENTRATION</span>
                          <span className="text-[#E6C994]">{product.concentrationPct}% ESSENCES PURES</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#9E9589]">MACÉRATION</span>
                          <span className="text-[#E6C994]">{product.macerationDays} JOURS EN AMPHORE</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#9E9589]">TENUE SUR PEAU</span>
                          <span className="text-[#E6C994]">{product.performance.hours}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#9E9589]">FAMILLE</span>
                          <span className="text-[#E6C994] uppercase">{product.family}</span>
                        </div>
                      </div>

                      <p className="font-display italic text-lg text-[#C8A26A]/90 text-center">
                        « Chaque flacon est contrôlé, scellé et gravé à la main avant expédition. »
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Top Batch Pill */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A0908]/80 backdrop-blur-md border border-[#C8A26A]/35 text-[10.5px] font-mono-lux text-[#E6C994]">
                {product.batchNumber}
              </div>
            </div>

            {/* Thumbnail Switcher */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setActiveSlide('studio')}
                className={`p-2 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                  activeSlide === 'studio'
                    ? 'bg-[#181411] border-[#C8A26A] text-[#E6C994]'
                    : 'bg-[#110F0D] border-[#C8A26A]/15 text-[#9E9589] hover:border-[#C8A26A]/40'
                }`}
              >
                <img
                  src={product.image}
                  alt="Vue studio"
                  className="w-10 h-12 object-cover rounded-lg"
                />
                <span className="text-[11px] uppercase tracking-wider text-left">Le Flacon</span>
              </button>

              {product.engravable && (
                <button
                  onClick={() => {
                    setActiveSlide('engraving');
                    setEnableEngraving(true);
                  }}
                  className={`p-2 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                    activeSlide === 'engraving'
                      ? 'bg-[#181411] border-[#C8A26A] text-[#E6C994]'
                      : 'bg-[#110F0D] border-[#C8A26A]/15 text-[#9E9589] hover:border-[#C8A26A]/40'
                  }`}
                >
                  <img
                    src="/images/bottle-engraving-blank.jpg"
                    alt="Aperçu gravure"
                    className="w-10 h-12 object-cover rounded-lg"
                  />
                  <span className="text-[11px] uppercase tracking-wider text-left">Gravure Live</span>
                </button>
              )}

              <button
                onClick={() => setActiveSlide('atelier')}
                className={`p-2 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                  activeSlide === 'atelier'
                    ? 'bg-[#181411] border-[#C8A26A] text-[#E6C994]'
                    : 'bg-[#110F0D] border-[#C8A26A]/15 text-[#9E9589] hover:border-[#C8A26A]/40'
                }`}
              >
                <div className="w-10 h-12 rounded-lg bg-[#1C1814] border border-[#C8A26A]/30 flex items-center justify-center text-[#E6C994] font-display text-sm shrink-0">
                  MA
                </div>
                <span className="text-[11px] uppercase tracking-wider text-left">Certificat</span>
              </button>
            </div>
          </div>

          {/* RIGHT: Couture Purchase Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] tracking-[0.26em] uppercase text-[#C8A26A]">
                  {product.family} · {product.concentration} ({product.concentrationPct}%)
                </span>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer ${
                    isWished ? 'text-[#E6C994]' : 'text-[#9E9589] hover:text-[#F4EFE6]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWished ? 'fill-[#C8A26A] text-[#C8A26A]' : ''}`} />
                  <span>{isWished ? 'Dans vos favoris' : 'Sauvegarder'}</span>
                </button>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl text-[#F4EFE6] mt-2 leading-none font-light">
                {product.name}
              </h1>

              {/* Rating & Scarcity */}
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <a
                  href="#avis-clients"
                  className="inline-flex items-center gap-1.5 text-xs text-[#E6C994]"
                >
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C8A26A] text-[#C8A26A]" />
                    ))}
                  </div>
                  <span className="font-semibold">{product.rating.toFixed(1)}</span>
                  <span className="text-[#9E9589]">({product.reviewCount} avis vérifiés)</span>
                </a>
                <span className="text-[#C8A26A]/35">•</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-amber-300/90">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  Plus que {activeSize.stock} flacons sur cette cuvée
                </span>
              </div>

              {/* Price Display */}
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-mono-lux text-3xl sm:text-4xl text-[#E6C994] font-medium">
                  {formatPrice(activeSize.priceXof, activeSize.priceEur)}
                </span>
                <span className="text-xs text-[#9E9589]">
                  TTC · Gravure & Coffret laqué inclus
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#D6CEC2]/88 mt-4 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Format / Size Selector */}
            <div className="pt-4 border-t border-[#C8A26A]/14">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#C8A26A]">
                  Sélectionnez votre Format
                </span>
                <span className="text-[11px] text-[#9E9589]">{activeSize.label}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {product.sizes.map((sz, idx) => {
                  const active = idx === selectedSizeIdx;
                  return (
                    <button
                      key={sz.ml}
                      onClick={() => setSelectedSizeIdx(idx)}
                      className={`relative p-3 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#C8A26A]/14 border-[#E6C994] shadow-[0_0_28px_rgba(200,162,106,0.16)]'
                          : 'bg-[#12100E] border-[#C8A26A]/16 hover:border-[#C8A26A]/42'
                      }`}
                    >
                      {sz.badge && (
                        <span className="hidden sm:inline-block absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-[#C8A26A] text-[#0A0908] text-[9px] font-bold uppercase tracking-wider">
                          {sz.badge}
                        </span>
                      )}
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-base sm:text-xl text-[#F4EFE6] leading-tight">
                          {sz.ml}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E6C994] shrink-0" />}
                      </div>
                      <span className="font-mono-lux text-[10.5px] sm:text-xs text-[#E6C994] block mt-1 truncate">
                        {formatPrice(sz.priceXof, sz.priceEur)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Bespoke Engraving */}
            {product.engravable && (
              <div className="rounded-2xl bg-[#12100E] border border-[#C8A26A]/20 p-4 sm:p-5 space-y-3.5">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#C8A26A]/14 border border-[#C8A26A]/30 flex items-center justify-center text-[#E6C994]">
                      <PenTool className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#F4EFE6]">
                        Gravure Dorée Sur-Mesure{' '}
                        <span className="text-[#E6C994] text-xs font-normal">(Offerte)</span>
                      </p>
                      <p className="text-[11px] text-[#9E9589]">
                        Initiales, prénom ou date gravés à la feuille d’or sur le flacon
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={enableEngraving}
                    onChange={(e) => {
                      setEnableEngraving(e.target.checked);
                      if (e.target.checked) setActiveSlide('engraving');
                    }}
                    className="w-5 h-5 accent-[#C8A26A] cursor-pointer"
                  />
                </label>

                {enableEngraving && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-2 space-y-3"
                  >
                    <input
                      type="text"
                      maxLength={16}
                      value={engravingText}
                      onChange={(e) => {
                        setEngravingText(e.target.value);
                        setActiveSlide('engraving');
                      }}
                      placeholder="Tapez votre gravure (ex: M. DIALLO)"
                      className="w-full bg-[#0A0908] border border-[#C8A26A]/32 rounded-xl px-4 py-2.5 font-display text-xl tracking-[0.12em] text-[#F4EFE6] placeholder:text-[#9E9589]/60 focus:outline-none focus:border-[#E6C994]"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEngravingFont('serif')}
                        className={`px-3 py-1.5 rounded-lg text-xs border cursor-pointer ${
                          engravingFont === 'serif'
                            ? 'bg-[#C8A26A]/20 border-[#C8A26A] text-[#E6C994]'
                            : 'border-[#C8A26A]/15 text-[#9E9589]'
                        }`}
                      >
                        Classique Serif
                      </button>
                      <button
                        type="button"
                        onClick={() => setEngravingFont('script')}
                        className={`px-3 py-1.5 rounded-lg text-xs border italic cursor-pointer ${
                          engravingFont === 'script'
                            ? 'bg-[#C8A26A]/20 border-[#C8A26A] text-[#E6C994]'
                            : 'border-[#C8A26A]/15 text-[#9E9589]'
                        }`}
                      >
                        Calligraphie
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            {/* Luxury Gift Wrap Option */}
            <div className="rounded-2xl bg-[#12100E] border border-[#C8A26A]/18 p-4 sm:p-5 space-y-3">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#C8A26A]/12 border border-[#C8A26A]/25 flex items-center justify-center text-[#E6C994]">
                    <Gift className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#F4EFE6]">
                      Coffret Laqué Noir & Ruban de Soie{' '}
                      <span className="text-[#E6C994] text-xs font-normal">(Offert)</span>
                    </p>
                    <p className="text-[11px] text-[#9E9589]">
                      Avec carte calligraphiée personnalisée + 2 échantillons offerts
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="w-5 h-5 accent-[#C8A26A] cursor-pointer"
                />
              </label>

              {giftWrap && (
                <input
                  type="text"
                  maxLength={90}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Ajouter un mot manuscrit optionnel (ex: Joyeux anniversaire mon amour...)"
                  className="w-full bg-[#0A0908] border border-[#C8A26A]/20 rounded-xl px-4 py-2 text-xs text-[#F4EFE6] placeholder:text-[#9E9589]/60 focus:outline-none focus:border-[#C8A26A]"
                />
              )}
            </div>

            {/* Dual Conversion CTAs */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="gold-shimmer-btn w-full py-4 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.22em] uppercase flex items-center justify-center gap-2.5 shadow-[0_14px_42px_rgba(200,162,106,0.3)] cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Ajouter à l’Écrin · {formatPrice(activeSize.priceXof, activeSize.priceEur)}
                </span>
              </button>

              <button
                onClick={handleExpressCheckout}
                className="w-full py-3.5 rounded-full bg-[#161412] hover:bg-[#1E1A16] border border-[#1DC4FF]/40 hover:border-[#1DC4FF] text-[#F4EFE6] font-medium text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[#1DC4FF]" />
                <span>
                  Achat Express <span className="text-[#1DC4FF]">Wave</span> /{' '}
                  <span className="text-[#FF6600]">Orange Money</span>
                </span>
              </button>
            </div>

            {/* Trust Strip */}
            <div className="rounded-2xl bg-[#100E0C] border border-[#C8A26A]/14 p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3 text-xs text-[#D6CEC2]/85">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C8A26A] shrink-0" />
                  <span>Livraison Express 2h Dakar & Abidjan</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8A26A] shrink-0" />
                  <span>Authenticité certifiée Lot Grasse</span>
                </div>
              </div>
              <div className="pt-2.5 border-t border-[#C8A26A]/10 flex items-center justify-between flex-wrap gap-2">
                <span className="text-[10.5px] uppercase tracking-wider text-[#9E9589]">
                  Paiement 100% sécurisé :
                </span>
                <PaymentTrustRow compact />
              </div>
            </div>

            {/* Luxury Accordions */}
            <div className="divide-y divide-[#C8A26A]/14 border-y border-[#C8A26A]/14">
              {[
                {
                  id: 'story',
                  title: 'Histoire de la Cuvée & Macération',
                  content: `${product.story} Formulé par ${product.perfumer} avec une macération lente de ${product.macerationDays} jours.`,
                },
                {
                  id: 'shipping',
                  title: 'Livraison VIP 2h & Expédition Internationale',
                  content:
                    'Livraison par coursier Maison Aurel en 2h à Dakar (Almadies, Plateau, Mermoz, Fann) et Abidjan (Cocody, Plateau, Marcory) — offerte dès 100 000 FCFA. Expédition mondiale DHL Express 48h vers l’Europe, l’Afrique Centrale et l’Amérique du Nord.',
                },
                {
                  id: 'guarantee',
                  title: 'Garantie Sillage & Échantillon d’Essai Offert',
                  content:
                    'Chaque flacon 50/100/200 ml est accompagné d’un échantillon 2 ml de la même fragrance : testez sur votre peau avant d’ouvrir le coffret scellé. Échange ou remboursement sous 14 jours.',
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="font-display text-xl text-[#F4EFE6]">{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C8A26A] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-xs sm:text-sm text-[#9E9589] leading-relaxed">
                            {acc.content}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* OLFACTORY PYRAMID & PERFORMANCE TELEMETRY                    */}
        {/* ============================================================ */}
        <section className="mt-24 pt-16 border-t border-[#C8A26A]/15">
          <div className="text-center mb-12">
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#C8A26A]">
              Architecture Moléculaire & Tenue
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFE6] mt-2 font-light">
              Pyramide Olfactive de <span className="italic text-[#E6C994]">{product.name}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {[
              { title: 'Notes de Tête', sub: '0 – 20 min · L’Envolée', notes: product.pyramid.top },
              { title: 'Notes de Cœur', sub: '20 min – 6h · L’Âme', notes: product.pyramid.heart },
              { title: 'Notes de Fond', sub: '6h – 24h · Le Sillage', notes: product.pyramid.base },
            ].map((col) => (
              <div
                key={col.title}
                className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/18 p-6 sm:p-7 space-y-5"
              >
                <div className="border-b border-[#C8A26A]/14 pb-3">
                  <span className="text-[10.5px] font-mono-lux tracking-[0.2em] uppercase text-[#C8A26A]">
                    {col.sub}
                  </span>
                  <h3 className="font-display text-2xl text-[#F4EFE6] mt-1">{col.title}</h3>
                </div>
                <div className="space-y-4">
                  {col.notes.map((n) => (
                    <div key={n.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#F4EFE6]">{n.name}</span>
                        <span className="text-[10.5px] font-mono-lux text-[#C8A26A]">
                          {n.origin}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#221E1A] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${n.intensity}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#8E6E40] to-[#E6C994]"
                        />
                      </div>
                      <p className="text-[11.5px] text-[#9E9589]">{n.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Performance Metrics Bar */}
          <div className="rounded-3xl bg-[#12100E] border border-[#C8A26A]/20 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C8A26A] mb-2">
                <Clock className="w-4 h-4" />
                <span>Tenue sur Peau</span>
              </div>
              <p className="font-display text-3xl text-[#F4EFE6]">{product.performance.hours}</p>
              <div className="h-1.5 bg-[#231F1B] rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#C8A26A] rounded-full"
                  style={{ width: `${product.performance.longevity}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C8A26A] mb-2">
                <Wind className="w-4 h-4" />
                <span>Sillage</span>
              </div>
              <p className="font-display text-2xl text-[#F4EFE6]">{product.performance.sillageLabel}</p>
              <div className="h-1.5 bg-[#231F1B] rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#E6C994] rounded-full"
                  style={{ width: `${product.performance.sillage}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C8A26A] mb-2">
                <Flame className="w-4 h-4" />
                <span>Moment Idéal</span>
              </div>
              <p className="text-sm text-[#F4EFE6]/90 leading-relaxed">
                {product.performance.bestMoment}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C8A26A] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Saisonnalité</span>
              </div>
              <p className="text-sm text-[#F4EFE6]/90 leading-relaxed">
                {product.performance.season}
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* VERIFIED CUSTOMER REVIEWS                                    */}
        {/* ============================================================ */}
        <section id="avis-clients" className="mt-24 pt-16 border-t border-[#C8A26A]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] tracking-[0.28em] uppercase text-[#C8A26A]">
                Avis Vérifiés
              </span>
              <h2 className="font-display text-4xl text-[#F4EFE6] mt-1 font-light">
                L’avis de nos clients sur{' '}
                <span className="italic text-[#E6C994]">{product.name}</span>
              </h2>
            </div>

            <button
              onClick={() => setShowReviewForm((v) => !v)}
              className="px-6 py-2.5 rounded-full border border-[#C8A26A]/40 text-xs tracking-[0.18em] uppercase text-[#E6C994] hover:bg-[#1B1714] transition-colors cursor-pointer self-start sm:self-auto"
            >
              {showReviewForm ? 'Fermer' : '+ Laisser un avis'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleSubmitReview}
              className="mb-8 p-6 rounded-2xl bg-[#141210] border border-[#C8A26A]/25 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <input
                type="text"
                required
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder="Votre nom (ex: Moussa Ndiaye)"
                className="bg-[#0A0908] border border-[#C8A26A]/22 rounded-xl px-4 py-2.5 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#E6C994]"
              />
              <input
                type="text"
                value={reviewCity}
                onChange={(e) => setReviewCity(e.target.value)}
                placeholder="Ville (ex: Dakar, Abidjan, Paris)"
                className="bg-[#0A0908] border border-[#C8A26A]/22 rounded-xl px-4 py-2.5 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#E6C994]"
              />
              <textarea
                required
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Partagez votre ressenti sur le sillage, la tenue et la livraison..."
                className="sm:col-span-2 bg-[#0A0908] border border-[#C8A26A]/22 rounded-xl px-4 py-3 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#E6C994]"
              />
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase cursor-pointer"
                >
                  Publier mon avis
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {localReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-[#110F0D] border border-[#C8A26A]/15 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C8A26A] text-[#C8A26A]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#9E9589]">{rev.date}</span>
                </div>
                <h4 className="font-display text-2xl text-[#F4EFE6]">{rev.title}</h4>
                <p className="text-sm text-[#D6CEC2]/85 leading-relaxed">{rev.comment}</p>
                <div className="pt-3 border-t border-[#C8A26A]/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#F4EFE6] font-medium">{rev.author}</span>
                    <span className="text-[#9E9589]"> · {rev.city}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10.5px] text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Achat vérifié ({rev.paymentUsed})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* CROSS-SELL RELATED FRAGRANCES                                */}
        {/* ============================================================ */}
        <section className="mt-24 pt-16 border-t border-[#C8A26A]/15">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[11px] tracking-[0.28em] uppercase text-[#C8A26A]">
                Prolongez le Voyage
              </span>
              <h2 className="font-display text-4xl text-[#F4EFE6] mt-1 font-light">
                Vous aimerez <span className="italic text-[#E6C994]">également</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {related.map((item, idx) => (
              <ProductCard key={item.id} fragrance={item} index={idx} />
            ))}
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] bg-black/94 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full border border-[#C8A26A]/35 text-[#F4EFE6]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[88vh] max-w-[92vw] rounded-2xl border border-[#C8A26A]/30 shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Luxury Bottom Bar on Scroll (Safe-Area & Mobile Wave/OM Express Ready) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 inset-x-0 z-40 bg-[#0D0B0A]/96 backdrop-blur-xl border-t border-[#C8A26A]/28 px-3.5 sm:px-4 pt-3 safe-bottom no-print"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2.5 sm:gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-10 h-12 object-cover rounded-lg border border-[#C8A26A]/25 hidden sm:block"
                />
                <div className="min-w-0">
                  <p className="font-display text-lg sm:text-xl text-[#F4EFE6] truncate leading-none">
                    {product.name}
                  </p>
                  <p className="text-[11px] sm:text-xs font-mono-lux text-[#C8A26A] mt-0.5 truncate">
                    <span className="hidden sm:inline">{activeSize.ml} · </span>
                    {formatPrice(activeSize.priceXof, activeSize.priceEur)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleAddToCart}
                  className="gold-shimmer-btn px-4 sm:px-6 py-2.5 rounded-full bg-[#C8A26A] text-[#0A0908] font-semibold text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase cursor-pointer"
                >
                  Ajouter
                </button>
                <button
                  onClick={handleExpressCheckout}
                  className="inline-flex items-center gap-1 px-3.5 sm:px-5 py-2.5 rounded-full border border-[#1DC4FF]/55 bg-[#1DC4FF]/10 text-[#1DC4FF] hover:bg-[#1DC4FF]/18 text-[11px] sm:text-xs font-medium uppercase tracking-wider cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Wave / OM</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
