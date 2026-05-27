import { MenuItem, VortaOption, BaseRiceOption, MainProteinOption, Review } from './types';

export const BASE_RICE_OPTIONS: BaseRiceOption[] = [
  { id: 'rice-white', name: 'Shada Bhaat', nativeName: 'সাদা ভাত', price: 40 },
  { id: 'rice-red', name: 'Lal Bhaat (Sylhet Red)', nativeName: 'লাল চালের ভাত', price: 50 },
  { id: 'rice-khichuri', name: 'Bhuna Khichuri', nativeName: 'ভুনা খিচুড়ি', price: 80 },
];

export const VORTA_OPTIONS: VortaOption[] = [
  { id: 'vorta-shutki', name: 'Chepa Shutki Vorta', nativeName: 'চেপা শুঁটকি ভর্তা', price: 30, spiceLevel: 5, description: 'Fiery paste of fermented fish, red chillies, and baked garlic.' },
  { id: 'vorta-aloo', name: 'Aloor Shorshe Vorta', nativeName: 'আলু ভর্তা', price: 20, spiceLevel: 1, description: 'Smashed potatoes whipped with raw mustard oil and parched onions.' },
  { id: 'vorta-begun', name: 'Poora Begun Vorta', nativeName: 'বেগুন ভর্তা', price: 25, spiceLevel: 2, description: 'Charred mud-eggplant infused with roasted coriander.' },
  { id: 'vorta-tomato', name: 'Tomato Dhania Vorta', nativeName: 'টমেটো ভর্তা', price: 25, spiceLevel: 3, description: 'Tangy smoked tomatoes crushed with fresh green chillies and salt.' },
  { id: 'vorta-kola', name: 'Kacha Kola Vorta', nativeName: 'কাঁচকলা ভর্তা', price: 20, spiceLevel: 2, description: 'Boiled green banana mash with crisp fried dry chillies.' },
];

export const MAIN_PROTEIN_OPTIONS: MainProteinOption[] = [
  { id: 'main-beef-shatkora', name: 'Sylheti Beef Shatkora', nativeName: 'গরুর মাংস সাতকরা', price: 220, spiceLevel: 4, description: 'Fork-tender beef cooked with thick slices of wild local citrus (Shatkora), offering a bitter-sour kick.' },
  { id: 'main-duck-bhuna', name: 'Hashir Muri Ghan', nativeName: 'হাঁসের মাংস ভুনা', price: 240, spiceLevel: 4, description: 'Rich country duck stewed with unrefined spices and roasted cumin mud.' },
  { id: 'main-ruhi-jhol', name: 'Rui Macher Monolith Jhol', nativeName: 'রুই মাছের ঝোল', price: 180, spiceLevel: 3, description: 'River-fresh carp fried in mustard oil then steeped in a thin cumin and tomato reduction.' },
  { id: 'main-chicken-roasted', name: 'Deshi Murgi Bhuna', nativeName: 'দেশী মুরগি ভুনা', price: 160, spiceLevel: 3, description: 'Free-range chicken slow-braised with soft new potatoes and bay leaf.' },
];

