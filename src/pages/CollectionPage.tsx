import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Heart, X, Sparkles } from 'lucide-react';
import { FRAGRANCES, OLFACTORY_FAMILIES, OlfactoryFamily } from '../data/fragrances';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'concentration' | 'rating';

export const CollectionPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useStore();

  const initialWishlistOnly = searchParams.get('filter') === 'wishlist';
  const [selectedFamily, setSelectedFamily] = useState<'Tous' | OlfactoryFamily>('Tous');
  const [wishlistOnly, setWishlistOnly] = useState(initialWishlistOnly);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [minConcentration, setMinConcentration] = useState<'all' | 'extrait'>('all');

  useEffect(() => {
    setWishlistOnly(searchParams.get('filter') === 'wishlist');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...FRAGRANCES];

    if (wishlistOnly) {
      list = list.filter((f) => wishlist.includes(f.id));
    }
    if (selectedFamily !== 'Tous') {
      list = list.filter((f) => f.family === selectedFamily);
    }
    if (minConcentration === 'extrait') {
      list = list.filter((f) => f.concentrationPct >= 30);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.family.toLowerCase().includes(q) ||
          f.tagline.toLowerCase().includes(q) ||
          f.pyramid.top.some((n) => n.name.toLowerCase().includes(q)) ||
          f.pyramid.heart.some((n) => n.name.toLowerCase().includes(q)) ||
          f.pyramid.base.some((n) => n.name.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.sizes[0].priceXof - b.sizes[0].priceXof);
        break;
      case 'price-desc':
        list.sort((a, b) => b.sizes[0].priceXof - a.sizes[0].priceXof);
        break;
      case 'concentration':
        list.sort((a, b) => b.concentrationPct - a.concentrationPct);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    return list;
  }, [selectedFamily, wishlistOnly, wishlist, minConcentration, query, sortBy]);

  const resetFilters = () => {
    setSelectedFamily('Tous');
    setWishlistOnly(false);
    setQuery('');
    setMinConcentration('all');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <main className="min-h-screen pt-32 pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Luxury Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-[#C8A26A]">
            <Sparkles className="w-3.5 h-3.5" />
            Maison Aurel · Catalogue Complet
          </span>
          <h1 className="font-display text-5xl sm:text-6xl text-[#F4EFE6] mt-3 font-light">
            {wishlistOnly ? (
              <>
                Vos <span className="italic text-[#E6C994]">Favoris</span>
              </>
            ) : (
              <>
                La Collection <span className="italic text-[#E6C994]">Haute Parfumerie</span>
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base text-[#9E9589] mt-3 leading-relaxed">
            Extraits de parfum macérés 90 jours à Grasse, livrés dans leur écrin laqué noir avec gravure dorée offerte et 2 échantillons découverte.
          </p>
        </motion.div>

        {/* Controls Bar */}
        <div className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/18 p-5 sm:p-6 mb-10 space-y-5">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#C8A26A] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrer par parfum ou note (oud, rose, safran, vanille)..."
                className="w-full bg-[#0A0908] border border-[#C8A26A]/22 focus:border-[#E6C994] rounded-full pl-11 pr-10 py-2.5 text-xs sm:text-sm text-[#F4EFE6] placeholder:text-[#9E9589]/70 focus:outline-none transition-colors"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9E9589] hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Right Controls: Concentration, Wishlist, Sort */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() =>
                  setMinConcentration((c) => (c === 'all' ? 'extrait' : 'all'))
                }
                className={`px-3.5 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase border transition-all cursor-pointer ${
                  minConcentration === 'extrait'
                    ? 'bg-[#C8A26A]/20 border-[#C8A26A] text-[#E6C994]'
                    : 'bg-[#0A0908] border-[#C8A26A]/18 text-[#9E9589] hover:text-[#F4EFE6]'
                }`}
              >
                Extrait 30%+ uniquement
              </button>

              <button
                onClick={() => setWishlistOnly((w) => !w)}
                className={`px-3.5 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase border inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  wishlistOnly
                    ? 'bg-[#C8A26A] border-[#C8A26A] text-[#0A0908] font-semibold'
                    : 'bg-[#0A0908] border-[#C8A26A]/18 text-[#9E9589] hover:text-[#F4EFE6]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${wishlistOnly ? 'fill-current' : ''}`} />
                <span>Favoris ({wishlist.length})</span>
              </button>

              <div className="inline-flex items-center gap-2 bg-[#0A0908] border border-[#C8A26A]/20 rounded-full px-3.5 py-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A26A]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="bg-transparent text-xs text-[#F4EFE6] focus:outline-none cursor-pointer"
                >
                  <option value="featured" className="bg-[#141210]">
                    Trier : Sélection Maison
                  </option>
                  <option value="price-asc" className="bg-[#141210]">
                    Prix croissant
                  </option>
                  <option value="price-desc" className="bg-[#141210]">
                    Prix décroissant
                  </option>
                  <option value="concentration" className="bg-[#141210]">
                    Concentration maximale
                  </option>
                  <option value="rating" className="bg-[#141210]">
                    Mieux notés
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Family Pills Row (Swipeable on mobile) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#C8A26A]/12">
            <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
              {(['Tous', ...OLFACTORY_FAMILIES] as const).map((fam) => {
                const active = selectedFamily === fam;
                return (
                  <button
                    key={fam}
                    onClick={() => setSelectedFamily(fam)}
                    className={`px-4 py-1.5 rounded-full text-[11px] tracking-[0.14em] uppercase transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C8A26A] text-[#0A0908] font-semibold'
                        : 'bg-[#171411] border border-[#C8A26A]/15 text-[#9E9589] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {fam}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-mono-lux text-[#9E9589] shrink-0">
              {filtered.length} {filtered.length > 1 ? 'créations' : 'création'}
            </span>
          </div>
        </div>

        {/* 2-Column Mobile Boutique Grid -> 4-Column Desktop */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {filtered.map((fragrance, idx) => (
              <ProductCard key={fragrance.id} fragrance={fragrance} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/16 p-14 text-center">
            <p className="font-display text-3xl text-[#F4EFE6]">
              Aucune création ne correspond à vos critères
            </p>
            <p className="text-sm text-[#9E9589] mt-2 mb-6">
              Essayez une autre famille olfactive ou réinitialisez vos filtres.
            </p>
            <button
              onClick={resetFilters}
              className="px-7 py-3 rounded-full bg-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </main>
  );
};
