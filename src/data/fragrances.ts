export type OlfactoryFamily =
  | 'Boisé & Oud'
  | 'Floral Noir'
  | 'Ambré Épicé'
  | 'Frais & Solaire'
  | 'Coffrets';

export interface OlfactoryNote {
  name: string;
  origin: string;
  intensity: number; // 0-100
  description: string;
}

export interface ProductSize {
  ml: string;
  label: string;
  priceXof: number;
  priceEur: number;
  stock: number;
  badge?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  paymentUsed: 'Wave' | 'Orange Money' | 'Carte Bancaire';
}

export interface Fragrance {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  family: OlfactoryFamily;
  concentration: string;
  concentrationPct: number;
  macerationDays: number;
  batchNumber: string;
  perfumer: string;
  image: string;
  accentColor: string;
  accentGlow: string;
  badge?: string;
  isFeatured?: boolean;
  engravable: boolean;
  description: string;
  story: string;
  sizes: ProductSize[];
  pyramid: {
    top: OlfactoryNote[];
    heart: OlfactoryNote[];
    base: OlfactoryNote[];
  };
  performance: {
    longevity: number; // 0-100
    sillage: number; // 0-100
    hours: string;
    sillageLabel: string;
    bestMoment: string;
    season: string;
  };
  moodTags: string[];
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
}

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'oud-royal',
    slug: 'oud-royal',
    name: 'Oud Royal',
    subtitle: 'Extrait de Parfum · 32%',
    tagline: 'La majesté boisée du Laos sublimée par l’ambre gris et l’encens sacré.',
    family: 'Boisé & Oud',
    concentration: 'Extrait de Parfum',
    concentrationPct: 32,
    macerationDays: 90,
    batchNumber: 'LOT N°042 — GRASSE',
    perfumer: 'Maître Parfumeur Henri Vasseur',
    image: '/images/bottle-oud-royal.jpg',
    accentColor: '#C8A26A',
    accentGlow: 'rgba(200, 162, 106, 0.28)',
    badge: 'Icône de la Maison',
    isFeatured: true,
    engravable: true,
    description:
      'Une architecture olfactive d’une opulence souveraine. Oud Royal marie le bois d’agar sauvage du Laos à une résine d’encens d’Oman et un accord ambre gris chauffé au soleil, offrant un sillage magnétique de plus de 18 heures.',
    story:
      'Né entre les ateliers historiques de Grasse et les routes des résines nobles d’Afrique et d’Orient, Oud Royal repose 90 jours en amphores de grès avant d’être mis en flacon à la main. Chaque vaporisation évoque l’élégance silencieuse d’un salon privé à la tombée de la nuit.',
    sizes: [
      { ml: '50 ml', label: 'Flacon Voyage 50 ml', priceXof: 95000, priceEur: 145, stock: 12 },
      { ml: '100 ml', label: 'Flacon Signature 100 ml', priceXof: 145000, priceEur: 220, stock: 4, badge: 'Le plus choisi' },
      { ml: '200 ml', label: 'Flacon Exception 200 ml', priceXof: 235000, priceEur: 358, stock: 2, badge: 'Édition Limitée' },
    ],
    pyramid: {
      top: [
        { name: 'Safran Rouge', origin: 'Taliouine', intensity: 88, description: 'Épice soyeuse et lumineuse à l’ouverture vibrante.' },
        { name: 'Bergamote de Calabre', origin: 'Italie', intensity: 64, description: 'Zeste vif qui cisèle l’entrée boisée.' },
        { name: 'Poivre Noir de Kampot', origin: 'Cambodge', intensity: 72, description: 'Chaleur sèche et aristocratique.' },
      ],
      heart: [
        { name: 'Oud Sauvage du Laos', origin: 'Laos', intensity: 98, description: 'Bois d’agar résineux, profond, sans rudesse animale.' },
        { name: 'Encens Oliban', origin: 'Dhofar, Oman', intensity: 86, description: 'Volute sacrée minérale et enveloppante.' },
        { name: 'Cèdre de l’Atlas', origin: 'Maroc', intensity: 76, description: 'Charpente boisée sèche et noble.' },
      ],
      base: [
        { name: 'Ambre Gris Naturel', origin: 'Accord Maison', intensity: 94, description: 'Chaleur salée, charnelle et infiniment tenace.' },
        { name: 'Bois de Santal', origin: 'Mysore', intensity: 85, description: 'Onctuosité lactée qui veloute le sillage.' },
        { name: 'Labdanum Ciste', origin: 'Andalousie', intensity: 80, description: 'Résine dorée aux reflets cuirés.' },
      ],
    },
    performance: {
      longevity: 97,
      sillage: 94,
      hours: '18h – 24h',
      sillageLabel: 'Majestueux & Enveloppant',
      bestMoment: 'Soirées, Galas & Rendez-vous d’Affaires',
      season: 'Toute l’année · Nuit',
    },
    moodTags: ['soiree', 'prestige', 'intense', 'boise'],
    rating: 4.9,
    reviewCount: 148,
    reviews: [
      {
        id: 'r1',
        author: 'Amadou Diallo',
        city: 'Dakar, Almadies',
        rating: 5,
        date: '14 Nov. 2026',
        title: 'Un sillage qui fait tourner toutes les têtes',
        comment:
          'Livré en 1h45 aux Almadies avec la gravure de mes initiales. La tenue sur mon boubou comme sur veste est tout simplement incroyable — on me demande le nom à chaque dîner. Paiement Wave en 10 secondes.',
        verified: true,
        paymentUsed: 'Wave',
      },
      {
        id: 'r2',
        author: 'Aïssatou Koné',
        city: 'Abidjan, Cocody',
        rating: 5,
        date: '03 Nov. 2026',
        title: 'Niveau Maison Francis Kurkdjian',
        comment:
          'L’équilibre entre l’oud et l’encens est d’une finesse rare. Aucun côté agressif, juste une aura dorée très chic. Le coffret laqué noir fait un cadeau royal.',
        verified: true,
        paymentUsed: 'Orange Money',
      },
    ],
  },
  {
    id: 'rose-nocturne',
    slug: 'rose-nocturne',
    name: 'Rose Nocturne',
    subtitle: 'Extrait de Parfum · 30%',
    tagline: 'Une rose de Damas veloutée cueillie à l’aube, voilée d’oud fumé et de framboise noire.',
    family: 'Floral Noir',
    concentration: 'Extrait de Parfum',
    concentrationPct: 30,
    macerationDays: 75,
    batchNumber: 'LOT N°038 — GRASSE',
    perfumer: 'Claire-Élise Delacroix',
    image: '/images/bottle-rose-nocturne.jpg',
    accentColor: '#C4384B',
    accentGlow: 'rgba(196, 56, 75, 0.30)',
    badge: 'Coup de Cœur',
    isFeatured: true,
    engravable: true,
    description:
      'Oubliez les roses sages. Rose Nocturne capture l’absolue de Rose de Damas dans son expression la plus charnelle, lacée de baies roses, de bois de cachemire et d’un filet de oud sombre qui signe une féminité magnétique — adorée aussi par les hommes audacieux.',
    story:
      'Inspirée par les jardins suspendus éclairés à la bougie, cette création joue sur le clair-obscur entre la fraîcheur pourpre du pétale et la chaleur obscure du patchouli fractionné.',
    sizes: [
      { ml: '50 ml', label: 'Flacon Voyage 50 ml', priceXof: 92000, priceEur: 140, stock: 9 },
      { ml: '100 ml', label: 'Flacon Signature 100 ml', priceXof: 138000, priceEur: 210, stock: 5, badge: 'Le plus choisi' },
      { ml: '200 ml', label: 'Flacon Exception 200 ml', priceXof: 225000, priceEur: 342, stock: 3 },
    ],
    pyramid: {
      top: [
        { name: 'Framboise Noire', origin: 'Bourgogne', intensity: 78, description: 'Touche fruitée sombre et veloutée.' },
        { name: 'Baies Roses CO₂', origin: 'La Réunion', intensity: 74, description: 'Éclat épicé pétillant et cristallin.' },
        { name: 'Litchi Givré', origin: 'Madagascar', intensity: 62, description: 'Rosée délicate en tête.' },
      ],
      heart: [
        { name: 'Absolue Rose de Damas', origin: 'Isparta', intensity: 98, description: 'Pétales charnus, miellés et intensément floraux.' },
        { name: 'Pivoine Pourpre', origin: 'Grasse', intensity: 75, description: 'Rondeur soyeuse au cœur.' },
        { name: 'Géranium Bourbon', origin: 'Madagascar', intensity: 68, description: 'Inflexion aromatique qui structure la rose.' },
      ],
      base: [
        { name: 'Oud Fumé Doux', origin: 'Indonésie', intensity: 88, description: 'Profondeur boisée sensuelle.' },
        { name: 'Patchouli Cœur', origin: 'Sulawesi', intensity: 84, description: 'Chypré sombre débarrassé de ses notes terreuses.' },
        { name: 'Musc Cachemire', origin: 'Accord Maison', intensity: 90, description: 'Peau chaude et sillage addictif.' },
      ],
    },
    performance: {
      longevity: 94,
      sillage: 91,
      hours: '16h – 20h',
      sillageLabel: 'Hypnotique & Velouté',
      bestMoment: 'Dîners Romantiques, Cérémonies & Soirées',
      season: 'Automne · Hiver · Soirs d’Été',
    },
    moodTags: ['sensuel', 'soiree', 'floral', 'intense'],
    rating: 4.9,
    reviewCount: 112,
    reviews: [
      {
        id: 'r3',
        author: 'Mariama Ndiaye',
        city: 'Dakar, Plateau',
        rating: 5,
        date: '19 Nov. 2026',
        title: 'Mon parfum signature définitif',
        comment:
          'Le flacon rubis avec l’étiquette noire et or est une œuvre d’art sur ma coiffeuse. La rose est envoûtante, jamais sucrée à l’excès. Commande réglée par Orange Money avec reçu instantané.',
        verified: true,
        paymentUsed: 'Orange Money',
      },
    ],
  },
  {
    id: 'ambre-du-desert',
    slug: 'ambre-du-desert',
    name: 'Ambre du Désert',
    subtitle: 'Extrait de Parfum · 34%',
    tagline: 'L’or liquide des dunes au crépuscule : ambre doré, benjoin du Siam et myrrhe chaude.',
    family: 'Ambré Épicé',
    concentration: 'Extrait de Parfum',
    concentrationPct: 34,
    macerationDays: 105,
    batchNumber: 'LOT N°019 — GRASSE',
    perfumer: 'Maître Parfumeur Henri Vasseur',
    image: '/images/bottle-ambre-desert.jpg',
    accentColor: '#E2A343',
    accentGlow: 'rgba(226, 163, 67, 0.32)',
    badge: 'Édition Soleil d’Or',
    isFeatured: true,
    engravable: true,
    description:
      'Notre plus haute concentration (34%). Ambre du Désert capture l’instant suspendu où le vent chaud des dunes caresse les résines brûlantes : benjoin liquoreux, fève tonka torréfiée, cannelle de Ceylan et labdanum solaire.',
    story:
      'Présenté dans son flacon carré architectural à capot brossé massif, Ambre du Désert célèbre la lumière dorée d’Afrique de l’Ouest au coucher du soleil — une chaleur souveraine qui habille la peau comme de la soie liquide.',
    sizes: [
      { ml: '50 ml', label: 'Flacon Voyage 50 ml', priceXof: 98000, priceEur: 149, stock: 7 },
      { ml: '100 ml', label: 'Flacon Signature 100 ml', priceXof: 155000, priceEur: 236, stock: 3, badge: 'Stock Rare' },
      { ml: '200 ml', label: 'Flacon Exception 200 ml', priceXof: 248000, priceEur: 378, stock: 2 },
    ],
    pyramid: {
      top: [
        { name: 'Cannelle de Ceylan', origin: 'Sri Lanka', intensity: 82, description: 'Épice dorée chaude et raffinée.' },
        { name: 'Cardamome Verte', origin: 'Guatemala', intensity: 76, description: 'Souffle aromatique frais-épicé.' },
        { name: 'Mandarine Confite', origin: 'Sicile', intensity: 66, description: 'Éclat solaire miellé.' },
      ],
      heart: [
        { name: 'Résine de Myrrhe', origin: 'Somalie', intensity: 92, description: 'Balsamique mystérieux et légèrement réglissé.' },
        { name: 'Benjoin du Siam', origin: 'Laos', intensity: 95, description: 'Baume doré aux nuances de miel et vanille.' },
        { name: 'Fleur d’Immortelle', origin: 'Corse', intensity: 74, description: 'Chaleur de sable doré brûlant.' },
      ],
      base: [
        { name: 'Ambre Doré Grand Cru', origin: 'Accord Maison', intensity: 99, description: 'Rayonnement ambré liquoreux d’une tenue prodigieuse.' },
        { name: 'Fève Tonka Torréfiée', origin: 'Venezuela', intensity: 88, description: 'Amande chaude et tabac blond doux.' },
        { name: 'Cèdre Fumée', origin: 'Virginie', intensity: 78, description: 'Ancrage sec qui équilibre la richesse.' },
      ],
    },
    performance: {
      longevity: 99,
      sillage: 96,
      hours: '20h+',
      sillageLabel: 'Solaire & Inoubliable',
      bestMoment: 'Grandes Occasions, Mariages & Soirées VIP',
      season: 'Toute l’année · Crépuscule',
    },
    moodTags: ['prestige', 'sensuel', 'intense', 'ambre'],
    rating: 5.0,
    reviewCount: 94,
    reviews: [
      {
        id: 'r4',
        author: 'Sébastien Kouassi',
        city: 'Abidjan, Marcory',
        rating: 5,
        date: '22 Nov. 2026',
        title: 'Une pure merveille ambrée',
        comment:
          '34% de concentration, deux sprays suffisent pour toute la journée et la soirée. L’emballage avec ruban de soie et le suivi en direct donnent vraiment l’impression d’acheter Place Vendôme.',
        verified: true,
        paymentUsed: 'Wave',
      },
    ],
  },
  {
    id: 'vanille-noire',
    slug: 'vanille-noire',
    name: 'Vanille Noire',
    subtitle: 'Extrait de Parfum · 30%',
    tagline: 'Gousse de Madagascar infusée au rhum ambré, tabac blond et bois de gaïac fumé.',
    family: 'Ambré Épicé',
    concentration: 'Extrait de Parfum',
    concentrationPct: 30,
    macerationDays: 80,
    batchNumber: 'LOT N°051 — GRASSE',
    perfumer: 'Claire-Élise Delacroix',
    image: '/images/bottle-vanille-noire.jpg',
    accentColor: '#B8844A',
    accentGlow: 'rgba(184, 132, 74, 0.28)',
    badge: 'Best-Seller',
    isFeatured: true,
    engravable: true,
    description:
      'Une vanille adulte, sombre et liquoreuse, loin des gourmandises enfantines. La gousse noire de Sava est macérée dans un absolu de rhum vieilli en fût de chêne, rehaussé de tabac blond miellé et de bois de gaïac légèrement fumé.',
    story:
      'Conçue comme un manteau de cachemire noir sur peau nue, Vanille Noire séduit par son contraste addictif entre la douceur balsamique et l’élégance boisée fumée.',
    sizes: [
      { ml: '50 ml', label: 'Flacon Voyage 50 ml', priceXof: 88000, priceEur: 134, stock: 14 },
      { ml: '100 ml', label: 'Flacon Signature 100 ml', priceXof: 132000, priceEur: 201, stock: 6, badge: 'Le plus choisi' },
      { ml: '200 ml', label: 'Flacon Exception 200 ml', priceXof: 215000, priceEur: 328, stock: 4 },
    ],
    pyramid: {
      top: [
        { name: 'Rhum Ambré Vieux', origin: 'Martinique', intensity: 84, description: 'Tête liquoreuse boisée immédiatement captivante.' },
        { name: 'Noix de Muscade', origin: 'Grenade', intensity: 68, description: 'Pincée chaude et aromatique.' },
      ],
      heart: [
        { name: 'Absolue Vanille Noire', origin: 'Sava, Madagascar', intensity: 98, description: 'Gousse charnue, sombre, légèrement cuirée.' },
        { name: 'Feuille de Tabac Blond', origin: 'Accord Maison', intensity: 86, description: 'Nuance miellée sèche et sophistiquée.' },
        { name: 'Orchidée Sombre', origin: 'Accord Floral', intensity: 70, description: 'Touche poudrée veloutée.' },
      ],
      base: [
        { name: 'Bois de Gaïac Fumé', origin: 'Paraguay', intensity: 88, description: 'Fumée douce de bois précieux.' },
        { name: 'Praline Brûlée', origin: 'Grasse', intensity: 74, description: 'Juste ce qu’il faut d’addiction ambrée.' },
        { name: 'Benjoin & Muscs', origin: 'Laos', intensity: 90, description: 'Sillage peau seconde irrésistible.' },
      ],
    },
    performance: {
      longevity: 95,
      sillage: 89,
      hours: '16h – 20h',
      sillageLabel: 'Addictif & Chaleureux',
      bestMoment: 'Dîners, Sorties Nocturnes & Rendez-vous',
      season: 'Automne · Hiver · Soirées',
    },
    moodTags: ['sensuel', 'ambre', 'soiree', 'signature'],
    rating: 4.9,
    reviewCount: 129,
    reviews: [
      {
        id: 'r5',
        author: 'Fatou Sow',
        city: 'Dakar, Mermoz',
        rating: 5,
        date: '11 Nov. 2026',
        title: 'Addictif sans être écœurant',
        comment:
          'Je cherchais une vanille vraiment luxe, boisée et chic. Vanille Noire est exactement ce que j’imaginais. Le site est tellement fluide et élégant !',
        verified: true,
        paymentUsed: 'Wave',
      },
    ],
  },
  {
    id: 'neroli-solaire',
    slug: 'neroli-solaire',
    name: 'Néroli Solaire',
    subtitle: 'Eau de Parfum · 24%',
    tagline: 'L’éclat cristallin de la fleur d’oranger, bergamote dorée et muscs blancs soyeux.',
    family: 'Frais & Solaire',
    concentration: 'Eau de Parfum Intense',
    concentrationPct: 24,
    macerationDays: 60,
    batchNumber: 'LOT N°064 — GRASSE',
    perfumer: 'Julien Moreau-Lacroix',
    image: '/images/bottle-neroli-solaire.jpg',
    accentColor: '#DFC78C',
    accentGlow: 'rgba(223, 199, 140, 0.28)',
    badge: 'Signature Jour',
    isFeatured: true,
    engravable: true,
    description:
      'Une fraîcheur haute couture pensée pour résister aux climats ensoleillés. Contrairement aux eaux fraîches fugaces, Néroli Solaire concentre 24% d’essences de néroli de Tunisie, de bergamote pressée à froid et d’ambroxan cristallin pour rayonner toute la journée.',
    story:
      'Imaginé pour les matins lumineux face à l’océan Atlantique ou en terrasse méditerranéenne, ce flacon champagne évoque le lin blanc frais, la peau chauffée au soleil et la sérénité absolue.',
    sizes: [
      { ml: '50 ml', label: 'Flacon Voyage 50 ml', priceXof: 79000, priceEur: 120, stock: 16 },
      { ml: '100 ml', label: 'Flacon Signature 100 ml', priceXof: 118000, priceEur: 180, stock: 9, badge: 'Idéal Climat Chaud' },
      { ml: '200 ml', label: 'Flacon Exception 200 ml', priceXof: 189000, priceEur: 288, stock: 5 },
    ],
    pyramid: {
      top: [
        { name: 'Bergamote Royale', origin: 'Calabre', intensity: 92, description: 'Éclat hespéridé vif et pétillant.' },
        { name: 'Petitgrain Bigarade', origin: 'Paraguay', intensity: 80, description: 'Fraîcheur verte croquante de feuille d’oranger.' },
        { name: 'Cédrat Blanc', origin: 'Corse', intensity: 76, description: 'Zeste lumineux ultra-propre.' },
      ],
      heart: [
        { name: 'Néroli Distillé Vapeur', origin: 'Nabeul, Tunisie', intensity: 96, description: 'Fleur d’oranger solaire, élégante et aérienne.' },
        { name: 'Jasmin Sambac', origin: 'Inde', intensity: 78, description: 'Satin floral lumineux.' },
        { name: 'Thé Blanc Impérial', origin: 'Fujian', intensity: 72, description: 'Sérénité délicate et raffinée.' },
      ],
      base: [
        { name: 'Muscs Blancs Coton', origin: 'Accord Maison', intensity: 88, description: 'Effet chemise en lin propre qui dure des heures.' },
        { name: 'Ambroxan Minéral', origin: 'Grasse', intensity: 85, description: 'Sillage aérien longue tenue sous la chaleur.' },
        { name: 'Bois de Cèdre Clair', origin: 'Atlas', intensity: 70, description: 'Structure élégante et discrète.' },
      ],
    },
    performance: {
      longevity: 84,
      sillage: 80,
      hours: '10h – 12h',
      sillageLabel: 'Lumineux & Aérien',
      bestMoment: 'Bureau, Journées Ensoleillées & Voyages',
      season: 'Printemps · Été · Climat Tropical',
    },
    moodTags: ['frais', 'jour', 'signature', 'elegant'],
    rating: 4.8,
    reviewCount: 86,
    reviews: [
      {
        id: 'r6',
        author: 'Olivier Mensah',
        city: 'Abidjan, Plateau',
        rating: 5,
        date: '09 Nov. 2026',
        title: 'Enfin un parfum frais qui tient sous 32°C',
        comment:
          'Je le porte au bureau tous les matins : propre, chic, raffiné et il tient jusqu’au soir malgré la chaleur d’Abidjan.',
        verified: true,
        paymentUsed: 'Carte Bancaire',
      },
    ],
  },
  {
    id: 'cuir-safran',
    slug: 'cuir-safran',
    name: 'Cuir & Safran',
    subtitle: 'Extrait de Parfum · 32%',
    tagline: 'Cuir sellier souple, safran incandescent et framboise fumée dans une allure magnétique.',
    family: 'Boisé & Oud',
    concentration: 'Extrait de Parfum',
    concentrationPct: 32,
    macerationDays: 90,
    batchNumber: 'LOT N°027 — GRASSE',
    perfumer: 'Maître Parfumeur Henri Vasseur',
    image: '/images/bottle-safran-cuir.jpg',
    accentColor: '#C85E32',
    accentGlow: 'rgba(200, 94, 50, 0.30)',
    badge: 'Audacieux',
    isFeatured: true,
    engravable: true,
    description:
      'Le charisme à l’état pur. Cuir & Safran associe l’odeur souple d’un cuir pleine fleur de maroquinerie parisienne aux filaments incandescents de safran rouge, adoucis par un cœur d’iris beurre et de bois de bouleau.',
    story:
      'Un parfum de caractère conçu pour les esprits visionnaires, créateurs et leaders qui assument une signature olfactive immédiatement reconnaissable.',
    sizes: [
      { ml: '50 ml', label: 'Flacon Voyage 50 ml', priceXof: 94000, priceEur: 143, stock: 8 },
      { ml: '100 ml', label: 'Flacon Signature 100 ml', priceXof: 142000, priceEur: 216, stock: 4, badge: 'Édition Atelier' },
      { ml: '200 ml', label: 'Flacon Exception 200 ml', priceXof: 230000, priceEur: 350, stock: 2 },
    ],
    pyramid: {
      top: [
        { name: 'Safran Incandescent', origin: 'Iran / Maroc', intensity: 94, description: 'Ouverture cuivrée, sèche et précieuse.' },
        { name: 'Thym Blanc', origin: 'Provence', intensity: 72, description: 'Tension aromatique chic.' },
      ],
      heart: [
        { name: 'Cuir Sellier Souple', origin: 'Accord Atelier', intensity: 96, description: 'Cuir fin velouté, jamais brut.' },
        { name: 'Beurre d’Iris Pallida', origin: 'Florence', intensity: 82, description: 'Poudré noble qui raffine le cuir.' },
        { name: 'Osmanthus Doré', origin: 'Chine', intensity: 74, description: 'Inflexion abricot-daim délicate.' },
      ],
      base: [
        { name: 'Bouleau Fumé', origin: 'Nordique', intensity: 86, description: 'Ombre boisée charismatique.' },
        { name: 'Vétiver Bourbon', origin: 'Haïti', intensity: 82, description: 'Élégance racinaire sèche.' },
        { name: 'Ambre Gris', origin: 'Accord Maison', intensity: 88, description: 'Tenue magistrale sur peau et tissus.' },
      ],
    },
    performance: {
      longevity: 96,
      sillage: 92,
      hours: '18h+',
      sillageLabel: 'Charismatique & Racé',
      bestMoment: 'Réunions Stratégiques, Galas & Soirées',
      season: 'Automne · Hiver · Soirs',
    },
    moodTags: ['prestige', 'boise', 'intense', 'signature'],
    rating: 4.9,
    reviewCount: 74,
    reviews: [
      {
        id: 'r7',
        author: 'Ibrahima Ba',
        city: 'Paris / Dakar',
        rating: 5,
        date: '17 Nov. 2026',
        title: 'Du niveau des plus grandes maisons de niche',
        comment:
          'Le cuir est d’une souplesse extraordinaire, le safran lui donne un relief incroyable. J’ai commandé depuis Paris en EUR pour offrir à mon frère à Dakar : livré le lendemain.',
        verified: true,
        paymentUsed: 'Carte Bancaire',
      },
    ],
  },
  {
    id: 'bois-ebene',
    slug: 'bois-ebene',
    name: 'Bois d’Ébène',
    subtitle: 'Extrait de Parfum · 30%',
    tagline: 'Vétiver d’Haïti, cyprès sombre, bois d’ébène fumé et cardamome glacée.',
    family: 'Boisé & Oud',
    concentration: 'Extrait de Parfum',
    concentrationPct: 30,
    macerationDays: 85,
    batchNumber: 'LOT N°033 — GRASSE',
    perfumer: 'Julien Moreau-Lacroix',
    image: '/images/bottle-bois-ebene.jpg',
    accentColor: '#5F8C4E',
    accentGlow: 'rgba(95, 140, 78, 0.28)',
    badge: 'Nouveauté 2026',
    isFeatured: false,
    engravable: true,
    description:
      'Une forêt sacrée après la pluie. Bois d’Ébène sculpte le vétiver d’Haïti, la mousse de chêne et le cyprès vert sombre autour d’un cœur d’ébène africain et de cardamome glacée : frais, mystérieux et souverainement élégant.',
    story:
      'Hommage aux bois précieux d’Afrique centrale et aux grands classiques boisés-verts parisiens, revisités dans une concentration Extrait moderne.',
    sizes: [
      { ml: '50 ml', label: 'Flacon Voyage 50 ml', priceXof: 89000, priceEur: 136, stock: 11 },
      { ml: '100 ml', label: 'Flacon Signature 100 ml', priceXof: 135000, priceEur: 205, stock: 7, badge: 'Nouveau' },
      { ml: '200 ml', label: 'Flacon Exception 200 ml', priceXof: 218000, priceEur: 332, stock: 3 },
    ],
    pyramid: {
      top: [
        { name: 'Cardamome Glacée', origin: 'Guatemala', intensity: 86, description: 'Fraîcheur épicée vive et architecturale.' },
        { name: 'Baie de Genièvre', origin: 'Balkans', intensity: 78, description: 'Coup de fouet aromatique vert.' },
      ],
      heart: [
        { name: 'Cyprès Sombre', origin: 'Toscane', intensity: 88, description: 'Verticalité résineuse vert-émeraude.' },
        { name: 'Sauge Sclarée', origin: 'Provence', intensity: 76, description: 'Élégance herbacée raffinée.' },
      ],
      base: [
        { name: 'Accord Bois d’Ébène', origin: 'Afrique Centrale', intensity: 95, description: 'Bois noir dense, lisse et profond.' },
        { name: 'Vétiver Fumé', origin: 'Haïti', intensity: 92, description: 'Racines nobles terreuses et élégantes.' },
        { name: 'Mousse de Chêne', origin: 'Grasse', intensity: 80, description: 'Signature chyprée intemporelle.' },
      ],
    },
    performance: {
      longevity: 91,
      sillage: 86,
      hours: '14h – 16h',
      sillageLabel: 'Distingué & Architectural',
      bestMoment: 'Affaires, Jour & Soirées Élégantes',
      season: 'Toute l’année',
    },
    moodTags: ['boise', 'frais', 'jour', 'elegant'],
    rating: 4.8,
    reviewCount: 53,
    reviews: [
      {
        id: 'r8',
        author: 'Moussa Traoré',
        city: 'Bamako / Dakar',
        rating: 5,
        date: '25 Nov. 2026',
        title: 'Original, boisé et incroyablement classe',
        comment:
          'Change des parfums sucrés que tout le monde porte. Le vétiver vert et l’ébène donnent une prestance unique.',
        verified: true,
        paymentUsed: 'Orange Money',
      },
    ],
  },
  {
    id: 'ecrin-decouverte',
    slug: 'ecrin-decouverte',
    name: 'L’Écrin Découverte',
    subtitle: 'Coffret 5 × 10 ml · Extraits',
    tagline: 'Nos cinq créations iconiques réunies dans un écrin en velours noir embossé à l’or fin.',
    family: 'Coffrets',
    concentration: '5 Extraits de Parfum',
    concentrationPct: 30,
    macerationDays: 90,
    batchNumber: 'ÉDITION COLLECTOR 2026',
    perfumer: 'Collection Maison Aurel',
    image: '/images/coffret-decouverte.jpg',
    accentColor: '#E6C994',
    accentGlow: 'rgba(230, 201, 148, 0.28)',
    badge: 'Idée Cadeau VIP',
    isFeatured: true,
    engravable: false,
    description:
      'L’initiation ultime à la Haute Parfumerie Maison Aurel. Inclut 5 vaporisateurs de sac en verre lourd de 10 ml (Oud Royal, Rose Nocturne, Cuir & Safran, Néroli Solaire et Bois d’Ébène) accompagnés d’un bon privilège de 15 000 FCFA valable sur votre prochain flacon 100 ml.',
    story:
      'Pensé pour découvrir chaque sillage sur votre peau au fil de la journée ou pour offrir un présent inoubliable, livré dans un coffret rigide aimanté doublé de velours noir.',
    sizes: [
      { ml: '5 × 10 ml', label: 'L’Écrin 5 Extraits (50 ml total)', priceXof: 55000, priceEur: 84, stock: 19, badge: '+ Bon 15 000 FCFA offert' },
      { ml: '5 × 10 ml + Gravure', label: 'Écrin + Plaque Laiton Gravée', priceXof: 65000, priceEur: 99, stock: 8, badge: 'Cadeau Sur-Mesure' },
    ],
    pyramid: {
      top: [
        { name: 'Néroli Solaire & Cuir Safran', origin: 'Jour & Audace', intensity: 85, description: 'Éclat méditerranéen et épices incandescentes.' },
      ],
      heart: [
        { name: 'Rose Nocturne & Bois d’Ébène', origin: 'Clair-Obscur', intensity: 92, description: 'Velours floral pourpre et vétiver architectural.' },
      ],
      base: [
        { name: 'Oud Royal 32%', origin: 'L’Icône', intensity: 98, description: 'La signature souveraine de la Maison.' },
      ],
    },
    performance: {
      longevity: 95,
      sillage: 90,
      hours: '12h – 20h',
      sillageLabel: '5 Signatures Complètes',
      bestMoment: 'Découverte, Voyages & Cadeaux d’Affaires',
      season: '4 Saisons',
    },
    moodTags: ['cadeau', 'signature', 'prestige'],
    rating: 5.0,
    reviewCount: 164,
    reviews: [
      {
        id: 'r9',
        author: 'Ndeye Fatou Fall',
        city: 'Dakar, Fann Résidence',
        rating: 5,
        date: '20 Nov. 2026',
        title: 'Le cadeau parfait — effet waouh garanti',
        comment:
          'Offert à mon mari pour son anniversaire, il était bluffé par la qualité du coffret. Grâce au bon de 15 000 FCFA inclus, il a déjà commandé Oud Royal en 100 ml !',
        verified: true,
        paymentUsed: 'Wave',
      },
    ],
  },
];

