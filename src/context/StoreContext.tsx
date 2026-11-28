import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FRAGRANCES, Fragrance, PROMO_CODES } from '../data/fragrances';

export type Currency = 'XOF' | 'EUR';
export type EngravingFont = 'serif' | 'script';
export type PaymentMethodId = 'wave' | 'orange_money' | 'card' | 'cod';

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  sizeMl: string;
  priceXof: number;
  priceEur: number;
  quantity: number;
  engravingText?: string;
  engravingFont?: EngravingFont;
  giftWrap?: boolean;
  giftNote?: string;
}

export interface OrderRecord {
  orderRef: string;
  transactionId: string;
  createdAt: string;
  currency: Currency;
  paymentMethod: PaymentMethodId;
  paymentPhone?: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    country: string;
    city: string;
    address: string;
  };
  deliveryMethod: string;
  items: CartItem[];
  subtotalXof: number;
  discountXof: number;
  shippingXof: number;
  totalXof: number;
  subtotalEur: number;
  discountEur: number;
  shippingEur: number;
  totalEur: number;
  promoCode?: string;
}

interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
}

interface StoreContextValue {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (priceXof: number, priceEur?: number) => string;
  cart: CartItem[];
  cartCount: number;
  cartSubtotalXof: number;
  cartSubtotalEur: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, 'key'>, options?: { openDrawer?: boolean }) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  promoCode: string;
  promoDiscountPct: number;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  quickViewProduct: Fragrance | null;
  setQuickViewProduct: (f: Fragrance | null) => void;
  isPitchDrawerOpen: boolean;
  setPitchDrawerOpen: (v: boolean) => void;
  hidePitchBadge: boolean;
  setHidePitchBadge: (v: boolean) => void;
  lastOrder: OrderRecord | null;
  saveOrder: (order: OrderRecord) => void;
  toast: ToastMessage | null;
  showToast: (title: string, subtitle?: string) => void;
  seedDemoCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const FREE_SHIPPING_XOF = 100000;
export const FREE_SHIPPING_THRESHOLD_XOF = FREE_SHIPPING_XOF;
export const FREE_SHIPPING_THRESHOLD_EUR = 150;

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem('aurel_currency');
      return saved === 'EUR' ? 'EUR' : 'XOF';
    } catch {
      return 'XOF';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('aurel_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aurel_wishlist');
      return saved ? JSON.parse(saved) : ['oud-royal'];
    } catch {
      return ['oud-royal'];
    }
  });

  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() => {
    try {
      const saved = localStorage.getItem('aurel_last_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [promoDiscountPct, setPromoDiscountPct] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Fragrance | null>(null);
  const [isPitchDrawerOpen, setPitchDrawerOpen] = useState(false);
  const [hidePitchBadge, setHidePitchBadge] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('aurel_currency', currency);
    } catch {}
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem('aurel_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('aurel_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  const showToast = useCallback((title: string, subtitle?: string) => {
    const id = String(Date.now());
    setToast({ id, title, subtitle });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3400);
  }, []);

  const formatPrice = useCallback(
    (priceXof: number, priceEur?: number) => {
      if (currency === 'EUR') {
        const eur = priceEur ?? Math.round(priceXof / 655.957);
        return `${eur.toLocaleString('fr-FR')} €`;
      }
      return `${Math.round(priceXof).toLocaleString('fr-FR')} FCFA`;
    },
    [currency]
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, 'key'>, options?: { openDrawer?: boolean }) => {
      const key = `${item.productId}__${item.sizeMl}__${(item.engravingText || '').trim().toUpperCase()}__${item.giftWrap ? 'gift' : 'std'}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + item.quantity } : i
          );
        }
        return [...prev, { ...item, key }];
      });
      showToast(
        `${item.name} ajouté à votre écrin`,
        item.engravingText
          ? `${item.sizeMl} · Gravure « ${item.engravingText} »`
          : item.sizeMl
      );
      if (options?.openDrawer !== false) {
        setIsCartOpen(true);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
    setPromoDiscountPct(0);
  }, []);

  const applyPromoCode = useCallback((rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    const match = PROMO_CODES[clean];
    if (!match) {
      return {
        ok: false,
        message: 'Code invalide. Essayez AUREL10 ou VIP2026.',
      };
    }
    setPromoCode(clean);
    setPromoDiscountPct(match.discountPct);
    return {
      ok: true,
      message: `${match.label} appliqué avec succès !`,
    };
  }, []);

  const clearPromoCode = useCallback(() => {
    setPromoCode('');
    setPromoDiscountPct(0);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const prod = FRAGRANCES.find((f) => f.id === productId);
        if (exists) {
          showToast(`${prod?.name ?? 'Parfum'} retiré des favoris`);
          return prev.filter((id) => id !== productId);
        }
        showToast(`${prod?.name ?? 'Parfum'} sauvegardé dans vos favoris`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const saveOrder = useCallback((order: OrderRecord) => {
    setLastOrder(order);
    try {
      localStorage.setItem('aurel_last_order', JSON.stringify(order));
    } catch {}
  }, []);

  const seedDemoCart = useCallback(() => {
    const oud = FRAGRANCES[0];
    const rose = FRAGRANCES[1];
    setCart([
      {
        key: 'oud-royal__100 ml__M. AUREL__gift',
        productId: oud.id,
        slug: oud.slug,
        name: oud.name,
        image: oud.image,
        sizeMl: oud.sizes[1].ml,
        priceXof: oud.sizes[1].priceXof,
        priceEur: oud.sizes[1].priceEur,
        quantity: 1,
        engravingText: 'M. AUREL',
        engravingFont: 'serif',
        giftWrap: true,
        giftNote: 'Pour une signature inoubliable.',
      },
      {
        key: 'rose-nocturne__50 ml____std',
        productId: rose.id,
        slug: rose.slug,
        name: rose.name,
        image: rose.image,
        sizeMl: rose.sizes[0].ml,
        priceXof: rose.sizes[0].priceXof,
        priceEur: rose.sizes[0].priceEur,
        quantity: 1,
      },
    ]);
    showToast('Panier Démo VIP rempli', 'Oud Royal (gravé) + Rose Nocturne prêts pour le paiement Wave / Orange Money');
  }, [showToast]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotalXof = cart.reduce((acc, item) => acc + item.priceXof * item.quantity, 0);
  const cartSubtotalEur = cart.reduce((acc, item) => acc + item.priceEur * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        cart,
        cartCount,
        cartSubtotalXof,
        cartSubtotalEur,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        promoCode,
        promoDiscountPct,
        applyPromoCode,
        clearPromoCode,
        wishlist,
        toggleWishlist,
        quickViewProduct,
        setQuickViewProduct,
        isPitchDrawerOpen,
        setPitchDrawerOpen,
        hidePitchBadge,
        setHidePitchBadge,
        lastOrder,
        saveOrder,
        toast,
        showToast,
        seedDemoCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
