export type CakeCategory = 'All Designs' | 'Floral & Botanical' | 'Sculptural Minimal' | 'Classic Tiered';

export type TierOption = {
  label: string;
  servings: string;
  multiplier: number;
};

export type WeddingCake = {
  id: string;
  name: string;
  category: Exclude<CakeCategory, 'All Designs'>;
  finish: string;
  basePrice: number;
  servingsRange: string;
  leadTime: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  story: string;
  recommendedPairings: string[];
  details: string[];
};

export type MenuCategory =
  | 'All Menu'
  | 'Celebration Cakes'
  | 'Pastries & Tarts'
  | 'Macarons & Bites'
  | 'Tasting Boxes';

export type MenuItem = {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Menu'>;
  price: number;
  unit: string;
  dietary?: string;
  description: string;
  featured?: boolean;
};

export type FlavorPairing = {
  id: string;
  name: string;
  sponge: string;
  filling: string;
  buttercream: string;
};

export const HERO_IMAGE = '/src/assets/images/hero_wedding_cake_1798206873972.jpg';
export const MENU_SHOWCASE_IMAGE = '/src/assets/images/menu_french_pastries_1798206876627.jpg';
export const STUDIO_CRAFT_IMAGE = '/src/assets/images/studio_baking_craft_1798206878229.jpg';

export const TIER_OPTIONS: TierOption[] = [
  { label: 'Two-Tier Intimate', servings: '35–50 guests', multiplier: 0.85 },
  { label: 'Three-Tier Signature', servings: '70–95 guests', multiplier: 1.0 },
  { label: 'Four-Tier Grand', servings: '110–150 guests', multiplier: 1.38 },
];

