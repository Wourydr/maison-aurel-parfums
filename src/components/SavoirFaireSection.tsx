import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Clock, Flame, Award } from 'lucide-react';

type PyramidTier = 'top' | 'heart' | 'base';

const TIERS: Record<
  PyramidTier,
  {
    label: string;
    window: string;
    title: string;
    description: string;
    ingredients: { name: string; origin: string; note: string }[];
  }
> = {
  top: {
    label: 'Notes de Tête',
    window: '0 à 20 minutes · L’Éclat Initial',
    title: 'La Première Étincelle',
    description:
      'Pressées à froid à maturité exacte, nos essences d’ouverture créent une tension lumineuse et aristocratique dès la première seconde.',
    ingredients: [
      { name: 'Safran Rouge de Taliouine', origin: 'Maroc', note: 'Récolté à la main à l’aube' },
      { name: 'Bergamote Royale', origin: 'Calabre, Italie', note: 'Expression à froid première presse' },
      { name: 'Baies Roses CO₂', origin: 'Île de La Réunion', note: 'Extraction supercritique pure' },
    ],
  },
  heart: {
    label: 'Notes de Cœur',
    window: '20 minutes à 6 heures · L’Âme de l’Extrait',
    title: 'La Signature Veloutée',
    description:
      'Au cœur de nos formules concentrées entre 30% et 34%, les absolues florales et les résines nobles déploient toute leur profondeur charnelle.',
    ingredients: [
      { name: 'Oud Sauvage du Laos', origin: 'Laos', note: 'Distillation lente sur bois ancien' },
      { name: 'Absolue Rose de Damas', origin: 'Isparta', note: '4 tonnes de pétales pour 1 kg d’absolue' },
      { name: 'Encens Oliban Sacré', origin: 'Dhofar, Oman', note: 'Larmes de résine dorée grade Royal' },
    ],
  },
  base: {
    label: 'Notes de Fond',
    window: '6 heures à 24 heures · Le Sillage Immortel',
    title: 'L’Empreinte sur Peau',
    description:
      'Macérées 90 jours en amphores obscures, nos bases boisées et ambrées fusionnent avec la chaleur de la peau pour un sillage qui traverse toute la nuit.',
    ingredients: [
      { name: 'Vanille Noire de Sava', origin: 'Madagascar', note: 'Gousses affinées 18 mois' },
      { name: 'Ambre Gris & Labdanum', origin: 'Andalousie / Grasse', note: 'Fixateur naturel d’exception' },
      { name: 'Bois de Santal & Ébène', origin: 'Mysore & Afrique Centrale', note: 'Onctuosité lactée & bois noir' },
    ],
  },
};

