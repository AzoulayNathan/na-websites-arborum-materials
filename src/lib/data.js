export const products = [
  {
    id: 'quiet-panel',
    name: 'Arborum Quiet Panel',
    category: { en: 'Acoustic wall panel', fr: 'Panneau mural acoustique' },
    desc: {
      en: 'A bio-based acoustic wall panel designed to soften sound, add tactile depth and support calm interior atmospheres.',
      fr: 'Un panneau mural acoustique biosourcé conçu pour adoucir le son, apporter de la profondeur tactile et soutenir des atmosphères intérieures apaisées.'
    },
    headline: { en: 'Acoustic warmth for high-use interiors.', fr: 'Une chaleur acoustique pour les intérieurs à usage intensif.' },
    tags: ['acoustic', 'wall', 'hotel', 'workplace'],
    tone: 'warm',
    performance: ['acoustic', 'modular'],
    availability: 'standard',
    applications: ['hotel', 'workplace', 'restaurant'],
    specs: { format: '600×1200 / 1200×2400 mm', thickness: '18–32 mm', mounting: 'Adhesive, rail or concealed fixing', finish: 'Natural fiber surface', acoustic: 'Wall absorption support', custom: 'Available on request' },
    color: '#B9825B',
  },
  {
    id: 'line-system',
    name: 'Arborum Line System',
    category: { en: 'Linear wall cladding', fr: 'Revêtement mural linéaire' },
    desc: {
      en: 'Precise linear wall cladding that brings rhythm and warmth to corridors, lobbies and transition spaces.',
      fr: 'Un revêtement mural linéaire qui apporte rythme et chaleur aux couloirs, halls et espaces de transition.'
    },
    headline: { en: 'Linear rhythm for architectural walls.', fr: 'Un rythme linéaire pour des murs architecturaux.' },
    tags: ['cladding', 'wall', 'hotel', 'cultural'],
    tone: 'neutral',
    performance: ['modular', 'lightweight'],
    availability: 'standard',
    applications: ['hotel', 'restaurant', 'cultural', 'residential'],
    specs: { format: '150×2400 mm strips', thickness: '12–18 mm', mounting: 'Rail system', finish: 'Matte grain', acoustic: 'Indirect support', custom: 'Custom lengths' },
    color: '#C9A46D',
  },
  {
    id: 'grain-tile',
    name: 'Arborum Grain Tile',
    category: { en: 'Modular decorative tile', fr: 'Carreau décoratif modulaire' },
    desc: {
      en: 'A tactile modular tile with natural grain texture for feature walls, retail displays and residential accents.',
      fr: 'Un carreau modulaire tactile avec texture grain naturel pour murs d\'accent, retail et intérieurs résidentiels.'
    },
    headline: { en: 'Tactile grain for accent surfaces.', fr: 'Un grain tactile pour surfaces d\'accent.' },
    tags: ['decorative', 'tile', 'retail', 'residential'],
    tone: 'natural',
    performance: ['modular', 'custom'],
    availability: 'standard',
    applications: ['retail', 'residential', 'cultural'],
    specs: { format: '300×300 / 600×600 mm', thickness: '8–14 mm', mounting: 'Adhesive', finish: 'Textured grain', acoustic: 'N/A', custom: 'Custom tones' },
    color: '#6E7A68',
  },
  {
    id: 'soft-baffle',
    name: 'Arborum Soft Baffle',
    category: { en: 'Suspended acoustic baffle', fr: 'Baffle acoustique suspendu' },
    desc: {
      en: 'A ceiling-mounted acoustic baffle designed to calm open-plan acoustics without visual clutter.',
      fr: 'Un baffle acoustique suspendu conçu pour apaiser l\'acoustique des espaces ouverts sans encombrement visuel.'
    },
    headline: { en: 'Quiet overhead, clear below.', fr: 'Du calme au-dessus, de la clarté en dessous.' },
    tags: ['acoustic', 'ceiling', 'workplace', 'restaurant'],
    tone: 'soft',
    performance: ['acoustic', 'lightweight'],
    availability: 'standard',
    applications: ['workplace', 'restaurant'],
    specs: { format: '200×1200 mm', thickness: '40 mm', mounting: 'Suspension wire', finish: 'Soft fiber wrap', acoustic: 'Ceiling absorption', custom: 'Custom colors' },
    color: '#A8B5A0',
  },
  {
    id: 'curve-panel',
    name: 'Arborum Curve Panel',
    category: { en: 'Curved acoustic panel', fr: 'Panneau acoustique courbé' },
    desc: {
      en: 'Curved acoustic panel for hospitality and lounge spaces requiring soft geometry and sound management.',
      fr: 'Panneau acoustique courbé pour espaces hôteliers et lounges nécessitant des géométries douces et une gestion sonore.'
    },
    headline: { en: 'Soft geometry, serious acoustic function.', fr: 'Géométrie douce, fonction acoustique sérieuse.' },
    tags: ['acoustic', 'wall', 'hotel', 'hospitality'],
    tone: 'warm',
    performance: ['acoustic', 'custom'],
    availability: 'made-to-order',
    applications: ['hotel', 'restaurant'],
    specs: { format: 'Custom radius', thickness: '22–36 mm', mounting: 'Concealed fixing', finish: 'Natural fiber', acoustic: 'Curved absorption', custom: 'Project-specific' },
    color: '#B9825B',
  },
  {
    id: 'studio-palette',
    name: 'Arborum Studio Palette',
    category: { en: 'Curated material palette', fr: 'Palette matière sélectionnée' },
    desc: {
      en: 'A curated sample set for architects and designers seeking to define a material direction early in the project.',
      fr: 'Un jeu d\'échantillons sélectionnés pour architectes et designers souhaitant définir une direction matière en amont du projet.'
    },
    headline: { en: 'A starting point for material decisions.', fr: 'Un point de départ pour les décisions matière.' },
    tags: ['palette', 'sample', 'all'],
    tone: 'neutral',
    performance: ['custom'],
    availability: 'sample',
    applications: ['hotel', 'workplace', 'retail', 'residential'],
    specs: { format: 'A5 sample cards', thickness: 'Various', mounting: 'N/A', finish: 'Multiple', acoustic: 'N/A', custom: 'Project-aligned' },
    color: '#C9A46D',
  },
  {
    id: 'retail-rail',
    name: 'Arborum Retail Rail',
    category: { en: 'Modular wall surface', fr: 'Surface murale modulaire' },
    desc: {
      en: 'A durable, modular wall surface designed for retail environments that need frequent display changes.',
      fr: 'Surface murale modulaire durable conçue pour les environnements retail nécessitant des changements d\'affichage fréquents.'
    },
    headline: { en: 'Display walls that last beyond the season.', fr: 'Des murs d\'affichage qui durent au-delà de la saison.' },
    tags: ['modular', 'wall', 'retail'],
    tone: 'deep',
    performance: ['modular', 'lightweight'],
    availability: 'standard',
    applications: ['retail'],
    specs: { format: '600×1200 mm', thickness: '14 mm', mounting: 'Rail + clip', finish: 'Matte tactile', acoustic: 'N/A', custom: 'Brand colors' },
    color: '#3A2A22',
  },
  {
    id: 'calm-board',
    name: 'Arborum Calm Board',
    category: { en: 'Large-format acoustic board', fr: 'Panneau acoustique grand format' },
    desc: {
      en: 'Large-format neutral acoustic board for workplace walls, meeting rooms and quiet zones.',
      fr: 'Panneau acoustique grand format neutre pour murs de bureau, salles de réunion et zones calmes.'
    },
    headline: { en: 'Broad, calm surfaces for focused environments.', fr: 'De larges surfaces calmes pour des environnements concentrés.' },
    tags: ['acoustic', 'wall', 'workplace'],
    tone: 'soft',
    performance: ['acoustic', 'modular'],
    availability: 'standard',
    applications: ['workplace'],
    specs: { format: '1200×2400 mm', thickness: '24–32 mm', mounting: 'Rail system', finish: 'Flat matte', acoustic: 'Full-wall absorption', custom: 'Custom sizes' },
    color: '#EFE8DD',
  },
];

