import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, RotateCcw, ShoppingBag, Check } from 'lucide-react';
import { FRAGRANCES, Fragrance } from '../data/fragrances';
import { useStore } from '../context/StoreContext';

interface StepOption {
  id: string;
  label: string;
  sub: string;
  tag: string;
}

const STEPS: { title: string; subtitle: string; options: StepOption[] }[] = [
  {
    title: 'Quel univers incarne votre sillage ?',
    subtitle: 'Étape 01 / 03 · Famille Olfactive',
    options: [
      {
        id: 'boise',
        label: 'Majestueux & Boisé Oud',
        sub: 'Bois d’agar, encens sacré, cuir sellier & vétiver noble',
        tag: 'boise',
      },
      {
        id: 'floral',
        label: 'Floral Noir & Velouté',
        sub: 'Rose de Damas, framboise noire & muscs cachemire',
        tag: 'floral',
      },
      {
        id: 'ambre',
        label: 'Ambré Solaire & Vanille',
        sub: 'Benjoin liquoreux, vanille noire & épices dorées',
        tag: 'ambre',
      },
      {
        id: 'frais',
        label: 'Frais, Pur & Lumineux',
        sub: 'Néroli solaire, bergamote de Calabre & muscs blancs',
        tag: 'frais',
      },
    ],
  },
  {
    title: 'Pour quel moment d’exception ?',
    subtitle: 'Étape 02 / 03 · L’Instant',
    options: [
      {
        id: 'soiree',
        label: 'Soirées, Galas & Cérémonies',
        sub: 'Une aura magnétique qui marque durablement les esprits',
        tag: 'soiree',
      },
      {
        id: 'prestige',
        label: 'Affaires & Présence VIP',
        sub: 'Charisme discret, élégance souveraine et signature statutaire',
        tag: 'prestige',
      },
      {
        id: 'jour',
        label: 'Journées Ensoleillées & Voyages',
        sub: 'Fraîcheur couture pensée pour rayonner sous climat chaud',
        tag: 'jour',
      },
      {
        id: 'cadeau',
        label: 'Offrir un Cadeau Inoubliable',
        sub: 'L’art d’offrir sans risque d’erreur dans un écrin en velours',
        tag: 'cadeau',
      },
    ],
  },
  {
    title: 'Quelle intensité de sillage ?',
    subtitle: 'Étape 03 / 03 · Concentration',
    options: [
      {
        id: 'intense',
        label: 'Sillage Souverain · 32% – 34%',
        sub: 'Extrait pur, tenue 18h à 24h, présence inoubliable',
        tag: 'intense',
      },
      {
        id: 'sensuel',
        label: 'Velours Enveloppant · 30%',
        sub: 'Sillage charnel et raffiné qui attire dans votre sillage proche',
        tag: 'sensuel',
      },
      {
        id: 'elegant',
        label: 'Élégance Aérienne · 24%',
        sub: 'Frais, propre et lumineux du matin jusqu’au crépuscule',
        tag: 'elegant',
      },
    ],
  },
];

function computeRecommendation(answers: string[]): { match: Fragrance; score: number } {
  if (answers.includes('cadeau')) {
    const box = FRAGRANCES.find((f) => f.id === 'ecrin-decouverte')!;
    return { match: box, score: 99 };
  }

  let best = FRAGRANCES[0];
  let bestScore = -1;

  for (const f of FRAGRANCES) {
    if (f.family === 'Coffrets') continue;
    let score = 0;
    answers.forEach((ans, idx) => {
      if (f.moodTags.includes(ans)) {
        score += idx === 0 ? 45 : idx === 1 ? 30 : 25;
      }
    });
    if (answers[0] === 'boise' && f.id === 'oud-royal') score += 12;
    if (answers[0] === 'floral' && f.id === 'rose-nocturne') score += 16;
    if (answers[0] === 'ambre' && answers[2] === 'intense' && f.id === 'ambre-du-desert') score += 18;
    if (answers[0] === 'ambre' && answers[2] === 'sensuel' && f.id === 'vanille-noire') score += 18;
    if (answers[0] === 'frais' && f.id === 'neroli-solaire') score += 20;
    if (answers[0] === 'boise' && answers[1] === 'jour' && f.id === 'bois-ebene') score += 22;

    if (score > bestScore) {
      bestScore = score;
      best = f;
    }
  }

  return { match: best, score: Math.min(99, Math.max(92, 86 + Math.round(bestScore / 7))) };
}