export const COMPLETE_MENU: MenuItem[] = [
  {
    id: 'm1',
    name: 'Chepa Shutki Vorta',
    nativeName: 'চেপা শুঁটকি ভর্তা',
    description: 'Bespoke fiery paste of premium sun-dried fermented fish, kiln-steamed chillies, and garlic cloves.',
    price: 30,
    category: 'vorta',
    spiceLevel: 5,
    tag: 'Classic',
    imagePlaceholderColor: '#B03A2E'
  },
  {
    id: 'm2',
    name: 'Aloor Purified Vorta',
    nativeName: 'সরিষা আলু ভর্তা',
    description: 'Stone-mashed local gold potatoes, whipped with cold-press organic mustard oil and crisp parched shellots.',
    price: 20,
    category: 'vorta',
    spiceLevel: 1,
    imagePlaceholderColor: '#F5B041'
  },
  {
    id: 'm3',
    name: 'Poora Begun Smokey Vorta',
    nativeName: 'পোড়া বেগুন ভর্তa',
    description: 'Slow clay-oven charred eggplant, stripped and whipped with toasted coriander stems and fresh green chillies.',
    price: 25,
    category: 'vorta',
    spiceLevel: 2,
    tag: 'Smoked',
    imagePlaceholderColor: '#5B2C6F'
  },
  {
    id: 'm4',
    name: 'Smoked Tomato Tang Vorta',
    nativeName: 'টমেটো ধনেপাতা ভর্তা',
    description: 'Open-flame roasted wild plum tomatoes crushed with riverbed coriander paste and dynamic dry salt crystals.',
    price: 25,
    category: 'vorta',
    spiceLevel: 3,
    imagePlaceholderColor: '#A93226'
  },
  {
    id: 'm5',
    name: 'Sylheti Beef Shatkora Monolith',
    nativeName: 'সাতকরা দিয়ে গরুর মাংস',
    description: 'Panshi signature slow-stewed tender beef medallions, cured with the essential oil of whole bitter mountain oranges (Shatkora).',
    price: 220,
    category: 'curry',
    spiceLevel: 4,
    tag: 'Signature',
    imagePlaceholderColor: '#78281F'
  },
  {
    id: 'm6',
    name: 'Country Duck Flame Stew',
    nativeName: 'হাঁসের মাংস ভুনা',
    description: 'Native village duck, thickbone roasted with parched unrefined cardamom, toasted cinnamon bark, and rich brown sediment gravy.',
    price: 240,
    category: 'curry',
    spiceLevel: 4,
    tag: 'Spicy',
    imagePlaceholderColor: '#512E24'
  },
  {
    id: 'm7',
    name: 'Surma Ruit-Kupia Carp',
    nativeName: 'রুই মাছের ঝোল',
    description: 'Local river Rui carp fish, lightly dusted in turmeric-sea-salt, seared and stewed in mild ginger water reduction.',
    price: 180,
    category: 'fish',
    spiceLevel: 3,
    imagePlaceholderColor: '#F4D03F'
  },
  {
    id: 'm8',
    name: 'Fried Chitol Kofta Delicacy',
    nativeName: 'চিতল মাছের কোপ্তা',
    description: 'Hand-scraped bronze featherback fish meat, whipped with Sylheti herbs, formed into cubes, fried and glazed in mild onion mud.',
    price: 260,
    category: 'fish',
    spiceLevel: 2,
    tag: 'Premium',
    imagePlaceholderColor: '#EB984E'
  },
  {
    id: 'm9',
    name: 'Sylheti Lal Bhaat (Red Rice)',
    nativeName: 'লাল চালের ভাত',
    description: 'Coarse, stone-milled hill red rice grown in the iron-rich terraces of Sylhet. Extremely nutty and nutrient dense.',
    price: 50,
    category: 'rice',
    spiceLevel: 1,
    tag: 'High Fiber',
    imagePlaceholderColor: '#D35400'
  },
  {
    id: 'm10',
    name: 'Ghee-Tempered Bhuna Khichuri',
    nativeName: 'ঘি দিয়ে ভুনা খিচুড়ি',
    description: 'Short-grain Kalijira rice roasted in hand-churned dairy ghee with yellow lentils and roasted star-anise pods.',
    price: 80,
    category: 'rice',
    spiceLevel: 1,
    imagePlaceholderColor: '#F1C40F'
  },
  {
    id: 'm11',
    name: 'Claypot Caramel Mishti Doi',
    nativeName: 'পাস্তুরিত মিষ্টি দই',
    description: 'Overnight fermented dense sweetened cream, baked slow in micro-porous baked silt pots for custom caramel crisp skins.',
    price: 60,
    category: 'dessert',
    spiceLevel: 1,
    tag: 'Fermented',
    imagePlaceholderColor: '#D2B48C'
  },
  {
    id: 'm12',
    name: 'Khejur Gur Milk Chomchom',
    nativeName: 'খেজুর গুড়ের চমচম',
    description: 'Fresh milk curd dumplings soaked in hot raw date-palm sap syrup, dusted with toasted mountain milk solids (mawa).',
    price: 70,
    category: 'dessert',
    spiceLevel: 1,
    imagePlaceholderColor: '#873600'
  }
];

export const AUTHENTIC_REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Rezwanul H. Chowdhury',
    location: 'Sylhet Sadar',
    rating: 5,
    content: 'Panshi is the definitive epicentre of Sylheti hospitality. The Beef Shatkora is incredibly balance—perfect wild citrus tang coupled with stellar spiced cuts. Unmatched.',
    date: 'May 14, 2026'
  },
  {
    id: 'r2',
    user: 'Nauren Mirza',
    location: 'Dhaka Cantt.',
    rating: 4,
    content: 'Every time I visit Sylhet, Panshi is a non-negotiable ritual. The unpolished Lal Bhaat with five different types of Vorta sets an authentic standard. Highly recommended.',
    date: 'Apr 28, 2026'
  },
  {
    id: 'r3',
    user: 'Dr. S. K. Poddar',
    location: 'Zindabazar Resident',
    rating: 5,
    content: 'Very pristine, high turnover guarantees absolute freshness. The Chepa Shutki Vorta is dangerously spicy and incredibly therapeutic.',
    date: 'May 20, 2026'
  }
];