export const projects = [
  {
    id: 'maison-valette',
    name: 'Maison Valette Hotel',
    location: 'Lyon, France',
    sector: { en: 'Hospitality', fr: 'Hôtellerie' },
    materials: ['Quiet Panel', 'Curve Panel'],
    challenge: {
      en: 'Reduce corridor harshness while preserving a warm boutique-hotel atmosphere.',
      fr: 'Réduire la dureté des couloirs tout en préservant une atmosphère chaleureuse de boutique-hôtel.'
    },
    outcome: {
      en: 'A calmer transition between rooms, lounge and reception areas.',
      fr: 'Une transition plus douce entre les chambres, le salon et la réception.'
    },
    color: '#B9825B',
  },
  {
    id: 'northline-workspace',
    name: 'Northline Workspace',
    location: 'Copenhagen, Denmark',
    sector: { en: 'Workplace', fr: 'Bureaux' },
    materials: ['Calm Board', 'Soft Baffle'],
    challenge: {
      en: 'Create focused work zones without visual heaviness.',
      fr: 'Créer des zones de travail concentré sans lourdeur visuelle.'
    },
    outcome: {
      en: 'A softer acoustic landscape with modular surface logic.',
      fr: 'Un paysage acoustique plus doux avec une logique de surface modulaire.'
    },
    color: '#A8B5A0',
  },
  {
    id: 'studio-elan',
    name: 'Studio Élan Retail',
    location: 'Paris, France',
    sector: { en: 'Retail', fr: 'Retail' },
    materials: ['Retail Rail', 'Grain Tile'],
    challenge: {
      en: 'Build display walls that feel tactile and premium.',
      fr: 'Créer des murs d\'affichage tactiles et premium.'
    },
    outcome: {
      en: 'A retail backdrop that supports both product visibility and brand atmosphere.',
      fr: 'Un décor retail qui soutient la visibilité des produits et l\'atmosphère de marque.'
    },
    color: '#3A2A22',
  },
  {
    id: 'greywell-club',
    name: 'The Greywell Club',
    location: 'London, UK',
    sector: { en: 'Hospitality', fr: 'Hôtellerie' },
    materials: ['Line System'],
    challenge: {
      en: 'Add warmth to a members\' lounge without overdecorating.',
      fr: 'Apporter de la chaleur à un salon de membres sans surcharger la décoration.'
    },
    outcome: {
      en: 'Layered texture and visual calm.',
      fr: 'Texture en couches et calme visuel.'
    },
    color: '#C9A46D',
  },
  {
    id: 'atelier-norr',
    name: 'Atelier Norr Offices',
    location: 'Stockholm, Sweden',
    sector: { en: 'Studio / Workspace', fr: 'Studio / Bureaux' },
    materials: ['Studio Palette'],
    challenge: {
      en: 'Create a material identity across meeting rooms and shared areas.',
      fr: 'Créer une identité matière à travers les salles de réunion et espaces partagés.'
    },
    outcome: {
      en: 'Consistent atmosphere with adaptable sample-led decisions.',
      fr: 'Une atmosphère cohérente grâce à des décisions guidées par les échantillons.'
    },
    color: '#6E7A68',
  },
  {
    id: 'villa-orme',
    name: 'Villa Orme',
    location: 'Provence, France',
    sector: { en: 'Private residence', fr: 'Résidence privée' },
    materials: ['Grain Tile', 'Line System'],
    challenge: {
      en: 'Introduce texture while preserving architectural restraint.',
      fr: 'Introduire de la texture tout en préservant la retenue architecturale.'
    },
    outcome: {
      en: 'Quiet material depth across living and transition spaces.',
      fr: 'Profondeur matérielle discrète à travers les espaces de vie et de transition.'
    },
    color: '#EFE8DD',
  },
];

