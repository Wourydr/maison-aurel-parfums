import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  Gift,
  Truck,
  ArrowRight,
  Tag,
  Check,
  ShoppingBag,
} from 'lucide-react';
import {
  useStore,
  FREE_SHIPPING_THRESHOLD_XOF,
  FREE_SHIPPING_THRESHOLD_EUR,
} from '../context/StoreContext';
import { FRAGRANCES } from '../data/fragrances';
import { PaymentTrustRow } from './PaymentBadges';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    currency,
    formatPrice,
    cartSubtotalXof,
    cartSubtotalEur,
    updateQuantity,
    removeFromCart,
    addToCart,
    promoCode,
    promoDiscountPct,
    applyPromoCode,
    clearPromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const navigate = useNavigate();

  const threshold = currency === 'XOF' ? FREE_SHIPPING_THRESHOLD_XOF : FREE_SHIPPING_THRESHOLD_EUR;
  const currentSubtotal = currency === 'XOF' ? cartSubtotalXof : cartSubtotalEur;
  const progress = Math.min(100, (currentSubtotal / threshold) * 100);
  const remainingXof = Math.max(0, FREE_SHIPPING_THRESHOLD_XOF - cartSubtotalXof);
  const remainingEur = Math.max(0, FREE_SHIPPING_THRESHOLD_EUR - cartSubtotalEur);

  const discountXof = Math.round((cartSubtotalXof * promoDiscountPct) / 100);
  const discountEur = Math.round((cartSubtotalEur * promoDiscountPct) / 100);
  const netXof = cartSubtotalXof - discountXof;
  const netEur = cartSubtotalEur - discountEur;

  const discoveryBox = FRAGRANCES.find((f) => f.id === 'ecrin-decouverte');
  const hasDiscoveryInCart = cart.some((item) => item.productId === 'ecrin-decouverte');

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.ok) setCodeInput('');
  };

  const goCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[75] bg-black/72 backdrop-blur-sm no-print"
          />

          {/* Slide-over Panel (Full dvh & safe-area ready for mobile Safari/Chrome) */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="fixed top-0 right-0 h-[100dvh] z-[76] w-full max-w-[460px] bg-[#0D0B0A] border-l border-[#C8A26A]/22 flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.9)] safe-top no-print"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#C8A26A]/15 flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl tracking-[0.14em] text-[#F4EFE6]">
                  VOTRE ÉCRIN
                </h2>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#9E9589] mt-0.5">
                  2 échantillons haute parfumerie offerts
                </p>
              </div>
              <button
                onClick={closeCart}
                aria-label="Fermer le panier"
                className="p-2 rounded-full border border-[#C8A26A]/20 text-[#9E9589] hover:text-[#F4EFE6] hover:border-[#C8A26A]/50 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Express Shipping Progress */}
            <div className="px-6 py-3.5 bg-[#141210] border-b border-[#C8A26A]/12">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="inline-flex items-center gap-1.5 text-[#F4EFE6]/90">
                  <Truck className="w-3.5 h-3.5 text-[#C8A26A]" />
                  {remainingXof === 0 ? (
                    <span className="text-[#E6C994] font-medium">
                      Livraison Express VIP offerte débloquée !
                    </span>
                  ) : (
                    <span>
                      Plus que{' '}
                      <strong className="text-[#E6C994] font-mono-lux">
                        {formatPrice(remainingXof, remainingEur)}
                      </strong>{' '}
                      pour la livraison VIP offerte
                    </span>
                  )}
                </span>
                <span className="text-[10.5px] font-mono-lux text-[#C8A26A]">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#24201C] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#8E6E40] via-[#E6C994] to-[#C8A26A]"
                />
              </div>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full border border-[#C8A26A]/25 bg-[#161311] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#C8A26A]/70" />
                  </div>
                  <h3 className="font-display text-2xl text-[#F4EFE6] mb-2">
                    Votre écrin est vide
                  </h3>
                  <p className="text-sm text-[#9E9589] max-w-xs mb-6 leading-relaxed">
                    Explorez nos extraits de parfum macérés 90 jours et personnalisez votre flacon avec une gravure dorée offerte.
                  </p>
                  <button
                    onClick={() => {
                      closeCart();
                      navigate('/collection');
                    }}
                    className="gold-shimmer-btn px-7 py-3 rounded-full bg-[#C8A26A] text-[#0A0908] text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer"
                  >
                    Explorer la Collection
                  </button>
                </div>
              ) : (
                <>
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-4 p-3.5 rounded-2xl bg-[#141210] border border-[#C8A26A]/14"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-24 object-cover rounded-xl border border-[#C8A26A]/18 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display text-xl text-[#F4EFE6] leading-tight truncate">
                                {item.name}
                              </h4>
                              <button
                                onClick={() => removeFromCart(item.key)}
                                aria-label="Retirer"
                                className="text-[#9E9589] hover:text-rose-400 transition-colors p-0.5 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-xs text-[#9E9589] mt-0.5">{item.sizeMl}</p>

                            {item.engravingText && (
                              <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#C8A26A]/12 border border-[#C8A26A]/30 text-[10.5px] text-[#E6C994]">
                                <Sparkles className="w-2.5 h-2.5" />
                                <span>Gravure : « {item.engravingText} »</span>
                              </div>
                            )}

                            {item.giftWrap && (
                              <div className="mt-1 flex items-center gap-1 text-[10.5px] text-[#C8A26A]/85">
                                <Gift className="w-3 h-3" />
                                <span>Coffret Laqué & Ruban de Soie offert</span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center rounded-full border border-[#C8A26A]/22 bg-[#0D0B0A]">
                              <button
                                onClick={() => updateQuantity(item.key, -1)}
                                className="p-1.5 text-[#9E9589] hover:text-[#F4EFE6] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-mono-lux text-[#F4EFE6]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.key, 1)}
                                className="p-1.5 text-[#9E9589] hover:text-[#F4EFE6] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-mono-lux text-sm text-[#E6C994] font-medium">
                              {formatPrice(
                                item.priceXof * item.quantity,
                                item.priceEur * item.quantity
                              )}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Luxury One-Click Upsell */}
                  {discoveryBox && !hasDiscoveryInCart && (
                    <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#1C1814] to-[#12100E] border border-[#C8A26A]/25">
                      <div className="flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-[#C8A26A] mb-2">
                        <Sparkles className="w-3 h-3" />
                        <span>Complétez votre commande</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <img
                          src={discoveryBox.image}
                          alt={discoveryBox.name}
                          className="w-14 h-16 object-cover rounded-lg border border-[#C8A26A]/20"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-base text-[#F4EFE6] leading-snug">
                            {discoveryBox.name}
                          </p>
                          <p className="text-[11px] text-[#9E9589]">
                            5 × 10 ml Extraits · Idéal cadeau
                          </p>
                          <p className="text-xs font-mono-lux text-[#E6C994] mt-0.5">
                            {formatPrice(
                              discoveryBox.sizes[0].priceXof,
                              discoveryBox.sizes[0].priceEur
                            )}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            addToCart({
                              productId: discoveryBox.id,
                              slug: discoveryBox.slug,
                              name: discoveryBox.name,
                              image: discoveryBox.image,
                              sizeMl: discoveryBox.sizes[0].ml,
                              priceXof: discoveryBox.sizes[0].priceXof,
                              priceEur: discoveryBox.sizes[0].priceEur,
                              quantity: 1,
                            })
                          }
                          className="px-3 py-1.5 rounded-full border border-[#C8A26A]/45 text-[11px] uppercase tracking-wider text-[#E6C994] hover:bg-[#C8A26A] hover:text-[#0A0908] transition-all cursor-pointer shrink-0"
                        >
                          + Ajouter
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Promo Code Box */}
                  <div className="pt-2">
                    {promoCode ? (
                      <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-950/35 border border-emerald-500/30 text-xs">
                        <span className="inline-flex items-center gap-2 text-emerald-300">
                          <Check className="w-3.5 h-3.5" />
                          Code <strong className="font-mono-lux">{promoCode}</strong> (-{promoDiscountPct}%)
                        </span>
                        <button
                          onClick={clearPromoCode}
                          className="text-[#9E9589] hover:text-white underline text-[11px] cursor-pointer"
                        >
                          Retirer
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyPromo} className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-3.5 h-3.5 text-[#9E9589] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={codeInput}
                            onChange={(e) => setCodeInput(e.target.value)}
                            placeholder="Code privilège (ex: AUREL10)"
                            className="w-full bg-[#141210] border border-[#C8A26A]/20 rounded-xl pl-9 pr-3 py-2 text-xs text-[#F4EFE6] placeholder:text-[#9E9589]/70 focus:outline-none focus:border-[#C8A26A]"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#1D1916] border border-[#C8A26A]/30 text-xs uppercase tracking-wider text-[#E6C994] hover:bg-[#C8A26A] hover:text-[#0A0908] transition-all cursor-pointer"
                        >
                          Appliquer
                        </button>
                      </form>
                    )}
                    {promoFeedback && !promoCode && (
                      <p
                        className={`text-[11px] mt-1.5 ${
                          promoFeedback.ok ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {promoFeedback.message}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {cart.length > 0 && (
              <div className="p-5 sm:p-6 safe-bottom border-t border-[#C8A26A]/16 bg-[#110F0D] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#9E9589]">
                    <span>Sous-total</span>
                    <span className="font-mono-lux text-[#F4EFE6]">
                      {formatPrice(cartSubtotalXof, cartSubtotalEur)}
                    </span>
                  </div>
                  {promoDiscountPct > 0 && (
                    <div className="flex justify-between text-emerald-400 text-xs">
                      <span>Remise {promoCode} (-{promoDiscountPct}%)</span>
                      <span className="font-mono-lux">
                        - {formatPrice(discountXof, discountEur)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#9E9589] text-xs">
                    <span>Livraison Express VIP</span>
                    <span className="text-[#E6C994]">
                      {remainingXof === 0 ? 'Offerte' : 'Calculée au paiement'}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2.5 border-t border-[#C8A26A]/14">
                    <span className="font-display text-xl text-[#F4EFE6]">Total estimé</span>
                    <span className="font-mono-lux text-lg text-[#E6C994] font-semibold">
                      {formatPrice(netXof, netEur)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={goCheckout}
                  className="gold-shimmer-btn w-full py-4 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.22em] uppercase flex items-center justify-center gap-2.5 shadow-[0_10px_32px_rgba(200,162,106,0.28)] cursor-pointer"
                >
                  <span>Paiement Sécurisé</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex flex-col items-center gap-1.5 pt-1">
                  <PaymentTrustRow compact />
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
