import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShoppingBag, Check, PenTool } from 'lucide-react';
import { FRAGRANCES } from '../data/fragrances';
import { EngravingFont, useStore } from '../context/StoreContext';

const ENGRAVABLE_PRODUCTS = FRAGRANCES.filter((f) => f.engravable);

export const EngravingAtelier: React.FC = () => {
  const [selectedId, setSelectedId] = useState(ENGRAVABLE_PRODUCTS[0].id);
  const [customText, setCustomText] = useState('A. DIALLO');
  const [fontStyle, setFontStyle] = useState<EngravingFont>('serif');
  const [finish, setFinish] = useState<'gold' | 'noir'>('gold');
  const { formatPrice, addToCart } = useStore();

  const selectedProduct =
    ENGRAVABLE_PRODUCTS.find((p) => p.id === selectedId) || ENGRAVABLE_PRODUCTS[0];
  const signatureSize = selectedProduct.sizes[1] || selectedProduct.sizes[0];

  const handleAddEngraved = () => {
    addToCart({
      productId: selectedProduct.id,
      slug: selectedProduct.slug,
      name: selectedProduct.name,
      image: selectedProduct.image,
      sizeMl: signatureSize.ml,
      priceXof: signatureSize.priceXof,
      priceEur: signatureSize.priceEur,
      quantity: 1,
      engravingText: customText.trim() || undefined,
      engravingFont: fontStyle,
      giftWrap: true,
    });
  };

  return (
    <section
      id="atelier-gravure"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-y border-[#C8A26A]/14 bg-gradient-to-b from-[#0A0908] via-[#100D0B] to-[#0A0908] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Live Photographic Bottle Preview with Real-Time Engraving */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative max-w-[460px] mx-auto rounded-3xl overflow-hidden border border-[#C8A26A]/28 shadow-[0_30px_100px_rgba(0,0,0,0.85)] bg-[#0A0908]">
              {/* Real Studio Clean-Label Photograph */}
              <img
                src="/images/bottle-engraving-blank.jpg"
                alt="Aperçu gravure sur flacon Maison Aurel"
                className="w-full aspect-[3/4] object-cover select-none"
              />

              {/* Exact overlay positioned directly inside the physical linen label of bottle-engraving-blank.jpg */}
              <div
                className="absolute flex flex-col items-center justify-between text-center px-1 sm:px-2.5 py-2 sm:py-3 pointer-events-none select-none"
                style={{
                  left: '37.5%',
                  right: '37%',
                  top: '45%',
                  bottom: '33.5%',
                }}
              >
                <span className="text-[5.5px] sm:text-[8.5px] tracking-[0.2em] sm:tracking-[0.28em] uppercase text-[#4B3C2B]/85 font-medium">
                  MAISON AUREL
                </span>

                <div className="my-auto space-y-0.5 sm:space-y-1 w-full">
                  <p className="font-display text-[10.5px] sm:text-lg font-semibold tracking-[0.05em] sm:tracking-[0.08em] text-[#2D2218] uppercase leading-tight">
                    {selectedProduct.name}
                  </p>
                  <div className="w-6 sm:w-8 h-[1px] bg-[#9E7E4C]/65 mx-auto" />
                  <p className="text-[5px] sm:text-[7.5px] tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#5C4934]">
                    {selectedProduct.concentration}
                  </p>
                </div>

                {/* Live Personalized Foil Engraving Line */}
                <div className="w-full pt-0.5 sm:pt-1 border-t border-[#9E7E4C]/35">
                  <span className="text-[4.8px] sm:text-[6px] tracking-[0.16em] sm:tracking-[0.24em] uppercase text-[#6D5333] block mb-0.5">
                    ÉDITION PRIVÉE
                  </span>
                  <p
                    className={`w-full overflow-hidden text-ellipsis whitespace-nowrap transition-all duration-300 ${
                      fontStyle === 'script'
                        ? 'font-display italic text-[9.5px] sm:text-[15px] tracking-normal font-medium'
                        : 'font-display uppercase text-[8px] sm:text-[12px] tracking-[0.06em] sm:tracking-[0.16em] font-bold'
                    } ${finish === 'gold' ? 'engraved-foil' : 'text-[#1D150E]'}`}
                  >
                    {customText.trim() || 'VOTRE NOM'}
                  </p>
                </div>
              </div>

              {/* Live Badge */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-[#0A0908]/82 backdrop-blur-md border border-[#C8A26A]/40 inline-flex items-center gap-1.5 text-[10.5px] tracking-[0.18em] uppercase text-[#E6C994]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E6C994] animate-pulse" />
                Aperçu Gravure en Direct
              </div>

              <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-[#0A0908]/82 backdrop-blur-md border border-[#C8A26A]/30 text-[10.5px] font-mono-lux text-[#E6C994]">
                GRAVURE OFFERTE (0 FCFA)
              </div>
            </div>
          </motion.div>

          {/* Right: Bespoke Personalization Controls */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-[#C8A26A]">
                <PenTool className="w-3.5 h-3.5" />
                L’Atelier de Personnalisation
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFE6] mt-2 leading-tight font-light">
                Gravez votre flacon à la{' '}
                <span className="italic text-[#E6C994]">feuille d’or</span>
              </h2>
              <p className="text-sm text-[#9E9589] mt-3 leading-relaxed">
                Offrez un présent absolument unique ou signez votre propre flacon. Nos artisans gravent vos initiales, un prénom ou une date mémorable avant l’expédition — gracieusement offert sur chaque flacon.
              </p>
            </div>

            {/* Step 1: Choose Fragrance */}
            <div>
              <label className="text-[11px] tracking-[0.22em] uppercase text-[#C8A26A] block mb-2.5">
                1. Choisissez votre Création (100 ml)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ENGRAVABLE_PRODUCTS.map((p) => {
                  const active = p.id === selectedId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedId(p.id)}
                      className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#C8A26A]/15 border-[#C8A26A] text-[#F4EFE6]'
                          : 'bg-[#141210] border-[#C8A26A]/14 text-[#9E9589] hover:border-[#C8A26A]/38'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-base truncate text-[#F4EFE6]">
                          {p.name}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 text-[#E6C994] shrink-0" />}
                      </div>
                      <span className="text-[10.5px] font-mono-lux text-[#C8A26A] block mt-0.5">
                        {formatPrice((p.sizes[1] || p.sizes[0]).priceXof, (p.sizes[1] || p.sizes[0]).priceEur)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Custom Text Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="atelier-engraving-input"
                  className="text-[11px] tracking-[0.22em] uppercase text-[#C8A26A]"
                >
                  2. Votre Inscription Sur-Mesure
                </label>
                <span className="text-[11px] font-mono-lux text-[#9E9589]">
                  {customText.length} / 16 caractères
                </span>
              </div>
              <input
                id="atelier-engraving-input"
                type="text"
                maxLength={16}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Ex : A. DIALLO, MARIAMA, 28.11.26..."
                className="w-full bg-[#141210] border border-[#C8A26A]/30 focus:border-[#E6C994] rounded-2xl px-5 py-3.5 font-display text-2xl tracking-[0.14em] text-[#F4EFE6] placeholder:text-[#9E9589]/50 focus:outline-none transition-colors"
              />
            </div>

            {/* Step 3: Typography & Finish */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#9E9589] block mb-2">
                  Style d’écriture
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setFontStyle('serif')}
                    className={`py-2.5 px-3 rounded-xl border text-xs transition-all cursor-pointer ${
                      fontStyle === 'serif'
                        ? 'bg-[#C8A26A]/18 border-[#C8A26A] text-[#E6C994]'
                        : 'bg-[#141210] border-[#C8A26A]/15 text-[#9E9589]'
                    }`}
                  >
                    <span className="font-display tracking-[0.16em] uppercase block">CLASSIQUE</span>
                  </button>
                  <button
                    onClick={() => setFontStyle('script')}
                    className={`py-2.5 px-3 rounded-xl border text-xs transition-all cursor-pointer ${
                      fontStyle === 'script'
                        ? 'bg-[#C8A26A]/18 border-[#C8A26A] text-[#E6C994]'
                        : 'bg-[#141210] border-[#C8A26A]/15 text-[#9E9589]'
                    }`}
                  >
                    <span className="font-display italic text-base block leading-none">Calligraphie</span>
                  </button>
                </div>
              </div>

              <div>
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#9E9589] block mb-2">
                  Finition Atelier
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setFinish('gold')}
                    className={`py-2.5 px-3 rounded-xl border text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      finish === 'gold'
                        ? 'bg-[#C8A26A]/18 border-[#C8A26A] text-[#E6C994]'
                        : 'bg-[#141210] border-[#C8A26A]/15 text-[#9E9589]'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-gradient-to-tr from-[#9B753D] to-[#FFF0C8]" />
                    <span>Or 24K</span>
                  </button>
                  <button
                    onClick={() => setFinish('noir')}
                    className={`py-2.5 px-3 rounded-xl border text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      finish === 'noir'
                        ? 'bg-[#C8A26A]/18 border-[#C8A26A] text-[#E6C994]'
                        : 'bg-[#141210] border-[#C8A26A]/15 text-[#9E9589]'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-[#1C1612] border border-[#C8A26A]/40" />
                    <span>Obsidienne</span>
                  </button>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={handleAddEngraved}
                className="gold-shimmer-btn w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.22em] uppercase inline-flex items-center justify-center gap-2.5 shadow-[0_12px_40px_rgba(200,162,106,0.28)] cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Commander ce Flacon Gravé ·{' '}
                  {formatPrice(signatureSize.priceXof, signatureSize.priceEur)}
                </span>
              </button>
              <p className="text-[11px] text-[#9E9589] mt-3 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A26A]" />
                Coffret cadeau laqué noir & ruban de soie inclus sans supplément.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