export const applications = [
  {
    id: 'hotel',
    name: { en: 'Hotels', fr: 'Hôtels' },
    desc: {
      en: 'Corridors, lounges, reception areas and rooms need materials that feel premium, durable and calm.',
      fr: 'Couloirs, salons, réceptions et chambres demandent des matériaux premium, durables et apaisants.'
    },
    products: ['quiet-panel', 'line-system', 'curve-panel'],
    icon: 'hotel',
  },
  {
    id: 'workplace',
    name: { en: 'Workplaces', fr: 'Bureaux' },
    desc: {
      en: 'Focused environments require surfaces that support acoustic comfort without turning offices into sterile boxes.',
      fr: 'Les environnements de travail exigent des surfaces qui soutiennent le confort acoustique sans rendre les bureaux froids ou standardisés.'
    },
    products: ['calm-board', 'quiet-panel', 'soft-baffle'],
    icon: 'workplace',
  },
  {
    id: 'retail',
    name: { en: 'Retail', fr: 'Retail' },
    desc: {
      en: 'Retail surfaces must carry atmosphere, brand identity and daily use.',
      fr: 'Les surfaces retail doivent porter l\'atmosphère, l\'identité de marque et l\'usage quotidien.'
    },
    products: ['retail-rail', 'grain-tile', 'studio-palette'],
    icon: 'retail',
  },
  {
    id: 'restaurant',
    name: { en: 'Restaurants', fr: 'Restaurants' },
    desc: {
      en: 'Warmth, sound and texture shape the entire dining experience.',
      fr: 'Chaleur, son et texture façonnent toute l\'expérience du lieu.'
    },
    products: ['curve-panel', 'line-system', 'soft-baffle'],
    icon: 'restaurant',
  },
  {
    id: 'cultural',
    name: { en: 'Cultural spaces', fr: 'Espaces culturels' },
    desc: {
      en: 'Galleries, libraries and cultural interiors need quiet presence and material restraint.',
      fr: 'Galeries, bibliothèques et lieux culturels demandent une présence calme et une vraie retenue matérielle.'
    },
    products: ['calm-board', 'grain-tile'],
    icon: 'cultural',
  },
  {
    id: 'residential',
    name: { en: 'Private residences', fr: 'Résidences privées' },
    desc: {
      en: 'Residential projects benefit from tactile materials that feel calm rather than decorative.',
      fr: 'Les projets résidentiels gagnent à intégrer des matériaux tactiles, calmes plutôt que décoratifs.'
    },
    products: ['studio-palette', 'grain-tile', 'line-system'],
    icon: 'residential',
  },
];

