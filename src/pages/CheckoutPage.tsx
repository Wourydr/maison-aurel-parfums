import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  Truck,
  Store,
  Plane,
  Check,
  Sparkles,
  QrCode,
  Smartphone,
  CreditCard,
  Banknote,
  Printer,
  ArrowRight,
  Clock,
  Tag,
  PackageCheck,
  PenTool,
  MapPin,
  ShoppingBag,
  ChevronDown,
} from 'lucide-react';
import {
  useStore,
  PaymentMethodId,
  OrderRecord,
  FREE_SHIPPING_THRESHOLD_XOF,
} from '../context/StoreContext';
import { WaveLogo, OrangeMoneyLogo, CardBadge } from '../components/PaymentBadges';

const COUNTRIES = [
  { code: 'SN', name: 'Sénégal', dial: '+221', defaultCity: 'Dakar — Almadies', omUssd: '#144#391#' },
  { code: 'CI', name: 'Côte d’Ivoire', dial: '+225', defaultCity: 'Abidjan — Cocody', omUssd: '#144*82#' },
  { code: 'ML', name: 'Mali', dial: '+223', defaultCity: 'Bamako — ACI 2000', omUssd: '#144#77#' },
  { code: 'BF', name: 'Burkina Faso', dial: '+226', defaultCity: 'Ouagadougou — Ouaga 2000', omUssd: '*144*4*6#' },
  { code: 'CM', name: 'Cameroun', dial: '+237', defaultCity: 'Douala — Bonapriso', omUssd: '#150*4*4#' },
  { code: 'FR', name: 'France / Europe', dial: '+33', defaultCity: 'Paris 8e', omUssd: '#144#' },
];