export const PROMO_CODES: Record<string, { discountPct: number; label: string }> = {
  AUREL10: { discountPct: 10, label: 'Privilège Bienvenue (-10%)' },
  VIP2026: { discountPct: 15, label: 'Cercle Privé VIP (-15%)' },
  DAKAR: { discountPct: 10, label: 'Offre Boutique Dakar (-10%)' },
  ABIDJAN: { discountPct: 10, label: 'Offre Boutique Abidjan (-10%)' },
};

export const OLFACTORY_FAMILIES: OlfactoryFamily[] = [
  'Boisé & Oud',
  'Floral Noir',
  'Ambré Épicé',
  'Frais & Solaire',
  'Coffrets',
];

export const BOUTIQUES = [
  {
    city: 'Dakar',
    district: 'Almadies · Route de Ngor',
    address: 'Villa 14, Résidence Les Terrasses d’Or',
    hours: 'Lun – Dim · 10h00 – 21h00',
    phone: '+221 77 840 12 00',
    delivery: 'Livraison coursier VIP en 2h',
  },
  {
    city: 'Abidjan',
    district: 'Cocody · Riviera Golf',
    address: 'Galerie Lumière, Boulevard de France',
    hours: 'Lun – Dim · 10h00 – 20h30',
    phone: '+225 07 89 45 10 00',
    delivery: 'Livraison coursier VIP en 2h',
  },
  {
    city: 'Paris',
    district: '8e Arr. · Triangle d’Or',
    address: '28 Rue François 1er, 75008 Paris',
    hours: 'Mar – Sam · 10h30 – 19h30',
    phone: '+33 1 42 68 90 12',
    delivery: 'Expédition DHL Express 24h/48h',
  },
];
