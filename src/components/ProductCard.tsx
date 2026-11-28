import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Sparkles, Star, Plus } from 'lucide-react';
import { Fragrance } from '../data/fragrances';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  fragrance: Fragrance;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ fragrance, index = 0 }) => {
  const { formatPrice, wishlist, toggleWishlist, setQuickViewProduct, addToCart } = useStore();
  const isWished = wishlist.includes(fragrance.id);
  const defaultSize = fragrance.sizes[1] || fragrance.sizes[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: fragrance.id,
      slug: fragrance.slug,
      name: fragrance.name,
      image: fragrance.image,
      sizeMl: defaultSize.ml,
      priceXof: defaultSize.priceXof,
      priceEur: defaultSize.priceEur,
      quantity: 1,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-xl sm:rounded-2xl bg-[#110F0D] border border-[#C8A26A]/14 hover:border-[#C8A26A]/42 transition-all duration-500 overflow-hidden"
    >
      {/* Dynamic Fragrance Aura Glow on Hover */}
      <div
        className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at 50% 20%, ${fragrance.accentGlow}, transparent 65%)`,
        }}
      />

      {/* Image Gallery Stage */}
      <Link
        to={`/produit/${fragrance.slug}`}
        className="relative aspect-[3/4] overflow-hidden bg-[#0A0908] block"
      >
        <img
          src={fragrance.image}
          alt={fragrance.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />

        {/* Soft bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-[#110F0D] via-[#110F0D]/40 to-transparent pointer-events-none" />

        {/* Top Badges & Wishlist */}
        <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-start justify-between gap-1.5 z-10">
          {fragrance.badge ? (
            <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#0A0908]/80 backdrop-blur-md border border-[#C8A26A]/35 text-[8.5px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#E6C994] max-w-[72%] truncate">
              <Sparkles className="w-2.5 h-2.5 shrink-0 hidden sm:inline" />
              <span className="truncate">{fragrance.badge}</span>
            </span>
          ) : (
            <span />
          )}

          <div className="flex flex-col gap-1.5 shrink-0">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(fragrance.id);
              }}
              aria-label="Ajouter aux favoris"
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
                isWished
                  ? 'bg-[#C8A26A] border-[#C8A26A] text-[#0A0908]'
                  : 'bg-[#0A0908]/75 border-[#C8A26A]/25 text-[#F4EFE6] hover:border-[#E6C994]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWished ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQuickViewProduct(fragrance);
              }}
              aria-label="Aperçu rapide"
              className="hidden sm:flex w-8 h-8 rounded-full bg-[#0A0908]/70 backdrop-blur-md border border-[#C8A26A]/25 text-[#F4EFE6] hover:border-[#E6C994] hover:text-[#E6C994] items-center justify-center transition-all cursor-pointer opacity-0 group-hover:opacity-100"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Desktop Hover Quick-Add Drawer Slide Up */}
        <div className="hidden sm:block absolute inset-x-3.5 bottom-3.5 z-10 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350">
          <button
            onClick={handleQuickAdd}
            className="gold-shimmer-btn w-full py-2.5 rounded-full bg-[#0A0908]/90 backdrop-blur-md border border-[#C8A26A]/55 text-[#E6C994] hover:bg-[#C8A26A] hover:text-[#0A0908] text-[10.5px] font-semibold tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Ajout rapide · {defaultSize.ml}</span>
          </button>
        </div>
      </Link>

      {/* Editorial Metadata */}
      <div className="relative z-10 p-3 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[9px] sm:text-[10.5px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#9E9589] mb-1">
            <span className="truncate">{fragrance.family}</span>
            <span className="inline-flex items-center gap-0.5 sm:gap-1 text-[#E6C994] shrink-0">
              <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#C8A26A] text-[#C8A26A]" />
              {fragrance.rating.toFixed(1)}
            </span>
          </div>

          <Link to={`/produit/${fragrance.slug}`}>
            <h3 className="font-display text-lg sm:text-2xl text-[#F4EFE6] group-hover:text-[#E6C994] transition-colors leading-tight truncate">
              {fragrance.name}
            </h3>
          </Link>

          <p className="text-[10px] sm:text-[11px] font-mono-lux text-[#C8A26A]/85 mt-0.5 truncate">
            {fragrance.concentrationPct}% · {fragrance.performance.hours}
          </p>

          <p className="hidden sm:line-clamp-2 text-xs text-[#9E9589] mt-2.5 leading-relaxed">
            {fragrance.tagline}
          </p>
        </div>

        {/* Price & Touch Quick-Add Footer */}
        <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3.5 border-t border-[#C8A26A]/12 flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#9E9589] block leading-none mb-0.5">
              Dès
            </span>
            <span className="font-mono-lux text-[12px] sm:text-base text-[#F4EFE6] font-medium truncate block">
              {formatPrice(fragrance.sizes[0].priceXof, fragrance.sizes[0].priceEur)}
            </span>
          </div>

          {/* Mobile 1-Tap Quick Add Button (always visible on touchscreens) */}
          <button
            onClick={handleQuickAdd}
            aria-label={`Ajouter ${fragrance.name} au panier`}
            className="sm:hidden w-8 h-8 rounded-full bg-[#C8A26A] text-[#0A0908] flex items-center justify-center shrink-0 active:scale-95 transition-transform shadow-md"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Desktop Discover Link */}
          <Link
            to={`/produit/${fragrance.slug}`}
            className="hidden sm:inline-block text-[10.5px] tracking-[0.18em] uppercase text-[#C8A26A] hover:text-[#F4EFE6] transition-colors border-b border-[#C8A26A]/35 hover:border-[#F4EFE6] pb-0.5 shrink-0"
          >
            Découvrir
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