// Deterministic clean SVG QR Matrix for authentic Wave QR demo
const QR_GRID = [
  '11111110101101111111',
  '10000010010011000001',
  '10111010111011011101',
  '10111010001101011101',
  '10111010100101011101',
  '10000010110011000001',
  '11111110101011111111',
  '00000000110100000000',
  '10110111001110101101',
  '01001001000011010010',
  '11011100000000111011',
  '00101011000010010100',
  '11100110110111001110',
  '00000000101001100101',
  '11111110011101011010',
  '10000010100110100111',
  '10111010111001110100',
  '10111010010110001011',
  '10000010101011101101',
  '11111110110010110011',
];

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    currency,
    formatPrice,
    cartSubtotalXof,
    cartSubtotalEur,
    promoCode,
    promoDiscountPct,
    applyPromoCode,
    clearPromoCode,
    clearCart,
    saveOrder,
    lastOrder,
    seedDemoCart,
    showToast,
  } = useStore();

  // Customer & Delivery State
  const [countryCode, setCountryCode] = useState('SN');
  const country = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];

  const [firstName, setFirstName] = useState('Amadou');
  const [lastName, setLastName] = useState('Diallo');
  const [email, setEmail] = useState('amadou.diallo@exemple.sn');
  const [phone, setPhone] = useState('77 840 12 45');
  const [city, setCity] = useState('Dakar — Almadies');
  const [address, setAddress] = useState('Villa 24, Route de Ngor, près de la Corniche');

  const [deliveryMode, setDeliveryMode] = useState<'express' | 'pickup' | 'dhl'>('express');

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('wave');
  const [waveMode, setWaveMode] = useState<'push' | 'qr'>('push');
  const [wavePhone, setWavePhone] = useState('77 840 12 45');
  const [qrSeconds, setQrSeconds] = useState(298);

  const [omPhone, setOmPhone] = useState('77 840 12 45');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [cardNumber, setCardNumber] = useState('4532 8910 2468 1024');
  const [cardName, setCardName] = useState('AMADOU DIALLO');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('842');

  // Promo input
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; message: string } | null>(null);

  // Payment Processing & Completed Receipt State
  const [processingStep, setProcessingStep] = useState<number>(0); // 0 = idle, 1..3 = steps
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  // Update city default when country changes
  const handleCountryChange = (newCode: string) => {
    setCountryCode(newCode);
    const found = COUNTRIES.find((c) => c.code === newCode);
    if (found) setCity(found.defaultCity);
  };

  // Wave QR countdown timer
  useEffect(() => {
    if (paymentMethod !== 'wave' || waveMode !== 'qr') return;
    const interval = setInterval(() => {
      setQrSeconds((s) => (s > 1 ? s - 1 : 299));
    }, 1000);
    return () => clearInterval(interval);
  }, [paymentMethod, waveMode]);

  // Pricing Calculations
  const discountXof = Math.round((cartSubtotalXof * promoDiscountPct) / 100);
  const discountEur = Math.round((cartSubtotalEur * promoDiscountPct) / 100);

  const freeExpressUnlocked = cartSubtotalXof >= FREE_SHIPPING_THRESHOLD_XOF;
  const shippingXof =
    deliveryMode === 'pickup'
      ? 0
      : deliveryMode === 'dhl'
      ? 18000
      : freeExpressUnlocked
      ? 0
      : 3500;
  const shippingEur =
    deliveryMode === 'pickup' ? 0 : deliveryMode === 'dhl' ? 28 : freeExpressUnlocked ? 0 : 6;

  const totalXof = Math.max(0, cartSubtotalXof - discountXof + shippingXof);
  const totalEur = Math.max(0, cartSubtotalEur - discountEur + shippingEur);

  const handleOtpChange = (index: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (clean && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const simulateOrangeOtp = () => {
    const generated = ['4', '8', '2', '9'];
    setOtpDigits(generated);
    showToast(
      'SMS Orange Money reçu',
      `Votre code de paiement temporaire : 4829 (valable 5 min · ${totalXof.toLocaleString('fr-FR')} FCFA)`
    );
  };

  const formatCardInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoMsg(res);
    if (res.ok) setPromoInput('');
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
      setFormError('Veuillez renseigner votre nom complet et numéro de téléphone.');
      return;
    }

    if (paymentMethod === 'wave' && waveMode === 'push' && wavePhone.replace(/\D/g, '').length < 8) {
      setFormError('Veuillez saisir un numéro Wave valide (minimum 8 chiffres).');
      return;
    }

    if (paymentMethod === 'orange_money') {
      if (omPhone.replace(/\D/g, '').length < 8) {
        setFormError('Veuillez saisir un numéro Orange Money valide.');
        return;
      }
      if (otpDigits.join('').length < 4) {
        setFormError(
          'Veuillez saisir le code OTP à 4 chiffres (ou cliquez sur « Simuler un code OTP »).'
        );
        return;
      }
    }

    // Launch realistic luxury payment gateway animation
    setProcessingStep(1);
    setTimeout(() => setProcessingStep(2), 950);
    setTimeout(() => setProcessingStep(3), 2100);
    setTimeout(() => {
      const rand = Math.floor(1000 + Math.random() * 9000);
      const txPrefix =
        paymentMethod === 'wave'
          ? 'WV'
          : paymentMethod === 'orange_money'
          ? 'OM'
          : paymentMethod === 'card'
          ? 'CB'
          : 'LIV';

      const newOrder: OrderRecord = {
        orderRef: `AUR-2026-${rand}`,
        transactionId: `${txPrefix}-${Date.now().toString().slice(-7)}`,
        createdAt: new Date().toLocaleString('fr-FR', {
          dateStyle: 'long',
          timeStyle: 'short',
        }),
        currency,
        paymentMethod,
        paymentPhone:
          paymentMethod === 'wave'
            ? `${country.dial} ${wavePhone}`
            : paymentMethod === 'orange_money'
            ? `${country.dial} ${omPhone}`
            : undefined,
        customer: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: `${country.dial} ${phone.trim()}`,
          country: country.name,
          city: city.trim(),
          address: address.trim(),
        },
        deliveryMethod:
          deliveryMode === 'express'
            ? 'Coursier VIP Maison Aurel (2h)'
            : deliveryMode === 'pickup'
            ? 'Retrait Boutique Flagship (30 min)'
            : 'DHL Express International (48h)',
        items: [...cart],
        subtotalXof: cartSubtotalXof,
        discountXof,
        shippingXof,
        totalXof,
        subtotalEur: cartSubtotalEur,
        discountEur,
        shippingEur,
        totalEur,
        promoCode: promoCode || undefined,
      };

      saveOrder(newOrder);
      setCompletedOrder(newOrder);
      clearCart();
      setProcessingStep(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 3000);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `0${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // =========================================================================
  // VIEW A: ORDER CONFIRMATION, OFFICIAL RECEIPT & LIVE COURIER TRACKER
  // =========================================================================
  if (completedOrder) {
    const paymentLabel =
      completedOrder.paymentMethod === 'wave'
        ? 'Wave Mobile Money'
        : completedOrder.paymentMethod === 'orange_money'
        ? 'Orange Money'
        : completedOrder.paymentMethod === 'card'
        ? 'Carte Bancaire Visa / Mastercard'
        : 'Paiement à la Livraison';

    return (
      <main className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Celebratory Confirmation Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="text-center space-y-4 no-print"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#C8A26A]/25 to-emerald-500/20 border border-[#E6C994]/60 flex items-center justify-center mx-auto shadow-[0_0_60px_rgba(200,162,106,0.3)]">
              <Check className="w-10 h-10 text-[#E6C994]" />
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/35 text-xs text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              Paiement {paymentLabel} confirmé avec succès
            </span>
            <h1 className="font-display text-4xl sm:text-6xl text-[#F4EFE6] font-light">
              Merci, <span className="italic text-[#E6C994]">{completedOrder.customer.firstName}</span>
            </h1>
            <p className="text-sm sm:text-base text-[#9E9589] max-w-xl mx-auto">
              Votre commande <strong className="font-mono-lux text-[#F4EFE6]">{completedOrder.orderRef}</strong> est enregistrée. Nos artisans préparent votre écrin laqué et votre gravure sur mesure.
            </p>
          </motion.div>

          {/* Live 4-Step Luxury Courier Tracker */}
          <div className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/22 p-6 sm:p-8 no-print">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <span className="text-[10.5px] tracking-[0.26em] uppercase text-[#C8A26A]">
                  Suivi en Direct
                </span>
                <h2 className="font-display text-2xl text-[#F4EFE6]">
                  Préparation Atelier & Livraison VIP
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8A26A]/14 border border-[#C8A26A]/35 text-xs font-mono-lux text-[#E6C994]">
                <Clock className="w-3.5 h-3.5" />
                ETA estimée : ~1h45
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Paiement validé', sub: completedOrder.transactionId, done: true, active: false, icon: ShieldCheck },
                { label: 'Atelier & Gravure', sub: 'En cours maintenant', done: false, active: true, icon: PenTool },
                { label: 'Coursier VIP', sub: completedOrder.customer.city, done: false, active: false, icon: Truck },
                { label: 'Livré en main', sub: 'Écrin scellé', done: false, active: false, icon: PackageCheck },
              ].map((step) => (
                <div
                  key={step.label}
                  className={`p-4 rounded-2xl border ${
                    step.done
                      ? 'bg-emerald-950/25 border-emerald-500/35'
                      : step.active
                      ? 'bg-[#C8A26A]/12 border-[#E6C994]/60'
                      : 'bg-[#161311] border-[#C8A26A]/12 opacity-65'
                  }`}
                >
                  <step.icon
                    className={`w-5 h-5 mb-2.5 ${
                      step.done
                        ? 'text-emerald-400'
                        : step.active
                        ? 'text-[#E6C994] animate-pulse'
                        : 'text-[#9E9589]'
                    }`}
                  />
                  <p className="text-xs font-semibold text-[#F4EFE6]">{step.label}</p>
                  <p className="text-[10.5px] text-[#9E9589] mt-0.5 truncate">{step.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Printable Official Luxury Digital Receipt */}
          <div className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/28 p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C8A26A]/18">
              <div>
                <p className="font-display text-3xl tracking-[0.22em] text-[#F4EFE6]">
                  MAISON AUREL
                </p>
                <p className="text-[10px] tracking-[0.32em] uppercase text-[#C8A26A] mt-0.5">
                  Reçu Officiel & Certificat d’Authenticité
                </p>
              </div>
              <div className="sm:text-right font-mono-lux text-xs space-y-1">
                <p className="text-[#E6C994]">RÉF : {completedOrder.orderRef}</p>
                <p className="text-[#9E9589]">TX : {completedOrder.transactionId}</p>
                <p className="text-[#9E9589]">{completedOrder.createdAt}</p>
              </div>
            </div>

            {/* Client & Payment Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A26A] block">
                  Destinataire & Livraison
                </span>
                <p className="text-sm font-semibold text-[#F4EFE6]">
                  {completedOrder.customer.firstName} {completedOrder.customer.lastName}
                </p>
                <p className="text-[#9E9589]">{completedOrder.customer.address}</p>
                <p className="text-[#9E9589]">
                  {completedOrder.customer.city}, {completedOrder.customer.country}
                </p>
                <p className="font-mono-lux text-[#D6CEC2]">{completedOrder.customer.phone}</p>
              </div>

              <div className="space-y-1.5 sm:text-right">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A26A] block">
                  Règlement & Expédition
                </span>
                <p className="text-sm font-semibold text-[#F4EFE6]">{paymentLabel}</p>
                {completedOrder.paymentPhone && (
                  <p className="font-mono-lux text-[#9E9589]">
                    Compte : {completedOrder.paymentPhone}
                  </p>
                )}
                <p className="text-[#9E9589]">{completedOrder.deliveryMethod}</p>
                <p className="text-emerald-400 font-medium">Statut : PAYÉ & CERTIFIÉ</p>
              </div>
            </div>

            {/* Line Items */}
            <div className="border-y border-[#C8A26A]/15 py-5 space-y-4">
              {completedOrder.items.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-15 object-cover rounded-lg border border-[#C8A26A]/20 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-xl text-[#F4EFE6] truncate">
                        {item.name} × {item.quantity}
                      </p>
                      <p className="text-xs text-[#9E9589]">{item.sizeMl}</p>
                      {item.engravingText && (
                        <p className="text-[11px] text-[#E6C994]">
                          ✦ Gravure Or 24K : « {item.engravingText} »
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="font-mono-lux text-sm text-[#F4EFE6] shrink-0">
                    {formatPrice(item.priceXof * item.quantity, item.priceEur * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm max-w-xs ml-auto">
              <div className="flex justify-between text-[#9E9589]">
                <span>Sous-total</span>
                <span className="font-mono-lux">
                  {formatPrice(completedOrder.subtotalXof, completedOrder.subtotalEur)}
                </span>
              </div>
              {completedOrder.discountXof > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Remise ({completedOrder.promoCode})</span>
                  <span className="font-mono-lux">
                    - {formatPrice(completedOrder.discountXof, completedOrder.discountEur)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#9E9589]">
                <span>Livraison</span>
                <span className="font-mono-lux">
                  {completedOrder.shippingXof === 0
                    ? 'Offerte'
                    : formatPrice(completedOrder.shippingXof, completedOrder.shippingEur)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#C8A26A]/20">
                <span className="font-display text-2xl text-[#F4EFE6]">Total Réglé</span>
                <span className="font-mono-lux text-xl text-[#E6C994] font-semibold">
                  {formatPrice(completedOrder.totalXof, completedOrder.totalEur)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 no-print">
              <button
                onClick={() => window.print()}
                className="px-6 py-3 rounded-full border border-[#C8A26A]/45 text-xs tracking-[0.18em] uppercase text-[#E6C994] hover:bg-[#1B1714] inline-flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Télécharger / Imprimer le Reçu PDF</span>
              </button>

              <Link
                to="/collection"
                className="gold-shimmer-btn px-7 py-3 rounded-full bg-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.18em] uppercase inline-flex items-center gap-2"
              >
                <span>Retour à la Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // VIEW B: EMPTY CART HELPER (WITH 1-CLICK DEMO FILL FOR MERCHANT PITCHES)
  // =========================================================================
  if (cart.length === 0) {
    return (
      <main className="min-h-screen pt-36 pb-24 px-4 flex items-center justify-center">
        <div className="max-w-lg w-full rounded-3xl bg-[#110F0D] border border-[#C8A26A]/22 p-8 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#191512] border border-[#C8A26A]/30 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-7 h-7 text-[#C8A26A]" />
          </div>
          <h1 className="font-display text-4xl text-[#F4EFE6]">Votre écrin est vide</h1>
          <p className="text-sm text-[#9E9589] leading-relaxed">
            Ajoutez une création depuis la collection ou remplissez un panier de démonstration VIP en un clic pour tester le paiement instantané{' '}
            <span className="text-[#1DC4FF] font-medium">Wave</span> &{' '}
            <span className="text-[#FF6600] font-medium">Orange Money</span>.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <button
              onClick={seedDemoCart}
              className="gold-shimmer-btn w-full py-4 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Remplir Panier Démo (Oud Royal + Rose)</span>
            </button>

            <Link
              to="/collection"
              className="w-full py-3.5 rounded-full border border-[#C8A26A]/35 text-xs tracking-[0.2em] uppercase text-[#E6C994] hover:bg-[#1A1612] transition-colors"
            >
              Parcourir la Collection
            </Link>

            {lastOrder && (
              <button
                onClick={() => setCompletedOrder(lastOrder)}
                className="text-xs text-[#9E9589] hover:text-[#E6C994] underline pt-2 cursor-pointer"
              >
                Revoir mon dernier reçu ({lastOrder.orderRef})
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // VIEW C: MAIN LUXURY CHECKOUT (WAVE + ORANGE MONEY + CARD + COD)
  // =========================================================================
  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-20 sm:pb-24 px-3.5 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#C8A26A]/16 pb-5 sm:pb-6">
          <div>
            <span className="inline-flex items-center gap-2 text-[10.5px] sm:text-[11px] tracking-[0.24em] uppercase text-[#C8A26A]">
              <Lock className="w-3.5 h-3.5" />
              Paiement Crypté SSL 256-bit
            </span>
            <h1 className="font-display text-3xl sm:text-5xl text-[#F4EFE6] mt-1.5 font-light">
              Finaliser votre <span className="italic text-[#E6C994]">Commande VIP</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <WaveLogo className="h-6 sm:h-7" />
            <OrangeMoneyLogo className="h-6 sm:h-7" />
            <CardBadge className="h-6 sm:h-7" />
          </div>
        </div>

        {/* MOBILE TOP COLLAPSIBLE ORDER SUMMARY (Shopify Plus / Luxury Best Practice) */}
        <div className="lg:hidden mb-6 rounded-2xl bg-[#110F0D] border border-[#C8A26A]/24 overflow-hidden">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((v) => !v)}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <ShoppingBag className="w-4 h-4 text-[#C8A26A] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#F4EFE6] truncate">
                  {mobileSummaryOpen ? 'Masquer le détail' : 'Voir votre commande'} (
                  {cart.reduce((a, b) => a + b.quantity, 0)})
                </p>
                <p className="text-[10.5px] text-[#9E9589]">
                  Gravure Or & 2 échantillons offerts
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono-lux text-sm font-semibold text-[#E6C994]">
                {formatPrice(totalXof, totalEur)}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#C8A26A] transition-transform duration-300 ${
                  mobileSummaryOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
          </button>

          <AnimatePresence initial={false}>
            {mobileSummaryOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-[#C8A26A]/14"
              >
                <div className="p-4 space-y-3 bg-[#0E0C0A]">
                  {cart.map((item) => (
                    <div key={item.key} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-15 object-cover rounded-lg border border-[#C8A26A]/20 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-lg text-[#F4EFE6] leading-tight truncate">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-[11px] text-[#9E9589]">{item.sizeMl}</p>
                        {item.engravingText && (
                          <p className="text-[10.5px] text-[#E6C994] truncate">
                            ✦ Gravure : « {item.engravingText} »
                          </p>
                        )}
                      </div>
                      <span className="font-mono-lux text-xs text-[#F4EFE6] shrink-0">
                        {formatPrice(item.priceXof * item.quantity, item.priceEur * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2.5 border-t border-[#C8A26A]/12 flex justify-between text-xs text-[#9E9589]">
                    <span>Livraison</span>
                    <span className="text-[#E6C994] font-mono-lux">
                      {shippingXof === 0 ? 'Offerte' : formatPrice(shippingXof, shippingEur)}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <form onSubmit={handleConfirmPayment} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Customer, Shipping & Payment Methods */}
          <div className="lg:col-span-7 space-y-8">
            {/* STEP 1: COORDONNÉES & LIVRAISON */}
            <section className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/18 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#C8A26A]/12">
                <span className="w-8 h-8 rounded-full bg-[#C8A26A]/18 border border-[#C8A26A]/45 text-[#E6C994] font-mono-lux text-xs flex items-center justify-center">
                  01
                </span>
                <div>
                  <h2 className="font-display text-2xl text-[#F4EFE6]">
                    Coordonnées & Adresse de Livraison
                  </h2>
                  <p className="text-xs text-[#9E9589]">
                    Le coursier vous contacte par appel ou WhatsApp 15 min avant son arrivée.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                    Prénom
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-xl px-4 py-3 text-sm text-[#F4EFE6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                    Nom
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-xl px-4 py-3 text-sm text-[#F4EFE6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                    Pays / Zone
                  </label>
                  <select
                    value={countryCode}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    className="w-full bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-xl px-4 py-3 text-sm text-[#F4EFE6] focus:outline-none cursor-pointer"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code} className="bg-[#141210]">
                        {c.name} ({c.dial})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                    Téléphone / WhatsApp
                  </label>
                  <div className="flex">
                    <span className="px-3.5 py-3 rounded-l-xl bg-[#181512] border border-r-0 border-[#C8A26A]/22 text-sm font-mono-lux text-[#E6C994] shrink-0">
                      {country.dial}
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="77 840 12 45"
                      className="flex-1 min-w-0 bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-r-xl px-3.5 py-3 text-base sm:text-sm font-mono-lux text-[#F4EFE6] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                    Email (pour la facture officielle)
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-xl px-4 py-3 text-sm text-[#F4EFE6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                    Ville & Quartier
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-xl px-4 py-3 text-sm text-[#F4EFE6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                  Adresse / Point de repère précis
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#C8A26A] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-xl pl-10 pr-4 py-3 text-sm text-[#F4EFE6] focus:outline-none"
                  />
                </div>
              </div>

              {/* Delivery Mode Selector */}
              <div className="pt-2">
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#C8A26A] block mb-3">
                  Mode de Livraison
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'express' as const,
                      icon: Truck,
                      title: 'Coursier VIP 2h',
                      sub: 'Dakar & Abidjan',
                      price: freeExpressUnlocked ? 'Offerte' : formatPrice(3500, 6),
                    },
                    {
                      id: 'pickup' as const,
                      icon: Store,
                      title: 'Retrait Boutique',
                      sub: 'Prêt en 30 min',
                      price: 'Offerte',
                    },
                    {
                      id: 'dhl' as const,
                      icon: Plane,
                      title: 'DHL Express',
                      sub: 'International 48h',
                      price: formatPrice(18000, 28),
                    },
                  ].map((opt) => {
                    const active = deliveryMode === opt.id;
                    return (
                      <button
                        type="button"
                        key={opt.id}
                        onClick={() => setDeliveryMode(opt.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C8A26A]/14 border-[#E6C994]'
                            : 'bg-[#0C0B0A] border-[#C8A26A]/15 hover:border-[#C8A26A]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <opt.icon className="w-4 h-4 text-[#E6C994]" />
                          <span className="text-[11px] font-mono-lux text-[#E6C994]">
                            {opt.price}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#F4EFE6]">{opt.title}</p>
                        <p className="text-[10.5px] text-[#9E9589]">{opt.sub}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* STEP 2: MOYEN DE PAIEMENT (WAVE, ORANGE MONEY, CARTE, LIVRAISON) */}
            <section className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/22 p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#C8A26A]/12">
                <span className="w-8 h-8 rounded-full bg-[#C8A26A]/18 border border-[#C8A26A]/45 text-[#E6C994] font-mono-lux text-xs flex items-center justify-center">
                  02
                </span>
                <div>
                  <h2 className="font-display text-2xl text-[#F4EFE6]">
                    Choisissez votre Mode de Paiement
                  </h2>
                  <p className="text-xs text-[#9E9589]">
                    0% de frais cachés · Validation instantanée & reçu certifié.
                  </p>
                </div>
              </div>

              {/* 4 Interactive Payment Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('wave')}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === 'wave'
                      ? 'bg-[#1DC4FF]/14 border-[#1DC4FF] shadow-[0_0_28px_rgba(29,196,255,0.2)]'
                      : 'bg-[#0C0B0A] border-[#C8A26A]/16 hover:border-[#1DC4FF]/50'
                  }`}
                >
                  <WaveLogo showLabel={false} className="h-7 px-1.5 mb-2" />
                  <p className="text-xs font-bold text-[#F4EFE6]">Wave</p>
                  <p className="text-[10px] text-[#1DC4FF]">QR ou Push · 0%</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('orange_money')}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === 'orange_money'
                      ? 'bg-[#FF6600]/14 border-[#FF6600] shadow-[0_0_28px_rgba(255,102,0,0.2)]'
                      : 'bg-[#0C0B0A] border-[#C8A26A]/16 hover:border-[#FF6600]/50'
                  }`}
                >
                  <OrangeMoneyLogo showLabel={false} className="h-7 px-1.5 mb-2" />
                  <p className="text-xs font-bold text-[#F4EFE6]">Orange Money</p>
                  <p className="text-[10px] text-[#FF8C42]">Code OTP · Instant</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-[#C8A26A]/16 border-[#E6C994] shadow-[0_0_24px_rgba(200,162,106,0.18)]'
                      : 'bg-[#0C0B0A] border-[#C8A26A]/16 hover:border-[#C8A26A]/45'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-[#1C1814] border border-[#C8A26A]/30 flex items-center justify-center mb-2">
                    <CreditCard className="w-4 h-4 text-[#E6C994]" />
                  </div>
                  <p className="text-xs font-bold text-[#F4EFE6]">Carte Bancaire</p>
                  <p className="text-[10px] text-[#9E9589]">Visa · Mastercard</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'bg-[#C8A26A]/16 border-[#E6C994]'
                      : 'bg-[#0C0B0A] border-[#C8A26A]/16 hover:border-[#C8A26A]/45'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-[#1C1814] border border-[#C8A26A]/30 flex items-center justify-center mb-2">
                    <Banknote className="w-4 h-4 text-[#E6C994]" />
                  </div>
                  <p className="text-xs font-bold text-[#F4EFE6]">À la Livraison</p>
                  <p className="text-[10px] text-[#9E9589]">Espèces / TPE</p>
                </button>
              </div>

              {/* DYNAMIC PAYMENT METHOD PANEL */}
              <AnimatePresence mode="wait">
                {/* --------------------------------------------------------- */}
                {/* PANEL 1: WAVE MOBILE MONEY                                */}
                {/* --------------------------------------------------------- */}
                {paymentMethod === 'wave' && (
                  <motion.div
                    key="panel-wave"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-2xl bg-gradient-to-br from-[#0D1E28] via-[#0B141A] to-[#0B0D0F] border border-[#1DC4FF]/35 p-5 sm:p-6 space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <WaveLogo />
                        <span className="text-xs text-[#BCEEFF]">
                          Montant débité :{' '}
                          <strong className="font-mono-lux text-white">
                            {totalXof.toLocaleString('fr-FR')} FCFA
                          </strong>
                        </span>
                      </div>

                      {/* Switch between Push Phone & Scan QR */}
                      <div className="flex rounded-full bg-[#071117] border border-[#1DC4FF]/28 p-0.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setWaveMode('push')}
                          className={`px-3 py-1 rounded-full inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                            waveMode === 'push'
                              ? 'bg-[#1DC4FF] text-[#05131B] font-semibold'
                              : 'text-[#9EC7D8]'
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Notification App</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setWaveMode('qr')}
                          className={`px-3 py-1 rounded-full inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                            waveMode === 'qr'
                              ? 'bg-[#1DC4FF] text-[#05131B] font-semibold'
                              : 'text-[#9EC7D8]'
                          }`}
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>QR Code Wave</span>
                        </button>
                      </div>
                    </div>

                    {waveMode === 'push' ? (
                      <div className="space-y-3">
                        <label className="text-xs text-[#CBEFFF] block">
                          Votre numéro de compte Wave ({country.name})
                        </label>
                        <div className="flex">
                          <span className="px-3.5 sm:px-4 py-3.5 rounded-l-xl bg-[#0A2533] border border-r-0 border-[#1DC4FF]/35 font-mono-lux text-sm text-[#1DC4FF] shrink-0">
                            {country.dial}
                          </span>
                          <input
                            type="tel"
                            value={wavePhone}
                            onChange={(e) => setWavePhone(e.target.value)}
                            placeholder="77 840 12 45"
                            className="flex-1 min-w-0 bg-[#07131A] border border-[#1DC4FF]/35 focus:border-[#1DC4FF] rounded-r-xl px-3.5 sm:px-4 py-3.5 font-mono-lux text-base text-white focus:outline-none"
                          />
                        </div>
                        <p className="text-xs text-[#93BFD1] leading-relaxed">
                          En cliquant sur <strong>Payer avec Wave</strong>, vous recevrez une demande instantanée sur votre application Wave à confirmer avec votre code secret. Aucun frais supplémentaire (0%).
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
                        {/* Authentic Styled Wave Merchant QR Card */}
                        <div className="p-4 rounded-2xl bg-[#1DC4FF] shadow-[0_14px_40px_rgba(29,196,255,0.28)] shrink-0">
                          <div className="bg-white p-3 rounded-xl relative">
                            <svg
                              viewBox={`0 0 ${QR_GRID.length} ${QR_GRID.length}`}
                              className="w-36 h-36"
                              shapeRendering="crispEdges"
                            >
                              <rect width="100%" height="100%" fill="#FFFFFF" />
                              {QR_GRID.map((row, y) =>
                                row.split('').map((cell, x) =>
                                  cell === '1' ? (
                                    <rect
                                      key={`${x}-${y}`}
                                      x={x}
                                      y={y}
                                      width={1}
                                      height={1}
                                      fill="#091926"
                                    />
                                  ) : null
                                )
                              )}
                            </svg>
                            {/* Centered Wave Mini Emblem */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="w-8 h-8 rounded-full bg-[#1DC4FF] border-2 border-white flex items-center justify-center shadow">
                                <span className="w-3 h-3 rounded-full bg-[#091926]" />
                              </span>
                            </div>
                          </div>
                          <p className="text-[10px] font-bold tracking-widest uppercase text-[#051824] text-center mt-2">
                            MAISON AUREL · WAVE
                          </p>
                        </div>

                        <div className="space-y-3 text-center sm:text-left">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1DC4FF]/18 text-[#7EE1FF] text-xs font-mono-lux">
                            <Clock className="w-3.5 h-3.5" />
                            <span>QR valide encore {formatTimer(qrSeconds)}</span>
                          </div>
                          <h3 className="font-display text-2xl text-white">
                            Scannez avec votre app Wave
                          </h3>
                          <ol className="text-xs text-[#A9D5E6] space-y-1.5 text-left list-decimal list-inside">
                            <li>Ouvrez l’application <strong>Wave</strong> sur votre téléphone</li>
                            <li>Appuyez sur <strong>Scanner un QR</strong> et visez le code</li>
                            <li>
                              Validez <strong className="text-white font-mono-lux">{totalXof.toLocaleString('fr-FR')} FCFA</strong> puis cliquez ci-dessous
                            </li>
                          </ol>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* --------------------------------------------------------- */}
                {/* PANEL 2: ORANGE MONEY (USSD + 4-DIGIT OTP)                */}
                {/* --------------------------------------------------------- */}
                {paymentMethod === 'orange_money' && (
                  <motion.div
                    key="panel-om"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-2xl bg-gradient-to-br from-[#231207] via-[#170D07] to-[#0D0A08] border border-[#FF6600]/40 p-5 sm:p-6 space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <OrangeMoneyLogo />
                      <span className="text-xs text-[#FFD6BA]">
                        Montant :{' '}
                        <strong className="font-mono-lux text-white">
                          {totalXof.toLocaleString('fr-FR')} FCFA
                        </strong>
                      </span>
                    </div>

                    {/* Country-Specific USSD Instruction Banner */}
                    <div className="p-4 rounded-xl bg-[#FF6600]/12 border border-[#FF6600]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs text-[#FFE5D3] leading-relaxed">
                        <span className="uppercase tracking-wider text-[10px] text-[#FF8C42] font-semibold block mb-0.5">
                          Étape 1 · Obtenir votre code OTP ({country.name})
                        </span>
                        Composez{' '}
                        <strong className="font-mono-lux text-base text-white bg-[#FF6600]/30 px-2 py-0.5 rounded">
                          {country.omUssd}
                        </strong>{' '}
                        sur votre mobile Orange pour recevoir un code à 4 chiffres.
                      </div>
                      <button
                        type="button"
                        onClick={simulateOrangeOtp}
                        className="px-3.5 py-2 rounded-full bg-[#FF6600] hover:bg-[#FF7B24] text-white text-[11px] font-semibold tracking-wider uppercase shrink-0 transition-colors cursor-pointer"
                      >
                        Simuler OTP (Démo)
                      </button>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="text-xs text-[#FFD9BF] block mb-1.5">
                        Numéro Orange Money
                      </label>
                      <div className="flex">
                        <span className="px-3.5 sm:px-4 py-3 rounded-l-xl bg-[#2A1508] border border-r-0 border-[#FF6600]/35 font-mono-lux text-sm text-[#FF8C42] shrink-0">
                          {country.dial}
                        </span>
                        <input
                          type="tel"
                          value={omPhone}
                          onChange={(e) => setOmPhone(e.target.value)}
                          placeholder="77 840 12 45"
                          className="flex-1 min-w-0 bg-[#0E0906] border border-[#FF6600]/35 focus:border-[#FF6600] rounded-r-xl px-3.5 sm:px-4 py-3 font-mono-lux text-base text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* 4-Digit OTP Boxes (Thumb-optimized grid for 360px+ smartphones) */}
                    <div>
                      <label className="text-xs text-[#FFD9BF] block mb-2">
                        Étape 2 · Saisissez le code temporaire OTP (4 chiffres)
                      </label>
                      <div className="grid grid-cols-4 gap-2.5 max-w-[264px]">
                        {otpDigits.map((digit, i) => (
                          <input
                            key={i}
                            ref={(el) => {
                              otpRefs.current[i] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            autoComplete={i === 0 ? 'one-time-code' : 'off'}
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleOtpChange(i, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Backspace' && !digit && i > 0) {
                                otpRefs.current[i - 1]?.focus();
                              }
                            }}
                            placeholder="•"
                            className="w-full h-14 text-center rounded-xl bg-[#0E0906] border border-[#FF6600]/45 focus:border-[#FF6600] font-mono-lux text-2xl text-white focus:outline-none shadow-inner"
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --------------------------------------------------------- */}
                {/* PANEL 3: CARTE BANCAIRE (LIVE PREVIEW CARD)               */}
                {/* --------------------------------------------------------- */}
                {paymentMethod === 'card' && (
                  <motion.div
                    key="panel-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-2xl bg-[#0E0C0A] border border-[#C8A26A]/28 p-5 sm:p-6 space-y-5"
                  >
                    {/* Live Luxury Metallic Obsidian Card Preview */}
                    <div className="max-w-sm mx-auto rounded-2xl p-5 bg-gradient-to-br from-[#231D15] via-[#13100D] to-[#0A0908] border border-[#C8A26A]/45 shadow-[0_18px_50px_rgba(0,0,0,0.7)] space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="w-10 h-7 rounded-md bg-gradient-to-br from-[#E6C994] to-[#9B753D] opacity-90" />
                        <span className="font-display tracking-[0.22em] text-xs text-[#E6C994]">
                          MAISON AUREL · 3D SECURE
                        </span>
                      </div>
                      <p className="font-mono-lux text-lg tracking-[0.18em] text-[#F4EFE6]">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </p>
                      <div className="flex items-end justify-between text-[11px] font-mono-lux">
                        <div>
                          <span className="text-[9px] text-[#9E9589] block uppercase">Titulaire</span>
                          <span className="text-[#E6C994] uppercase">
                            {cardName || 'VOTRE NOM'}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] text-[#9E9589] block uppercase">Expire</span>
                          <span className="text-[#F4EFE6]">{cardExpiry || 'MM/AA'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                          Numéro de carte
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardInput(e.target.value))}
                          className="w-full bg-[#141210] border border-[#C8A26A]/25 focus:border-[#E6C994] rounded-xl px-4 py-3 font-mono-lux text-sm text-[#F4EFE6] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                          Nom sur la carte
                        </label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                          className="w-full bg-[#141210] border border-[#C8A26A]/25 focus:border-[#E6C994] rounded-xl px-4 py-3 text-sm text-[#F4EFE6] uppercase focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                          Expiration (MM/AA)
                        </label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-[#141210] border border-[#C8A26A]/25 focus:border-[#E6C994] rounded-xl px-4 py-3 font-mono-lux text-sm text-[#F4EFE6] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] uppercase tracking-wider text-[#9E9589] block mb-1.5">
                          Cryptogramme (CVV)
                        </label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full bg-[#141210] border border-[#C8A26A]/25 focus:border-[#E6C994] rounded-xl px-4 py-3 font-mono-lux text-sm text-[#F4EFE6] focus:outline-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --------------------------------------------------------- */}
                {/* PANEL 4: PAIEMENT À LA LIVRAISON                          */}
                {/* --------------------------------------------------------- */}
                {paymentMethod === 'cod' && (
                  <motion.div
                    key="panel-cod"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-2xl bg-[#141210] border border-[#C8A26A]/28 p-5 space-y-2.5"
                  >
                    <p className="font-display text-2xl text-[#E6C994]">
                      Règlement à la réception de votre écrin
                    </p>
                    <p className="text-xs text-[#9E9589] leading-relaxed">
                      Disponible à Dakar et Abidjan par coursier VIP Maison Aurel. Vérifiez votre coffret scellé et réglez en espèces, par Wave ou TPE mobile directement auprès de notre ambassadeur livreur.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {formError && (
                <div className="p-3.5 rounded-xl bg-rose-950/45 border border-rose-500/40 text-xs text-rose-200">
                  {formError}
                </div>
              )}

              {/* Primary Payment Submit Button */}
              <button
                type="submit"
                className={`gold-shimmer-btn w-full px-6 py-4 rounded-full font-semibold text-xs tracking-[0.18em] sm:tracking-[0.22em] uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xl ${
                  paymentMethod === 'wave'
                    ? 'bg-gradient-to-r from-[#12A9E0] via-[#34D0FF] to-[#1DC4FF] text-[#051824] shadow-[0_12px_36px_rgba(29,196,255,0.28)]'
                    : paymentMethod === 'orange_money'
                    ? 'bg-gradient-to-r from-[#E55300] via-[#FF771A] to-[#FF6600] text-white shadow-[0_12px_36px_rgba(255,102,0,0.3)]'
                    : 'bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] shadow-[0_12px_36px_rgba(200,162,106,0.3)]'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>
                  {paymentMethod === 'wave'
                    ? `Payer avec Wave · ${formatPrice(totalXof, totalEur)}`
                    : paymentMethod === 'orange_money'
                    ? `Valider Orange Money · ${formatPrice(totalXof, totalEur)}`
                    : paymentMethod === 'card'
                    ? `Régler par Carte · ${formatPrice(totalXof, totalEur)}`
                    : `Confirmer la Commande · ${formatPrice(totalXof, totalEur)}`}
                </span>
              </button>
            </section>
          </div>

          {/* RIGHT COLUMN: STICKY LUXURY ORDER SUMMARY */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/22 p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#C8A26A]/14">
                <h2 className="font-display text-2xl text-[#F4EFE6]">Récapitulatif</h2>
                <span className="text-xs font-mono-lux text-[#C8A26A]">
                  {cart.reduce((a, b) => a + b.quantity, 0)} article(s)
                </span>
              </div>

              {/* Cart Items */}
              <div className="space-y-4 max-h-[340px] overflow-y-auto pt-2.5 pr-1">
                {cart.map((item) => (
                  <div key={item.key} className="flex gap-3.5">
                    <div className="relative shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-cover rounded-xl border border-[#C8A26A]/20"
                      />
                      <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#C8A26A] text-[#0A0908] text-[10px] font-bold flex items-center justify-center font-mono-lux">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-xl text-[#F4EFE6] leading-tight truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#9E9589]">{item.sizeMl}</p>
                      {item.engravingText && (
                        <p className="text-[11px] text-[#E6C994] mt-0.5">
                          ✦ Gravure : « {item.engravingText} »
                        </p>
                      )}
                      {item.giftWrap && (
                        <p className="text-[10.5px] text-[#C8A26A]/85">
                          Coffret laqué & ruban de soie offert
                        </p>
                      )}
                    </div>
                    <span className="font-mono-lux text-xs text-[#F4EFE6] shrink-0">
                      {formatPrice(item.priceXof * item.quantity, item.priceEur * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="pt-4 border-t border-[#C8A26A]/14">
                {promoCode ? (
                  <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-950/35 border border-emerald-500/30 text-xs">
                    <span className="text-emerald-300">
                      Code <strong className="font-mono-lux">{promoCode}</strong> (-{promoDiscountPct}%)
                    </span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      className="text-[#9E9589] hover:text-white underline cursor-pointer"
                    >
                      Retirer
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#9E9589] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Code promo (AUREL10, VIP2026)"
                        className="w-full bg-[#0A0908] border border-[#C8A26A]/20 rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#F4EFE6] focus:outline-none focus:border-[#C8A26A]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handlePromoSubmit}
                      className="px-4 py-2.5 rounded-xl bg-[#1B1714] border border-[#C8A26A]/30 text-xs text-[#E6C994] hover:bg-[#C8A26A] hover:text-[#0A0908] transition-colors cursor-pointer"
                    >
                      OK
                    </button>
                  </div>
                )}
                {promoMsg && !promoCode && (
                  <p className={`text-[11px] mt-1.5 ${promoMsg.ok ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {promoMsg.message}
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="pt-4 border-t border-[#C8A26A]/14 space-y-2 text-sm">
                <div className="flex justify-between text-[#9E9589]">
                  <span>Sous-total</span>
                  <span className="font-mono-lux text-[#F4EFE6]">
                    {formatPrice(cartSubtotalXof, cartSubtotalEur)}
                  </span>
                </div>
                {promoDiscountPct > 0 && (
                  <div className="flex justify-between text-emerald-400 text-xs">
                    <span>Remise {promoCode}</span>
                    <span className="font-mono-lux">
                      - {formatPrice(discountXof, discountEur)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#9E9589] text-xs">
                  <span>Livraison ({deliveryMode === 'express' ? 'Coursier 2h' : deliveryMode === 'pickup' ? 'Boutique' : 'DHL 48h'})</span>
                  <span className="font-mono-lux text-[#E6C994]">
                    {shippingXof === 0 ? 'Offerte' : formatPrice(shippingXof, shippingEur)}
                  </span>
                </div>
                <div className="flex justify-between text-[#9E9589] text-xs">
                  <span>2 échantillons + Gravure Or</span>
                  <span className="text-[#E6C994]">Offerts</span>
                </div>

                <div className="pt-3 mt-2 border-t border-[#C8A26A]/20 flex items-baseline justify-between">
                  <div>
                    <span className="font-display text-2xl text-[#F4EFE6] block">Total TTC</span>
                    {currency === 'EUR' && (
                      <span className="text-[10.5px] font-mono-lux text-[#9E9589]">
                        ≈ {totalXof.toLocaleString('fr-FR')} FCFA
                      </span>
                    )}
                  </div>
                  <span className="font-mono-lux text-2xl text-[#E6C994] font-semibold">
                    {formatPrice(totalXof, totalEur)}
                  </span>
                </div>
              </div>

              {/* Security Guarantee Box */}
              <div className="p-4 rounded-2xl bg-[#161310] border border-[#C8A26A]/14 flex items-start gap-3 text-xs text-[#9E9589]">
                <ShieldCheck className="w-5 h-5 text-[#C8A26A] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="text-[#F4EFE6]">Garantie Maison Aurel :</strong> Échantillon 2 ml offert pour tester sur peau avant ouverture du coffret. Échange gratuit sous 14 jours.
                </p>
              </div>
            </div>
          </aside>
        </form>
      </div>

      {/* =================================================================== */}
      {/* REAL-TIME PAYMENT GATEWAY PROCESSING MODAL                          */}
      {/* =================================================================== */}
      <AnimatePresence>
        {processingStep > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-black/88 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-md rounded-3xl bg-[#110F0D] border border-[#C8A26A]/35 p-8 text-center space-y-6 shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
            >
              {/* Provider Pulsing Ring */}
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <span
                  className={`absolute inset-0 rounded-full animate-ping opacity-30 ${
                    paymentMethod === 'wave'
                      ? 'bg-[#1DC4FF]'
                      : paymentMethod === 'orange_money'
                      ? 'bg-[#FF6600]'
                      : 'bg-[#C8A26A]'
                  }`}
                />
                <div
                  className={`relative w-16 h-16 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === 'wave'
                      ? 'border-[#1DC4FF] bg-[#1DC4FF]/15 text-[#1DC4FF]'
                      : paymentMethod === 'orange_money'
                      ? 'border-[#FF6600] bg-[#FF6600]/15 text-[#FF6600]'
                      : 'border-[#E6C994] bg-[#C8A26A]/15 text-[#E6C994]'
                  }`}
                >
                  {processingStep === 3 ? (
                    <Check className="w-8 h-8" />
                  ) : (
                    <Lock className="w-7 h-7 animate-pulse" />
                  )}
                </div>
              </div>

              <div>
                <p className="text-[10.5px] font-mono-lux tracking-[0.26em] uppercase text-[#C8A26A]">
                  {paymentMethod === 'wave'
                    ? 'PASSERELLE WAVE SÉCURISÉE'
                    : paymentMethod === 'orange_money'
                    ? 'PASSERELLE ORANGE MONEY OTP'
                    : paymentMethod === 'card'
                    ? 'AUTHENTIFICATION 3D-SECURE'
                    : 'ENREGISTREMENT COMMANDE VIP'}
                </p>
                <h3 className="font-display text-3xl text-[#F4EFE6] mt-2">
                  {processingStep === 1 && 'Connexion sécurisée en cours...'}
                  {processingStep === 2 &&
                    (paymentMethod === 'wave'
                      ? 'Validation sur votre app Wave...'
                      : paymentMethod === 'orange_money'
                      ? 'Vérification du code OTP...'
                      : 'Autorisation de la transaction...')}
                  {processingStep === 3 && 'Transaction confirmée !'}
                </h3>
                <p className="text-xs font-mono-lux text-[#9E9589] mt-2">
                  Montant : {formatPrice(totalXof, totalEur)}
                </p>
              </div>

              {/* 3 Progress Dots */}
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      processingStep >= step ? 'w-10 bg-[#E6C994]' : 'w-4 bg-[#2A241E]'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