export const SavoirFaireSection: React.FC = () => {
  const [activeTier, setActiveTier] = useState<PyramidTier>('heart');
  const current = TIERS[activeTier];

  return (
    <section id="savoir-faire" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {[
            { icon: Droplets, value: '34%', label: 'Concentration Extrait Pure' },
            { icon: Clock, value: '90 Jours', label: 'Macération Lente à Grasse' },
            { icon: Flame, value: '18h – 24h', label: 'Tenue Certifiée sur Peau' },
            { icon: Award, value: '4.9 / 5', label: 'Avis Clients Vérifiés' },
          ].map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-[#110F0D] border border-[#C8A26A]/16 text-center"
            >
              <m.icon className="w-5 h-5 text-[#C8A26A] mx-auto mb-3" />
              <p className="font-display text-3xl sm:text-4xl text-[#E6C994] font-light">
                {m.value}
              </p>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#9E9589] mt-1.5">
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Olfactory Pyramid Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Geometric Pyramid Visual */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#C8A26A] mb-3">
              Architecture Olfactive Interactive
            </span>
            <p className="text-xs text-[#9E9589] mb-8 text-center">
              Cliquez sur un niveau de la pyramide pour explorer nos matières premières rares.
            </p>

            <div className="w-full max-w-[360px] flex flex-col items-center gap-3">
              {/* Top Tier */}
              <button
                onClick={() => setActiveTier('top')}
                className={`w-[54%] py-5 px-4 rounded-t-[2.2rem] rounded-b-xl border transition-all duration-400 text-center cursor-pointer ${
                  activeTier === 'top'
                    ? 'bg-gradient-to-b from-[#C8A26A]/30 to-[#C8A26A]/10 border-[#E6C994] shadow-[0_0_40px_rgba(200,162,106,0.25)] scale-[1.03]'
                    : 'bg-[#13110F] border-[#C8A26A]/22 hover:border-[#C8A26A]/50'
                }`}
              >
                <span className="text-[9.5px] font-mono-lux tracking-[0.25em] uppercase text-[#C8A26A] block">
                  01 · TÊTE
                </span>
                <span className="font-display text-xl text-[#F4EFE6]">Éclat & Épices</span>
              </button>

              {/* Heart Tier */}
              <button
                onClick={() => setActiveTier('heart')}
                className={`w-[78%] py-6 px-4 rounded-xl border transition-all duration-400 text-center cursor-pointer ${
                  activeTier === 'heart'
                    ? 'bg-gradient-to-b from-[#C8A26A]/30 to-[#C8A26A]/10 border-[#E6C994] shadow-[0_0_40px_rgba(200,162,106,0.25)] scale-[1.03]'
                    : 'bg-[#13110F] border-[#C8A26A]/22 hover:border-[#C8A26A]/50'
                }`}
              >
                <span className="text-[9.5px] font-mono-lux tracking-[0.25em] uppercase text-[#C8A26A] block">
                  02 · CŒUR
                </span>
                <span className="font-display text-2xl text-[#F4EFE6]">Oud, Rose & Encens</span>
              </button>

              {/* Base Tier */}
              <button
                onClick={() => setActiveTier('base')}
                className={`w-full py-6 px-4 rounded-b-2xl rounded-t-xl border transition-all duration-400 text-center cursor-pointer ${
                  activeTier === 'base'
                    ? 'bg-gradient-to-b from-[#C8A26A]/30 to-[#C8A26A]/10 border-[#E6C994] shadow-[0_0_40px_rgba(200,162,106,0.25)] scale-[1.03]'
                    : 'bg-[#13110F] border-[#C8A26A]/22 hover:border-[#C8A26A]/50'
                }`}
              >
                <span className="text-[9.5px] font-mono-lux tracking-[0.25em] uppercase text-[#C8A26A] block">
                  03 · FOND
                </span>
                <span className="font-display text-2xl text-[#F4EFE6]">Ambre Gris, Vanille & Santal</span>
              </button>
            </div>
          </div>

          {/* Right: Animated Tier Ingredient Details */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTier}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl bg-[#110F0D] border border-[#C8A26A]/20 p-7 sm:p-10"
              >
                <span className="text-[11px] font-mono-lux tracking-[0.22em] uppercase text-[#C8A26A]">
                  {current.window}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFE6] mt-2">
                  {current.label} — <span className="italic text-[#E6C994]">{current.title}</span>
                </h3>
                <p className="text-sm text-[#9E9589] mt-3 leading-relaxed">
                  {current.description}
                </p>

                <div className="mt-7 space-y-3.5">
                  {current.ingredients.map((ing) => (
                    <div
                      key={ing.name}
                      className="p-4 rounded-2xl bg-[#171411] border border-[#C8A26A]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-display text-xl text-[#F4EFE6]">{ing.name}</p>
                        <p className="text-xs text-[#9E9589]">{ing.note}</p>
                      </div>
                      <span className="self-start sm:self-center px-3 py-1 rounded-full bg-[#C8A26A]/12 border border-[#C8A26A]/25 text-[10.5px] font-mono-lux text-[#E6C994] shrink-0">
                        {ing.origin}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