export const articles = [
  { id: 1, title: { en: 'Why acoustic comfort is a material decision', fr: 'Pourquoi le confort acoustique est une décision matière' }, category: { en: 'Acoustics', fr: 'Acoustique' }, excerpt: { en: 'Sound quality in interiors starts with the surfaces that line the space.', fr: 'La qualité sonore des intérieurs commence avec les surfaces qui habillent l\'espace.' }, readTime: 6 },
  { id: 2, title: { en: 'How to specify tactile surfaces for hospitality', fr: 'Comment prescrire des surfaces tactiles en hôtellerie' }, category: { en: 'Specification', fr: 'Prescription' }, excerpt: { en: 'A guide for architects working on hotel and hospitality specifications.', fr: 'Un guide pour les architectes travaillant sur des prescriptions hôtelières.' }, readTime: 8 },
  { id: 3, title: { en: 'Bio-based does not mean rustic', fr: 'Biosourcé ne veut pas dire rustique' }, category: { en: 'Material intelligence', fr: 'Intelligence matière' }, excerpt: { en: 'Challenging assumptions about natural materials in premium interiors.', fr: 'Remettre en question les idées reçues sur les matériaux naturels dans les intérieurs premium.' }, readTime: 5 },
  { id: 4, title: { en: 'Designing retail walls that age well', fr: 'Concevoir des murs retail qui vieillissent bien' }, category: { en: 'Retail', fr: 'Retail' }, excerpt: { en: 'Durable surfaces that maintain brand atmosphere across seasons.', fr: 'Des surfaces durables qui maintiennent l\'atmosphère de marque saison après saison.' }, readTime: 7 },
  { id: 5, title: { en: 'Material palettes: how to reduce visual fatigue', fr: 'Palettes matière : réduire la fatigue visuelle' }, category: { en: 'Design', fr: 'Design' }, excerpt: { en: 'Curated material selections that create calm rather than competition.', fr: 'Des sélections matière qui créent le calme plutôt que la compétition visuelle.' }, readTime: 4 },
  { id: 6, title: { en: 'What architects should ask before choosing acoustic panels', fr: 'Ce que les architectes devraient vérifier avant de choisir des panneaux acoustiques' }, category: { en: 'Specification', fr: 'Prescription' }, excerpt: { en: 'Key questions for specifying acoustic surfaces in commercial projects.', fr: 'Questions clés pour la prescription de surfaces acoustiques en projets commerciaux.' }, readTime: 6 },
];

