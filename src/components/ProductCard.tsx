import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Sparkles, Star } from 'lucide-react';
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
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.08, 0.35), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-2xl bg-[#110F0D] border border-[#C8A26A]/14 hover:border-[#C8A26A]/42 transition-all duration-500 overflow-hidden"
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
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#110F0D] via-[#110F0D]/40 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2 z-10">
          {fragrance.badge ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0A0908]/78 backdrop-blur-md border border-[#C8A26A]/35 text-[10px] tracking-[0.18em] uppercase text-[#E6C994]">
              <Sparkles className="w-2.5 h-2.5" />
              {fragrance.badge}
            </span>
          ) : (
            <span />
          )}

          {/* Action Icons */}
          <div className="flex flex-col gap-1.5">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(fragrance.id);
              }}
              aria-label="Ajouter aux favoris"
              className={`w-8 h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
                isWished
                  ? 'bg-[#C8A26A] border-[#C8A26A] text-[#0A0908]'
                  : 'bg-[#0A0908]/70 border-[#C8A26A]/25 text-[#F4EFE6] hover:border-[#E6C994]'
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
              className="w-8 h-8 rounded-full bg-[#0A0908]/70 backdrop-blur-md border border-[#C8A26A]/25 text-[#F4EFE6] hover:border-[#E6C994] hover:text-[#E6C994] flex items-center justify-center transition-all cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Hover Quick-Add Drawer Slide Up */}
        <div className="absolute inset-x-3.5 bottom-3.5 z-10 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350">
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
      <div className="relative z-10 p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[10.5px] tracking-[0.18em] uppercase text-[#9E9589] mb-1.5">
            <span>{fragrance.family}</span>
            <span className="inline-flex items-center gap-1 text-[#E6C994]">
              <Star className="w-3 h-3 fill-[#C8A26A] text-[#C8A26A]" />
              {fragrance.rating.toFixed(1)}
            </span>
          </div>

          <Link to={`/produit/${fragrance.slug}`}>
            <h3 className="font-display text-2xl text-[#F4EFE6] group-hover:text-[#E6C994] transition-colors leading-tight">
              {fragrance.name}
            </h3>
          </Link>

          <p className="text-[11px] font-mono-lux text-[#C8A26A]/85 mt-0.5">
            {fragrance.subtitle} · Tenue {fragrance.performance.hours}
          </p>

          <p className="text-xs text-[#9E9589] mt-2.5 line-clamp-2 leading-relaxed">
            {fragrance.tagline}
          </p>
        </div>

        {/* Price & Key Notes Footer */}
        <div className="mt-4 pt-3.5 border-t border-[#C8A26A]/12 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#9E9589] block">
              À partir de
            </span>
            <span className="font-mono-lux text-sm sm:text-base text-[#F4EFE6] font-medium">
              {formatPrice(fragrance.sizes[0].priceXof, fragrance.sizes[0].priceEur)}
            </span>
          </div>

          <Link
            to={`/produit/${fragrance.slug}`}
            className="text-[10.5px] tracking-[0.18em] uppercase text-[#C8A26A] hover:text-[#F4EFE6] transition-colors border-b border-[#C8A26A]/35 hover:border-[#F4EFE6] pb-0.5"
          >
            Découvrir
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