export const ScentFinder: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ match: Fragrance; score: number } | null>(null);
  const { formatPrice, addToCart } = useStore();

  const handleSelect = (tag: string) => {
    const next = [...answers, tag];
    setAnswers(next);

    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setAnalyzing(true);
      setTimeout(() => {
        setResult(computeRecommendation(next));
        setAnalyzing(false);
      }, 750);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
    setAnalyzing(false);
  };

  return (
    <section
      id="diagnostic"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle Ambient Gold Caustic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full bg-[#C8A26A]/8 blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-[#C8A26A]">
            <Sparkles className="w-3.5 h-3.5" />
            Consultation Privée · IA Olfactive
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#F4EFE6] mt-3 font-light">
            Trouvez votre <span className="italic text-[#E6C994]">Signature Olfactive</span>
          </h2>
          <p className="text-sm sm:text-base text-[#9E9589] max-w-xl mx-auto mt-3">
            Répondez à trois questions de notre Maître Parfumeur pour révéler l’extrait conçu pour votre peau et votre allure.
          </p>
        </div>

        <div className="rounded-3xl glass-obsidian p-6 sm:p-10 lg:p-12 shadow-[0_24px_90px_rgba(0,0,0,0.65)]">
          {/* Progress Bar */}
          {!result && (
            <div className="mb-8">
              <div className="flex items-center justify-between text-[11px] font-mono-lux text-[#C8A26A] mb-2.5">
                <span>{analyzing ? 'ANALYSE OLFACTIVE EN COURS...' : STEPS[step].subtitle}</span>
                <span>{analyzing ? '100%' : `${Math.round(((step + 1) / STEPS.length) * 100)}%`}</span>
              </div>
              <div className="h-[2px] w-full bg-[#24201C] rounded-full overflow-hidden">
                <motion.div
                  animate={{
                    width: analyzing ? '100%' : `${((step + 1) / STEPS.length) * 100}%`,
                  }}
                  transition={{ duration: 0.45 }}
                  className="h-full bg-gradient-to-r from-[#8E6E40] via-[#E6C994] to-[#C8A26A]"
                />
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {analyzing ? (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-16 flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 rounded-full border border-[#C8A26A]/40 border-t-[#E6C994] animate-spin mb-5" />
                <p className="font-display text-3xl text-[#F4EFE6]">
                  Composition de votre accord idéal...
                </p>
                <p className="text-xs tracking-[0.22em] uppercase text-[#C8A26A] mt-2">
                  Sélection parmi nos cuvées macérées à Grasse
                </p>
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                <div className="md:col-span-5 relative">
                  <div
                    className="absolute -inset-4 rounded-3xl blur-2xl opacity-60 pointer-events-none"
                    style={{ background: result.match.accentGlow }}
                  />
                  <img
                    src={result.match.image}
                    alt={result.match.name}
                    className="relative w-full aspect-[3/4] object-cover rounded-2xl border border-[#C8A26A]/35 shadow-2xl"
                  />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0A0908]/85 backdrop-blur-md border border-[#C8A26A]/45 text-[11px] font-mono-lux text-[#E6C994]">
                    ✦ {result.score}% D’AFFINITÉ
                  </div>
                </div>

                <div className="md:col-span-7 space-y-5">
                  <div>
                    <span className="text-[11px] tracking-[0.26em] uppercase text-[#C8A26A]">
                      Votre Recommandation Sur-Mesure
                    </span>
                    <h3 className="font-display text-4xl sm:text-5xl text-[#F4EFE6] mt-1">
                      {result.match.name}
                    </h3>
                    <p className="text-xs font-mono-lux text-[#E6C994] mt-1">
                      {result.match.subtitle} · Tenue {result.match.performance.hours} ·{' '}
                      {result.match.performance.sillageLabel}
                    </p>
                  </div>

                  <p className="text-sm text-[#F4EFE6]/85 leading-relaxed">
                    {result.match.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <div className="p-3 rounded-xl bg-[#161310] border border-[#C8A26A]/15">
                      <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#9E9589] block">
                        Tête
                      </span>
                      <span className="text-xs text-[#F4EFE6] font-medium mt-0.5 block">
                        {result.match.pyramid.top[0]?.name}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#161310] border border-[#C8A26A]/15">
                      <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#9E9589] block">
                        Cœur
                      </span>
                      <span className="text-xs text-[#F4EFE6] font-medium mt-0.5 block">
                        {result.match.pyramid.heart[0]?.name}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#161310] border border-[#C8A26A]/15">
                      <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#9E9589] block">
                        Fond
                      </span>
                      <span className="text-xs text-[#F4EFE6] font-medium mt-0.5 block">
                        {result.match.pyramid.base[0]?.name}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        const sz = result.match.sizes[1] || result.match.sizes[0];
                        addToCart({
                          productId: result.match.id,
                          slug: result.match.slug,
                          name: result.match.name,
                          image: result.match.image,
                          sizeMl: sz.ml,
                          priceXof: sz.priceXof,
                          priceEur: sz.priceEur,
                          quantity: 1,
                        });
                      }}
                      className="gold-shimmer-btn px-7 py-3.5 rounded-full bg-gradient-to-r from-[#B89055] via-[#DFBE85] to-[#C8A26A] text-[#0A0908] font-semibold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        Ajouter ({(result.match.sizes[1] || result.match.sizes[0]).ml}) ·{' '}
                        {formatPrice(
                          (result.match.sizes[1] || result.match.sizes[0]).priceXof,
                          (result.match.sizes[1] || result.match.sizes[0]).priceEur
                        )}
                      </span>
                    </button>

                    <Link
                      to={`/produit/${result.match.slug}`}
                      className="px-6 py-3.5 rounded-full border border-[#C8A26A]/40 text-xs tracking-[0.2em] uppercase text-[#E6C994] hover:bg-[#1B1714] inline-flex items-center gap-2 transition-colors"
                    >
                      <span>Voir la fiche</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={reset}
                      className="px-4 py-3.5 text-xs text-[#9E9589] hover:text-[#F4EFE6] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Recommencer</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFE6] mb-7">
                  {STEPS[step].title}
                </h3>

                <div
                  className={`grid grid-cols-1 ${
                    STEPS[step].options.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'
                  } gap-4`}
                >
                  {STEPS[step].options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt.tag)}
                      className="group text-left p-5 sm:p-6 rounded-2xl bg-[#151210]/90 hover:bg-[#1C1814] border border-[#C8A26A]/18 hover:border-[#E6C994]/70 transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-display text-2xl text-[#F4EFE6] group-hover:text-[#E6C994] transition-colors">
                            {opt.label}
                          </span>
                          <span className="w-6 h-6 rounded-full border border-[#C8A26A]/35 group-hover:bg-[#C8A26A] group-hover:text-[#0A0908] text-transparent flex items-center justify-center transition-all shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <p className="text-xs text-[#9E9589] leading-relaxed">{opt.sub}</p>
                      </div>
                      <span className="text-[10.5px] tracking-[0.22em] uppercase text-[#C8A26A]/80 group-hover:text-[#E6C994] inline-flex items-center gap-1.5">
                        Sélectionner <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  ))}
                </div>

                {step > 0 && (
                  <button
                    onClick={() => {
                      setStep(step - 1);
                      setAnswers(answers.slice(0, -1));
                    }}
                    className="mt-6 text-xs text-[#9E9589] hover:text-[#F4EFE6] transition-colors cursor-pointer"
                  >
                    ← Revenir à l’étape précédente
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
