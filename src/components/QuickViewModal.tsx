import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Sparkles, ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, formatPrice, addToCart } = useStore();
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSizeIdx(quickViewProduct.sizes.length > 1 ? 1 : 0);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;
  const activeSize = quickViewProduct.sizes[selectedSizeIdx] || quickViewProduct.sizes[0];

  const handleAdd = () => {
    addToCart({
      productId: quickViewProduct.id,
      slug: quickViewProduct.slug,
      name: quickViewProduct.name,
      image: quickViewProduct.image,
      sizeMl: activeSize.ml,
      priceXof: activeSize.priceXof,
      priceEur: activeSize.priceEur,
      quantity: 1,
    });
    setQuickViewProduct(null);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 z-[82] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 no-print"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-3xl bg-[#110F0D] border border-[#C8A26A]/28 shadow-[0_30px_100px_rgba(0,0,0,0.9)] grid grid-cols-1 md:grid-cols-12"
        >
          <button
            onClick={() => setQuickViewProduct(null)}
            aria-label="Fermer l'aperçu"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#0A0908]/80 border border-[#C8A26A]/30 text-[#F4EFE6] hover:text-[#E6C994] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Image Side */}
          <div className="md:col-span-5 relative bg-[#0A0908] min-h-[280px]">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-[#0A0908]/80 backdrop-blur-md border border-[#C8A26A]/25 flex items-center justify-between text-[10.5px] font-mono-lux text-[#E6C994]">
              <span>{quickViewProduct.batchNumber}</span>
              <span>{quickViewProduct.concentrationPct}%</span>
            </div>
          </div>

          {/* Info Side */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-[10.5px] tracking-[0.25em] uppercase text-[#C8A26A]">
                {quickViewProduct.family} · {quickViewProduct.concentration}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFE6] mt-1">
                {quickViewProduct.name}
              </h3>
              <p className="text-sm text-[#9E9589] mt-2 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Key Olfactory Highlights */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  ...quickViewProduct.pyramid.top.slice(0, 1),
                  ...quickViewProduct.pyramid.heart.slice(0, 2),
                  ...quickViewProduct.pyramid.base.slice(0, 1),
                ].map((note) => (
                  <span
                    key={note.name}
                    className="px-2.5 py-1 rounded-full bg-[#1B1714] border border-[#C8A26A]/20 text-[11px] text-[#E6C994]/90"
                  >
                    {note.name}
                  </span>
                ))}
              </div>

              {/* Size Picker */}
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E9589] mb-2">
                  Choisir le format
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {quickViewProduct.sizes.map((sz, idx) => (
                    <button
                      key={sz.ml}
                      onClick={() => setSelectedSizeIdx(idx)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedSizeIdx === idx
                          ? 'bg-[#C8A26A]/15 border-[#C8A26A] text-[#F4EFE6]'
                          : 'bg-[#161412] border-[#C8A26A]/16 text-[#9E9589] hover:border-[#C8A26A]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#F4EFE6]">{sz.ml}</span>
                        {selectedSizeIdx === idx && <Check className="w-3.5 h-3.5 text-[#E6C994]" />}
                      </div>
                      <span className="text-[11px] font-mono-lux text-[#E6C994] block mt-1">
                        {formatPrice(sz.priceXof, sz.priceEur)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#C8A26A]/14 space-y-3">
              <button
                onClick={handleAdd}
                className="gold-shimmer-btn w-full py-3.5 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Ajouter à l’Écrin · {formatPrice(activeSize.priceXof, activeSize.priceEur)}
                </span>
              </button>

              <Link
                to={`/produit/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="w-full py-2.5 rounded-full border border-[#C8A26A]/28 text-xs tracking-[0.18em] uppercase text-[#E6C994] hover:bg-[#1C1814] flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Personnaliser (Gravure & Pyramide complète)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