export const WEDDING_CAKES: WeddingCake[] = [
  {
    id: 'meadow-cosmos',
    name: 'Meadow Pressed Botanical',
    category: 'Floral & Botanical',
    finish: 'Textured Swiss meringue',
    basePrice: 680,
    servingsRange: '60–110 guests',
    leadTime: '6 weeks notice',
    image: '/src/assets/images/cake_botanical_tier_1798206877096.jpg',
    imageAlt: 'Three-tier ivory buttercream wedding cake decorated with pressed white garden flowers and subtle gold leaf on a stoneware pedestal',
    shortDescription: 'Softly palette-knifed buttercream finished with pressed white garden blooms and delicate gold leaf.',
    story: 'Designed for sunlit garden and conservatory receptions, each tier is hand-textured with silky Swiss meringue buttercream and dressed in organically pressed cosmos, hydrangea petals, and a whisper of 24-karat edible gold leaf.',
    recommendedPairings: [
      'Elderflower Lemon & White Chocolate',
      'Vanilla Bean & Fresh Raspberry Compote',
      'Champagne Sponge & Peach Curd',
    ],
    details: [
      'Choice of up to three distinct tier flavors',
      'Edible pressed botanicals sourced seasonally',
      'Includes cake stand styling guidance & venue delivery',
    ],
  },
  {
    id: 'alabaster-pleat',
    name: 'Alabaster Pleat Monograph',
    category: 'Sculptural Minimal',
    finish: 'Architectural fluted fondant',
    basePrice: 740,
    servingsRange: '45–120 guests',
    leadTime: '6 weeks notice',
    image: '/src/assets/images/cake_sculptural_modern_1798206876599.jpg',
    imageAlt: 'Minimalist two-tier pleated white fondant wedding cake on a marble plinth in soft natural daylight',
    shortDescription: 'Crisp fluted vertical pleats crafted by hand for modern galleries and candlelit dining rooms.',
    story: 'Inspired by classical limestone columns and tailored silk drapery, Alabaster Pleat pairs clean architectural proportions with velvety white-chocolate ganache underneath finely scored porcelain-white sugar paste.',
    recommendedPairings: [
      'Cardamom Almond & Honeyed Fig',
      'Dark Valrhona Chocolate & Salted Caramel',
      'Earl Grey & Blackberry Mascarpone',
    ],
    details: [
      'Precision fluted paneling over Belgian chocolate ganache',
      'Available in matte alabaster, warm ivory, or stone tint',
      'Optional extended height dummy tiers for grand displays',
    ],
  },
  {
    id: 'atelier-lambeth',
    name: 'Heritage Lambeth Lace',
    category: 'Classic Tiered',
    finish: 'Intricate royal icing piping',
    basePrice: 820,
    servingsRange: '75–140 guests',
    leadTime: '8 weeks notice',
    image: '/src/assets/images/cake_classic_romance_1798206875954.jpg',
    imageAlt: 'Classic three-tier Lambeth-style piped ivory wedding cake with shell borders, swags, and sugar pearl details',
    shortDescription: 'Layered Victorian swags, shell borders, and fine sugar pearls crowned with handmade sugar roses.',
    story: 'A timeless homage to heirloom patisserie artistry. Over ten hours of delicate hand-piping build three-dimensional garlands, dotted drapery, and lace scallops crowned with an ivory sugar-rose bouquet.',
    recommendedPairings: [
      'Pistachio Rose & Raspberry Conserve',
      'Brown Butter Vanilla & Lemon Curd',
      'Red Velvet & Whipped Mascarpone Cream',
    ],
    details: [
      'Full hand-piped double-swag Lambeth detailing',
      'Keepsake sugar floral topper crafted in studio',
      'White-glove tiered assembly on-site at your venue',
    ],
  },
  {
    id: 'sovereign-wafer',
    name: 'Sovereign Wafer Cascade',
    category: 'Floral & Botanical',
    finish: 'Velvet fondant & wafer paper',
    basePrice: 1180,
    servingsRange: '110–160 guests',
    leadTime: '10 weeks notice',
    image: HERO_IMAGE,
    imageAlt: 'Four-tier couture ivory wedding cake adorned with cascading hand-sculpted wafer paper roses in ivory and taupe tones',
    shortDescription: 'Our signature four-tier centerpiece with cascading hand-tinted wafer-paper roses and leaves.',
    story: 'Crafted as the focal point of an evening reception, Sovereign Wafer Cascade rises across four generous tiers wrapped in seamless matte ivory fondant and framed by bespoke wafer-paper garden roses toned to match your bridal florals.',
    recommendedPairings: [
      'Champagne Sponge & Wild Strawberry',
      'Hazelnut Praline & Dark Chocolate Ganache',
      'Lemon Verbena & Blueberry Compote',
    ],
    details: [
      'Custom color-matched wafer paper rose installation',
      'Internal structural doweling for safe travel & cutting',
      'Complimentary anniversary top-tier preservation guide',
    ],
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Celebration Cakes
  {
    id: 'menu-vanilla-raspberry',
    name: 'Madagascar Vanilla & Raspberry Layer Cake',
    category: 'Celebration Cakes',
    price: 78,
    unit: '6-inch (serves 12)',
    description: 'Three tender vanilla bean sponge layers filled with tart house-simmered raspberry compote and Swiss meringue buttercream.',
    featured: true,
  },
  {
    id: 'menu-pistachio-rose',
    name: 'Sicilian Pistachio & Orange Blossom Cake',
    category: 'Celebration Cakes',
    price: 92,
    unit: '6-inch (serves 12)',
    description: 'Toasted pistachio crumb paired with lightly whipped orange-blossom mascarpone and crushed emerald pistachios.',
  },
  {
    id: 'menu-chocolate-hazelnut',
    name: 'Dark Chocolate & Piedmont Hazelnut Gateau',
    category: 'Celebration Cakes',
    price: 88,
    unit: '6-inch (serves 12)',
    description: 'Rich 70% dark cocoa sponge layered with silky praline feuilletine crunch and whipped chocolate ganache.',
  },
  {
    id: 'menu-lemon-elderflower',
    name: 'Amalfi Lemon & Elderflower Celebration Cake',
    category: 'Celebration Cakes',
    price: 82,
    unit: '6-inch (serves 12)',
    description: 'Bright citrus zest sponge brushed with elderflower cordial, tangy lemon curd, and lightly toasted meringue.',
  },

  // Pastries & Tarts
  {
    id: 'menu-choux-raspberry',
    name: 'Raspberry & Pistachio Choux au Craquelin',
    category: 'Pastries & Tarts',
    price: 42,
    unit: 'Box of 6',
    description: 'Crisp sugar-crusted pastry puffs piped with pistachio diplomat cream and bright fresh raspberry coulis.',
    featured: true,
  },
  {
    id: 'menu-chocolate-tart',
    name: 'Dark Chocolate Hazelnut Praline Tart',
    category: 'Pastries & Tarts',
    price: 54,
    unit: '8-inch whole tart',
    description: 'Cocoa pâte sucrée shell filled with velvety dark chocolate ganache, roasted hazelnuts, and crisp caramel tuile.',
  },
  {
    id: 'menu-lemon-meringue',
    name: 'Torched Lemon Meringue Tartlet Box',
    category: 'Pastries & Tarts',
    price: 38,
    unit: 'Box of 4',
    dietary: 'Vegetarian',
    description: 'Buttery almond sablé crust holding glossy lemon curd under lightly browned Italian meringue peaks.',
  },
  {
    id: 'menu-cardamom-galette',
    name: 'Pear, Honey & Cardamom Frangipane Tart',
    category: 'Pastries & Tarts',
    price: 48,
    unit: '8-inch whole tart',
    description: 'Poached orchard pears fanned over warm spiced almond cream in flaky laminated pastry.',
  },

  // Macarons & Bites
  {
    id: 'menu-macaron-box-12',
    name: 'Signature Parisian Macaron Assortment',
    category: 'Macarons & Bites',
    price: 36,
    unit: 'Box of 12',
    dietary: 'Gluten-friendly',
    description: 'Balanced selection of plum cassis, vanilla bean, rosewater lychee, salted caramel, and roasted pistachio.',
    featured: true,
  },
  {
    id: 'menu-macaron-tower-48',
    name: 'Event Macaron Display Box',
    category: 'Macarons & Bites',
    price: 138,
    unit: 'Box of 48',
    dietary: 'Gluten-friendly',
    description: 'Custom palette macaron collection prepared for dessert tables, bridal showers, and welcome receptions.',
  },
  {
    id: 'menu-financiers',
    name: 'Brown Butter Almond Financiers',
    category: 'Macarons & Bites',
    price: 30,
    unit: 'Box of 8',
    description: 'Golden-edged French almond cakes finished with tart blackcurrant glaze and flaky sea salt.',
  },
  {
    id: 'menu-madeleines',
    name: 'Honey Citrus Dipped Madeleines',
    category: 'Macarons & Bites',
    price: 28,
    unit: 'Box of 10',
    description: 'Warm shell-shaped sponge cakes infused with wildflower honey and dipped in white chocolate glaze.',
  },

  // Tasting Boxes
  {
    id: 'menu-wedding-tasting-box',
    name: 'Bridal Wedding Cake Tasting Box',
    category: 'Tasting Boxes',
    price: 65,
    unit: 'Serves 2–4',
    description: 'Six miniature cake slices featuring our seasonal wedding sponges, fruit compotes, and Swiss meringue buttercreams.',
    featured: true,
  },
  {
    id: 'menu-grand-tasting-flight',
    name: 'Grand Celebration Tasting Flight',
    category: 'Tasting Boxes',
    price: 110,
    unit: 'Serves 4–6',
    description: 'Eight signature cake pairings accompanied by a curated half-dozen macarons and tasting notes card.',
  },
];

export const FLAVOR_PAIRINGS: FlavorPairing[] = [
  {
    id: 'elderflower',
    name: 'Garden Citrus & Elderflower',
    sponge: 'Amalfi lemon & olive oil',
    filling: 'Elderflower jelly & lemon curd',
    buttercream: 'Silky vanilla Swiss meringue',
  },
  {
    id: 'pistachio-rose',
    name: 'Pistachio & Wild Raspberry',
    sponge: 'Roasted Sicilian pistachio',
    filling: 'Tart raspberry rose conserve',
    buttercream: 'White chocolate mascarpone',
  },
  {
    id: 'praline',
    name: 'Noisette & Dark Cocoa',
    sponge: '70% Valrhona cocoa fudge',
    filling: 'Piedmont hazelnut praline crunch',
    buttercream: 'Salted caramel buttercream',
  },
  {
    id: 'champagne',
    name: 'Vintage Champagne & Berry',
    sponge: 'Brut champagne almond',
    filling: 'Macerated strawberry compote',
    buttercream: 'Madagascar vanilla bean',
  },
];

export const STUDIO_HIGHLIGHTS = [
  {
    label: 'Custom Wedding Cakes',
    value: 'Two to five tiers',
  },
  {
    label: 'Seasonal Tasting Boxes',
    value: 'Six curated pairings',
  },
  {
    label: 'Lead Time',
    value: '6–10 weeks for weddings',
  },
  {
    label: 'Studio Pickup & Delivery',
    value: 'Direct venue setup',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Consultation & Tasting',
    description: 'Reserve a seasonal tasting box to sample our sponges, curds, and buttercreams at home before we discuss your reception details.',
  },
  {
    number: '02.',
    title: 'Design & Sketching',
    description: 'We translate your venue architecture, florals, and linen palette into a bespoke elevation sketch with tailored flavor tiers.',
  },
  {
    number: '03.',
    title: 'Bake, Finish & Venue Setup',
    description: 'Every cake is baked from scratch in small batches the week of your event, hand-finished in studio, and personally positioned at your venue.',
  },
];