export const faqs = [
  { q: { en: 'Can I request physical samples?', fr: 'Puis-je demander des échantillons physiques ?' }, a: { en: 'Yes. Tell us about your project and we will prepare a relevant sample selection. Sample availability may depend on project type and region.', fr: 'Oui. Présentez-nous votre projet et nous préparerons une sélection d\'échantillons adaptée. La disponibilité peut dépendre du type de projet et de la région.' } },
  { q: { en: 'Are the panels suitable for hospitality projects?', fr: 'Les panneaux conviennent-ils aux projets hôteliers ?' }, a: { en: 'Many of our surfaces are designed with hospitality durability and atmosphere in mind. We recommend discussing your project requirements with our specification team.', fr: 'Beaucoup de nos surfaces sont conçues pour la durabilité et l\'atmosphère hôtelière. Nous vous recommandons d\'échanger sur vos besoins avec notre équipe prescription.' } },
  { q: { en: 'Can Arborum materials be customized?', fr: 'Les matériaux Arborum peuvent-ils être personnalisés ?' }, a: { en: 'Custom tones, formats and finishes are available on request for qualifying projects. Contact us for details.', fr: 'Des teintes, formats et finitions personnalisés sont disponibles sur demande pour les projets qualifiés. Contactez-nous pour en savoir plus.' } },
  { q: { en: 'Are acoustic properties documented?', fr: 'Les propriétés acoustiques sont-elles documentées ?' }, a: { en: 'Yes. Acoustic notes and indicative performance data are available in our technical library. For specific project requirements, our team can provide guidance.', fr: 'Oui. Les notes acoustiques et données de performance indicatives sont disponibles dans notre bibliothèque technique. Pour des besoins spécifiques, notre équipe peut vous accompagner.' } },
  { q: { en: 'Do you support architects during specification?', fr: 'Accompagnez-vous les architectes pendant la prescription ?' }, a: { en: 'Yes. Our specification team supports architects with technical data, sample preparation and project-specific recommendations.', fr: 'Oui. Notre équipe prescription accompagne les architectes avec des données techniques, la préparation d\'échantillons et des recommandations adaptées au projet.' } },
];

export const moodOptions = [
  { id: 'calm', name: { en: 'Calm', fr: 'Calme' }, product: 'quiet-panel', colors: ['#EFE8DD', '#A8B5A0', '#C9A46D'], app: { en: 'Reception areas, hotel corridors', fr: 'Espaces d\'accueil, couloirs d\'hôtel' } },
  { id: 'warm', name: { en: 'Warm', fr: 'Chaleureuse' }, product: 'curve-panel', colors: ['#B9825B', '#C9A46D', '#3A2A22'], app: { en: 'Lounges, dining areas', fr: 'Salons, espaces de restauration' } },
  { id: 'focused', name: { en: 'Focused', fr: 'Concentrée' }, product: 'calm-board', colors: ['#EFE8DD', '#6E7A68', '#FAF7F1'], app: { en: 'Workplaces, meeting rooms', fr: 'Bureaux, salles de réunion' } },
  { id: 'intimate', name: { en: 'Intimate', fr: 'Intime' }, product: 'line-system', colors: ['#3A2A22', '#B9825B', '#171513'], app: { en: 'Members clubs, private dining', fr: 'Clubs privés, salles à manger privées' } },
  { id: 'textured', name: { en: 'Textured', fr: 'Texturée' }, product: 'grain-tile', colors: ['#6E7A68', '#C9A46D', '#A8B5A0'], app: { en: 'Retail, galleries', fr: 'Retail, galeries' } },
  { id: 'natural', name: { en: 'Natural', fr: 'Naturelle' }, product: 'studio-palette', colors: ['#A8B5A0', '#EFE8DD', '#6E7A68'], app: { en: 'Residential, wellness', fr: 'Résidentiel, bien-être' } },
];

export const technicalDocs = [
  { id: 1, title: { en: 'Product Data Sheet', fr: 'Fiche technique produit' }, product: 'All products', type: 'datasheet', lang: 'en/fr' },
  { id: 2, title: { en: 'Installation Guide', fr: 'Guide de pose' }, product: 'Quiet Panel', type: 'guide', lang: 'en/fr' },
  { id: 3, title: { en: 'Care & Maintenance Guide', fr: 'Guide d\'entretien' }, product: 'All products', type: 'care', lang: 'en/fr' },
  { id: 4, title: { en: 'Finish Chart', fr: 'Nuancier de finitions' }, product: 'All products', type: 'finish', lang: 'en/fr' },
  { id: 5, title: { en: 'Acoustic Notes', fr: 'Notes acoustiques' }, product: 'Acoustic products', type: 'acoustic', lang: 'en/fr' },
  { id: 6, title: { en: 'Sample Specification Text', fr: 'Texte de prescription type' }, product: 'All products', type: 'specification', lang: 'en/fr' },
  { id: 7, title: { en: 'Sustainability Overview', fr: 'Synthèse responsabilité' }, product: 'All products', type: 'sustainability', lang: 'en/fr' },
];