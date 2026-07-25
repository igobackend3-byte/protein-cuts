import { Product, Recipe, BlogPost, SubscriptionPlan, Coupon, UserProfile } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // CHICKEN
  {
    id: 'chk-01',
    name: 'Fresh Farm Chicken - Curry Cut (Skinless)',
    category: 'chicken',
    subcategory: 'Curry Cut',
    shortDescription: 'Antibiotic-free, freshly dressed tender chicken cut into perfect bite-sized curry pieces.',
    description: 'Our signature Curry Cut chicken is sourced from certified farms, 100% antibiotic-free, and vacuum-sealed at 0-4°C to retain natural moisture and protein content. Cleaned, gutted, and trimmed of excess fat.',
    basePrice: 189,
    originalPrice: 220,
    discountPercentage: 14,
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=800&q=80'
    ],
    weightOptions: [
      { label: '500g (Approx. 12-16 pcs)', weightGrams: 500, price: 189, originalPrice: 220, servings: '2-3 Persons', pieces: '12-16 pcs' },
      { label: '1000g (Approx. 24-30 pcs)', weightGrams: 1000, price: 359, originalPrice: 420, servings: '4-6 Persons', pieces: '24-30 pcs' }
    ],
    nutrition: { protein: '24.5g', calories: '165 kcal', fat: '3.6g', carbs: '0g', iron: '1.2mg' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'With Bone',
    isBestSeller: true,
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 85,
    rating: 4.9,
    reviewCount: 420,
    prepTimeMinutes: 20,
    storageInstructions: 'Keep refrigerated between 0°C to 4°C. Consume within 48 hours of opening.',
    recipePairing: 'Ideal for Classic Indian Chicken Curry, Chettinad Chicken, or Homestyle Stew.',
    reviews: [
      { id: 'r1', userName: 'Anand Kumar', rating: 5, date: '2 days ago', comment: 'Super fresh and very clean cut! No foul smell, cooked in 20 minutes.', verifiedPurchase: true },
      { id: 'r2', userName: 'Priya Sharma', rating: 5, date: '1 week ago', comment: 'Always my go-to for Sunday chicken curry. Vacuum packaging is excellent.', verifiedPurchase: true }
    ]
  },
  {
    id: 'chk-02',
    name: 'Tender Chicken Breast - Boneless',
    category: 'chicken',
    subcategory: 'Boneless',
    shortDescription: 'Lean, ultra-pure chicken breast fillets packed with 31g protein per serving.',
    description: 'Hand-trimmed 100% boneless chicken breast fillets with zero added water or steroids. Perfect for gym enthusiasts, meal preppers, grilled steaks, and stir-fries.',
    basePrice: 249,
    originalPrice: 290,
    discountPercentage: 14,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80'
    ],
    weightOptions: [
      { label: '500g (3-4 Breast Fillets)', weightGrams: 500, price: 249, originalPrice: 290, servings: '2-3 Gym Servings' },
      { label: '1000g (6-8 Breast Fillets)', weightGrams: 1000, price: 479, originalPrice: 560, servings: '5-6 Gym Servings' }
    ],
    nutrition: { protein: '31.0g', calories: '142 kcal', fat: '2.1g', carbs: '0g', iron: '1.0mg' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'Boneless',
    isBestSeller: true,
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 120,
    rating: 4.9,
    reviewCount: 610,
    prepTimeMinutes: 15,
    storageInstructions: 'Store in freezer (-18°C) for up to 30 days or refrigerator (0-4°C) for 2 days.',
    recipePairing: 'Great for Herb Grilled Chicken, Keto Meal Preps, and Chicken Salads.',
    reviews: [
      { id: 'r3', userName: 'Vikram S.', rating: 5, date: '3 days ago', comment: 'Juicy and soft even after pan searing. High protein gain guaranteed!', verifiedPurchase: true }
    ]
  },
  {
    id: 'chk-03',
    name: 'Juicy Chicken Drumsticks (Leg Pieces)',
    category: 'chicken',
    subcategory: 'Drumsticks',
    shortDescription: 'Meaty leg drumsticks, skinless and freshly trimmed for grills and biryanis.',
    description: 'Succulent drumsticks sourced from young pasture-raised poultry. Tender meat surrounding a sturdy bone, perfect for retaining juices during tandoori and grilling.',
    basePrice: 219,
    originalPrice: 250,
    discountPercentage: 12,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Approx. 5-6 Drumsticks)', weightGrams: 500, price: 219, originalPrice: 250, servings: '2-3 Persons' }
    ],
    nutrition: { protein: '23.0g', calories: '178 kcal', fat: '6.2g', carbs: '0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'With Bone',
    isFlashOffer: true,
    stockStatus: 'In Stock',
    stockQuantity: 45,
    rating: 4.8,
    reviewCount: 310,
    prepTimeMinutes: 25,
    storageInstructions: 'Refrigerate at 0-4°C.',
    recipePairing: 'Perfect for Tangdi Kebab, Tandoori Roast, and Chicken Biryani.',
    reviews: []
  },
  {
    id: 'chk-04',
    name: 'Chicken Lollipop Cuts',
    category: 'chicken',
    subcategory: 'Lollipop',
    shortDescription: 'French-trimmed chicken wingettes ready to be spiced and fried into appetizers.',
    description: 'Cleaned and scraped wing pieces shaped into easy-grip lollipops. Ready for quick marinade and deep frying or baking.',
    basePrice: 229,
    originalPrice: 260,
    discountPercentage: 12,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Approx. 10-12 Lollipops)', weightGrams: 500, price: 229, originalPrice: 260, servings: '3-4 Starter Servings' }
    ],
    nutrition: { protein: '22.0g', calories: '185 kcal', fat: '7.0g', carbs: '0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'With Bone',
    stockStatus: 'In Stock',
    stockQuantity: 60,
    rating: 4.8,
    reviewCount: 190,
    prepTimeMinutes: 20,
    storageInstructions: 'Refrigerate at 0-4°C.',
    recipePairing: 'Indo-Chinese Schezwan Chicken Lollipop.',
    reviews: []
  },
  {
    id: 'chk-05',
    name: 'Country Chicken (Nattu Kozhi) - Curry Cut',
    category: 'chicken',
    subcategory: 'Country Chicken',
    shortDescription: 'Free-range country chicken known for rich herbal aroma and intense flavor.',
    description: 'Naturally raised free-range country chicken. Leaner meat with higher collagen, distinct earthy aroma, and authentic rich broth quality.',
    basePrice: 349,
    originalPrice: 390,
    discountPercentage: 10,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Curry Cut)', weightGrams: 500, price: 349, originalPrice: 390, servings: '2-3 Persons' }
    ],
    nutrition: { protein: '26.0g', calories: '170 kcal', fat: '4.0g', carbs: '0g' },
    freshnessGrade: 'Organic Farm',
    boneType: 'With Bone',
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 30,
    rating: 4.9,
    reviewCount: 280,
    prepTimeMinutes: 35,
    storageInstructions: 'Refrigerate at 0-4°C.',
    recipePairing: 'Nattu Kozhi Rasam & Pepper Gravy.',
    reviews: []
  },

  // MUTTON
  {
    id: 'mut-01',
    name: 'Premium Goat Mutton - Curry Cut',
    category: 'mutton',
    subcategory: 'Curry Cut',
    shortDescription: 'Tender pasture-grazed young goat meat cut into balanced bone and boneless pieces.',
    description: 'Sourced from young grass-fed goats weighing under 11kg for guaranteed tenderness. Features a mix of shoulder, leg, and rib cuts cleaned and vacuum-packed.',
    basePrice: 549,
    originalPrice: 620,
    discountPercentage: 11,
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Approx. 15-18 pcs)', weightGrams: 500, price: 549, originalPrice: 620, servings: '2-3 Persons' },
      { label: '1000g (Approx. 30-35 pcs)', weightGrams: 1000, price: 1049, originalPrice: 1200, servings: '5-6 Persons' }
    ],
    nutrition: { protein: '25.0g', calories: '210 kcal', fat: '11.0g', carbs: '0g', iron: '3.4mg' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'With Bone',
    isBestSeller: true,
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 50,
    rating: 4.9,
    reviewCount: 530,
    prepTimeMinutes: 40,
    storageInstructions: 'Keep at 0°C to 4°C. Best pressure cooked with spices.',
    recipePairing: 'Mutton Rogan Josh, Goat Curry, Mutton Sukka.',
    reviews: [
      { id: 'mr1', userName: 'Ramesh V.', rating: 5, date: 'Yesterday', comment: 'Melt in mouth goat mutton! Very fresh pink color.', verifiedPurchase: true }
    ]
  },
  {
    id: 'mut-02',
    name: 'Boneless Goat Mutton (Rich Protein)',
    category: 'mutton',
    subcategory: 'Boneless',
    shortDescription: 'Pure leg and shoulder meat trimmed of bone and excess fat for easy cooking.',
    description: '100% bone-free succulent goat meat pieces. Ideal for rich briyani, mutton keema, stews, and kebabs.',
    basePrice: 689,
    originalPrice: 780,
    discountPercentage: 11,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Pure Boneless)', weightGrams: 500, price: 689, originalPrice: 780, servings: '3 Persons' }
    ],
    nutrition: { protein: '27.5g', calories: '195 kcal', fat: '8.5g', carbs: '0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'Boneless',
    isBestSeller: true,
    stockStatus: 'In Stock',
    stockQuantity: 40,
    rating: 4.9,
    reviewCount: 380,
    prepTimeMinutes: 35,
    storageInstructions: 'Refrigerate at 0-4°C.',
    recipePairing: 'Mutton Biryani, Mutton Tikka, Mutton Chukka.',
    reviews: []
  },
  {
    id: 'mut-03',
    name: 'Goat Mutton Ribs & Chops',
    category: 'mutton',
    subcategory: 'Chops',
    shortDescription: 'Flavorful tender chops and ribs trimmed for slow roasting or pan searing.',
    description: 'Juicy rib chops with delicate bone marrow. The fat marbling renders slowly to create irresistible flavor.',
    basePrice: 599,
    originalPrice: 680,
    discountPercentage: 11,
    image: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Ribs & Chops)', weightGrams: 500, price: 599, originalPrice: 680, servings: '2-3 Persons' }
    ],
    nutrition: { protein: '24.0g', calories: '230 kcal', fat: '14.0g', carbs: '0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'With Bone',
    stockStatus: 'In Stock',
    stockQuantity: 25,
    rating: 4.8,
    reviewCount: 140,
    prepTimeMinutes: 30,
    storageInstructions: 'Refrigerate at 0-4°C.',
    recipePairing: 'Tandoori Mutton Chops, Grilled Lamb Ribs.',
    reviews: []
  },

  // FISH
  {
    id: 'fsh-01',
    name: 'Fresh Seer Fish / Vanjaram Steak',
    category: 'fish',
    subcategory: 'Fish Steak',
    shortDescription: 'King mackerel steaks sliced fresh from morning sea catch. Zero chemical preservatives.',
    description: 'Vanjaram (Seer Fish) is the undisputed king of sea fish. Firm white meat, single central bone, rich in Omega-3 fatty acids.',
    basePrice: 649,
    originalPrice: 720,
    discountPercentage: 10,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Approx. 4-6 Steaks)', weightGrams: 500, price: 649, originalPrice: 720, servings: '2-3 Persons' },
      { label: '1000g (Approx. 8-12 Steaks)', weightGrams: 1000, price: 1249, originalPrice: 1400, servings: '5-6 Persons' }
    ],
    nutrition: { protein: '26.0g', calories: '180 kcal', fat: '7.5g', carbs: '0g', iron: '1.8mg' },
    freshnessGrade: 'Deep Sea Fresh',
    boneType: 'Cleaned & Gutted',
    isBestSeller: true,
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 35,
    rating: 4.9,
    reviewCount: 490,
    prepTimeMinutes: 15,
    storageInstructions: 'Keep chilled at 0-2°C. Fry or curry within 24 hours.',
    recipePairing: 'Vanjaram Tawa Fry, Spicy Fish Curry.',
    reviews: []
  },
  {
    id: 'fsh-02',
    name: 'Freshwater Rohu / Katla - Curry Cut',
    category: 'fish',
    subcategory: 'Fresh Water Fish',
    shortDescription: 'Sweet freshwater fish cleaned, descaled, and sliced into curry steaks.',
    description: 'Directly harvested from fresh clean river farms. Descaled, gutted, and cut into neat cross-section steaks.',
    basePrice: 229,
    originalPrice: 270,
    discountPercentage: 15,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '500g (Curry Cut)', weightGrams: 500, price: 229, originalPrice: 270, servings: '2 Persons' }
    ],
    nutrition: { protein: '20.0g', calories: '120 kcal', fat: '2.5g', carbs: '0g' },
    freshnessGrade: 'Fresh Water Catch',
    boneType: 'With Bone',
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 50,
    rating: 4.7,
    reviewCount: 210,
    prepTimeMinutes: 20,
    storageInstructions: 'Store at 0-4°C.',
    recipePairing: 'Bengali Macher Jhol, Mustard Fish Curry.',
    reviews: []
  },
  {
    id: 'fsh-03',
    name: 'Fresh Tiger Prawns - Cleaned & Deveined',
    category: 'fish',
    subcategory: 'Prawns',
    shortDescription: 'Juicy, plump tiger prawns fully peeled and deveined for instant wok cooking.',
    description: 'Sustainably farmed tiger prawns, peeled and deveined leaving tail on for exquisite presentation.',
    basePrice: 429,
    originalPrice: 480,
    discountPercentage: 10,
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '350g Cleaned (Approx. 20-25 Prawns)', weightGrams: 350, price: 429, originalPrice: 480, servings: '2-3 Persons' }
    ],
    nutrition: { protein: '24.0g', calories: '105 kcal', fat: '1.2g', carbs: '0g' },
    freshnessGrade: 'Deep Sea Fresh',
    boneType: 'Boneless',
    isBestSeller: true,
    stockStatus: 'In Stock',
    stockQuantity: 40,
    rating: 4.9,
    reviewCount: 390,
    prepTimeMinutes: 10,
    storageInstructions: 'Keep chilled at 0-2°C.',
    recipePairing: 'Garlic Butter Prawns, Prawns Masala, Prawn Biryani.',
    reviews: []
  },

  // DRY FISH
  {
    id: 'dfsh-01',
    name: 'Sun-Dried Anchovy (Nethili Karuvadu)',
    category: 'dry-fish',
    subcategory: 'Anchovy',
    shortDescription: 'Organically sun-dried on sea beaches, desalted and hygienic vacuum packed.',
    description: 'Traditional sun-dried Nethili fish. Cleaned of sand and dirt using modern optical sorting, sealed in moisture-proof zip locks.',
    basePrice: 179,
    originalPrice: 210,
    discountPercentage: 15,
    image: 'https://images.unsplash.com/photo-1510130387422-82ebd3c28d2a?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1510130387422-82ebd3c28d2a?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '200g Pack', weightGrams: 200, price: 179, originalPrice: 210, servings: '4-5 Meals' }
    ],
    nutrition: { protein: '42.0g', calories: '210 kcal', fat: '4.5g', carbs: '0g', iron: '4.2mg' },
    freshnessGrade: 'Chilled 0-4°C',
    boneType: 'Cleaned & Gutted',
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 70,
    rating: 4.8,
    reviewCount: 160,
    prepTimeMinutes: 15,
    storageInstructions: 'Store in a cool dry place or refrigerate for 6 months shelf life.',
    recipePairing: 'Karuvadu Thokku, Spicy Dry Fish Fry.',
    reviews: []
  },

  // EGGS
  {
    id: 'egg-01',
    name: 'Farm Fresh White Eggs (Pack of 12)',
    category: 'eggs',
    subcategory: 'White Eggs',
    shortDescription: '100% natural, antibiotic-residue-free farm fresh eggs packed with protein.',
    description: 'Strictly quality inspected, clean shell white eggs from healthy hens fed balanced grains.',
    basePrice: 89,
    originalPrice: 105,
    discountPercentage: 15,
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '12 Eggs Pack', weightGrams: 600, price: 89, originalPrice: 105, servings: '12 Servings' },
      { label: '30 Eggs Tray', weightGrams: 1500, price: 219, originalPrice: 250, servings: '30 Servings' }
    ],
    nutrition: { protein: '6.3g per egg', calories: '72 kcal', fat: '4.8g', carbs: '0.4g' },
    freshnessGrade: 'Organic Farm',
    boneType: 'Whole',
    isBestSeller: true,
    stockStatus: 'In Stock',
    stockQuantity: 200,
    rating: 4.9,
    reviewCount: 780,
    prepTimeMinutes: 5,
    storageInstructions: 'Store in egg tray inside refrigerator.',
    recipePairing: 'Boiled Egg Omelette, Egg Curry, Scrambled Eggs.',
    reviews: []
  },
  {
    id: 'egg-02',
    name: 'Organic Brown Country Hen Eggs (Pack of 6)',
    category: 'eggs',
    subcategory: 'Country Eggs',
    shortDescription: 'Pasture-raised free-range country hen eggs with rich golden yolks.',
    description: 'Naturally laid by country hens foraging outdoors. Higher Omega-3 content and deep orange flavorful yolk.',
    basePrice: 99,
    originalPrice: 120,
    discountPercentage: 17,
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '6 Eggs Pack', weightGrams: 350, price: 99, originalPrice: 120, servings: '6 Servings' }
    ],
    nutrition: { protein: '7.1g per egg', calories: '78 kcal', fat: '5.1g', carbs: '0.3g' },
    freshnessGrade: 'Organic Farm',
    boneType: 'Whole',
    stockStatus: 'In Stock',
    stockQuantity: 90,
    rating: 4.9,
    reviewCount: 310,
    prepTimeMinutes: 5,
    storageInstructions: 'Refrigerate.',
    recipePairing: 'Half Fry, Soft Boiled Breakfast Eggs.',
    reviews: []
  },

  // READY TO COOK
  {
    id: 'rtc-01',
    name: 'Chef Peri Peri Marinated Chicken Wings',
    category: 'ready-to-cook',
    subcategory: 'BBQ Chicken',
    shortDescription: 'Juicy wings marinated in authentic African Birdseye Peri Peri spices.',
    description: 'Pre-marinated freshly cut chicken wings. No artificial flavors or synthetic colors. Pan fry in 10 mins or air-fry for crispy texture.',
    basePrice: 239,
    originalPrice: 280,
    discountPercentage: 14,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '400g Pack (8-10 Wings)', weightGrams: 400, price: 239, originalPrice: 280, servings: '2-3 Persons' }
    ],
    nutrition: { protein: '22.0g', calories: '190 kcal', fat: '8.0g', carbs: '2.0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'With Bone',
    isBestSeller: true,
    isFlashOffer: true,
    stockStatus: 'In Stock',
    stockQuantity: 40,
    rating: 4.8,
    reviewCount: 230,
    prepTimeMinutes: 10,
    storageInstructions: 'Cook directly from pack or refrigerate at 0-4°C.',
    recipePairing: 'Pan Sear on medium flame with butter.',
    reviews: []
  },
  {
    id: 'rtc-02',
    name: 'Tandoori Chicken Tikka (Boneless Marinated)',
    category: 'ready-to-cook',
    subcategory: 'Tandoori Chicken',
    shortDescription: 'Smoky, spiced boneless chicken chunks infused with hung curd and garam masala.',
    description: 'Handcrafted marinade with authentic tandoori spices. Ready to cook on a pan, grill, or oven in just 12 minutes.',
    basePrice: 269,
    originalPrice: 310,
    discountPercentage: 13,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '350g Pack', weightGrams: 350, price: 269, originalPrice: 310, servings: '2 Persons' }
    ],
    nutrition: { protein: '28.0g', calories: '160 kcal', fat: '4.5g', carbs: '3.0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'Boneless',
    isTodayFresh: true,
    stockStatus: 'In Stock',
    stockQuantity: 35,
    rating: 4.9,
    reviewCount: 340,
    prepTimeMinutes: 12,
    storageInstructions: 'Keep chilled 0-4°C.',
    recipePairing: 'Serve with mint chutney and lemon wedges.',
    reviews: []
  },

  // COMBO PACKS
  {
    id: 'cmb-01',
    name: 'Sunday Family Feast Combo',
    category: 'combo-packs',
    subcategory: 'Family Combo',
    shortDescription: '1kg Chicken Curry Cut + 500g Mutton Curry Cut + 12 Fresh Farm Eggs.',
    description: 'The ultimate weekend bundle for family lunches. Premium fresh cuts delivered together in one eco-insulated box with instant 20% bundle savings.',
    basePrice: 799,
    originalPrice: 945,
    discountPercentage: 15,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '1 Combo Box (Approx 2.1kg Total)', weightGrams: 2100, price: 799, originalPrice: 945, servings: '6-8 Family Servings' }
    ],
    nutrition: { protein: 'High Protein Combo', calories: 'Balanced', fat: 'Moderate', carbs: 'Minimal' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'With Bone',
    isBestSeller: true,
    stockStatus: 'In Stock',
    stockQuantity: 25,
    rating: 5.0,
    reviewCount: 410,
    prepTimeMinutes: 30,
    storageInstructions: 'Refrigerate at 0-4°C.',
    recipePairing: 'Complete Sunday Meal Spread.',
    reviews: []
  },
  {
    id: 'cmb-02',
    name: 'High Protein Gym Bro Bundle',
    category: 'combo-packs',
    subcategory: 'Protein Combo',
    shortDescription: '1kg Boneless Chicken Breast + 30 Farm White Eggs.',
    description: 'Engineered for athletes and bodybuilders: 380g total pure protein per combo box. Zero extra fat, 100% antibiotic-free.',
    basePrice: 649,
    originalPrice: 770,
    discountPercentage: 15,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '1 Gym Pack Box', weightGrams: 2500, price: 649, originalPrice: 770, servings: '7 Days Gym Preps' }
    ],
    nutrition: { protein: '380g Total Protein', calories: 'Low Calorie', fat: 'Low Fat', carbs: '0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'Boneless',
    isBestSeller: true,
    stockStatus: 'In Stock',
    stockQuantity: 40,
    rating: 4.9,
    reviewCount: 520,
    prepTimeMinutes: 15,
    storageInstructions: 'Store chicken in freezer, eggs in fridge tray.',
    recipePairing: 'Meal prep for whole week.',
    reviews: []
  },

  // SUBSCRIPTION
  {
    id: 'sub-01',
    name: 'Weekly Fitness Protein Pass',
    category: 'subscription',
    subcategory: 'Fitness Plan',
    shortDescription: 'Scheduled delivery 3 times a week: Boneless Chicken Breast & Eggs delivered fresh at 6 AM.',
    description: 'Auto-recurring protein plan for fitness goals. Choose your preferred delivery days. Free express morning slots, 15% discount unlocked, cancel or pause anytime with 1 click.',
    basePrice: 1899,
    originalPrice: 2250,
    discountPercentage: 15,
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
    galleryImages: ['https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80'],
    weightOptions: [
      { label: '4-Week Auto Pass (12 Deliveries)', weightGrams: 12000, price: 1899, originalPrice: 2250, servings: '30 Days Supply' }
    ],
    nutrition: { protein: '30g Daily Target', calories: 'Controlled', fat: 'Low', carbs: '0g' },
    freshnessGrade: '100% Antibiotic-Free',
    boneType: 'Boneless',
    isBestSeller: true,
    stockStatus: 'In Stock',
    stockQuantity: 100,
    rating: 5.0,
    reviewCount: 290,
    prepTimeMinutes: 10,
    storageInstructions: 'Delivered fresh at your doorstep.',
    reviews: []
  }
];

export const INITIAL_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan-01',
    title: 'Daily Fitness Protein Plan',
    tagline: 'Never run out of gym protein',
    category: 'Fitness',
    frequency: 'Daily',
    itemsIncluded: ['500g Boneless Chicken Breast', '6 Organic Eggs', 'Free Express Morning Delivery'],
    pricePerMonth: 2999,
    originalPrice: 3600,
    savings: 'Save ₹601 / month',
    recommendedFor: 'Athletes, Gym Goers & Macro Trackers',
    badge: 'MOST POPULAR'
  },
  {
    id: 'plan-02',
    title: 'Weekly Family Meat Box',
    tagline: 'Fresh weekend feasting automated',
    category: 'Family',
    frequency: 'Weekly',
    itemsIncluded: ['1kg Curry Cut Chicken', '500g Mutton Cut', '500g Seer Fish Steaks', '30 Eggs Tray'],
    pricePerMonth: 3499,
    originalPrice: 4200,
    savings: 'Save ₹701 / month',
    recommendedFor: 'Families of 3 to 5 Members'
  },
  {
    id: 'plan-03',
    title: 'Monthly Elite Meat Pass',
    tagline: 'Unlimited free express deliveries + 20% off',
    category: 'Custom',
    frequency: 'Monthly',
    itemsIncluded: ['Custom Meat Selector', 'Priority 20-min Express Slot', 'Dedicated iGO Butler Concierge', '0 Delivery Charges'],
    pricePerMonth: 4999,
    originalPrice: 6200,
    savings: 'Save ₹1201 / month',
    recommendedFor: 'Gourmet Meat Connoisseurs & High Volume Buyers',
    badge: 'LUXURY VIP'
  }
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'rec-01',
    title: 'Authentic Chettinad Pepper Chicken',
    category: 'chicken',
    prepTime: '15 mins',
    cookTime: '25 mins',
    servings: 4,
    difficulty: 'Medium',
    calories: '320 kcal',
    protein: '35g',
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '500g Fresh Farm Chicken Curry Cut',
      '2 tbsp Roasted Black Peppercorns',
      '1 tbsp Fennel Seeds & Cumin',
      '15 Shallots (Small Onions)',
      'Fresh Curry Leaves & Ginger Garlic Paste'
    ],
    steps: [
      'Dry roast black peppercorns, fennel seeds, and cumin until fragrant. Grind to a coarse powder.',
      'Heat oil in a heavy-bottomed kadai, add curry leaves and sliced shallots. Saute until golden.',
      'Add ginger garlic paste and freshly cut Protein Cuts Curry Cut Chicken. Sear on high heat for 5 mins.',
      'Add the ground Chettinad pepper spice mix, salt, and half cup water. Cover and simmer for 15 mins till chicken is tender.',
      'Garnish with coriander and extra fresh black pepper. Serve piping hot with steamed rice or parottas!'
    ],
    relatedProductId: 'chk-01'
  },
  {
    id: 'rec-02',
    title: 'Royal Mutton Rogan Josh',
    category: 'mutton',
    prepTime: '20 mins',
    cookTime: '45 mins',
    servings: 4,
    difficulty: 'Chef Special',
    calories: '420 kcal',
    protein: '38g',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '500g Premium Goat Mutton Curry Cut',
      '1 cup Whisked Yogurt',
      '2 tbsp Kashmiri Red Chilli Powder',
      'Kashmiri Whole Spices (Black Cardamom, Cloves, Cinnamon)',
      'Pure Desi Ghee'
    ],
    steps: [
      'Melt ghee in pressure cooker and temper whole spices until aromatic.',
      'Add mutton pieces and sear until lightly browned to lock in natural juices.',
      'Slowly whisk in yogurt with Kashmiri red chilli powder and ginger powder.',
      'Add 1 cup hot water, seal cooker, and cook on medium flame for 5 whistles.',
      'Finish with saffron infused milk and fresh coriander.'
    ],
    relatedProductId: 'mut-01'
  },
  {
    id: 'rec-03',
    title: 'Crispy Vanjaram Tawa Fry',
    category: 'fish',
    prepTime: '10 mins',
    cookTime: '10 mins',
    servings: 2,
    difficulty: 'Easy',
    calories: '280 kcal',
    protein: '30g',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '500g Fresh Seer Fish (Vanjaram Steaks)',
      '1.5 tbsp Red Chilli Powder',
      '1/2 tsp Turmeric Powder',
      '1 tbsp Rice Flour & Lemon Juice',
      'Coconut oil for shallow frying'
    ],
    steps: [
      'Make a smooth marinade paste with chilli powder, turmeric, salt, lemon juice, rice flour and 1 tsp water.',
      'Coat the Vanjaram steaks thoroughly on both sides. Rest for 15 minutes.',
      'Heat coconut oil on an iron tawa. Shallow fry steaks for 4-5 minutes per side until golden brown and crispy.',
      'Serve hot with onion rings and lemon slice.'
    ],
    relatedProductId: 'fsh-01'
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog-01',
    title: 'The Science of Cold Chain: Why 0-4°C Storage Retains Peak Meat Freshness',
    excerpt: 'Discover how temperature control prevents bacterial growth and keeps meat natural, juicy, and 100% free of artificial preservatives.',
    content: 'Uncompromised freshness starts at the farm and ends at your doorstep. At Protein Cuts under the iGO ecosystem, our cold chain operates continuously between 0°C to 4°C...',
    category: 'Hygiene & Quality',
    author: 'Dr. S. Ramesh (Chief Veterinary Officer)',
    date: 'July 20, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80',
    tags: ['Cold Chain', 'Food Safety', 'Protein Cuts']
  },
  {
    id: 'blog-02',
    title: 'Protein Guide: How Much Chicken & Fish Do You Need for Peak Muscle Growth?',
    excerpt: 'Calculations, amino acid profiles, and meal planning guides comparing chicken breast, mutton cuts, and wild-caught seafood.',
    content: 'Protein is the fundamental building block for lean muscle tissue repair and immune defense...',
    category: 'Nutrition & Fitness',
    author: 'Kavya Reddy (Lead Sports Nutritionist)',
    date: 'July 18, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80',
    tags: ['Gym', 'High Protein', 'Macros']
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: 'PROTEIN100', discountType: 'flat', value: 100, minOrderValue: 499, description: 'Flat ₹100 Off on orders above ₹499', expiresAt: '2026-12-31' },
  { code: 'IGO20', discountType: 'percentage', value: 20, minOrderValue: 799, description: 'Get 20% Off on your order above ₹799', expiresAt: '2026-12-31' },
  { code: 'FIRSTCUT', discountType: 'flat', value: 75, minOrderValue: 299, description: 'Flat ₹75 Off on First Order', expiresAt: '2026-12-31' }
];

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'usr-101',
  name: 'iGO Valued Customer',
  email: 'customer@igo.com',
  phone: '+91 98765 43210',
  membershipTier: 'Gold',
  iGOWalletBalance: 250,
  walletBalance: 250,
  rewardPoints: 1250,
  referralCode: 'IGO-PROT-992',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  notificationPreferences: {
    email: true,
    sms: true,
    whatsapp: true,
    push: true
  },
  addresses: [
    {
      id: 'addr-1',
      type: 'Home',
      name: 'iGO Customer',
      phone: '+91 98765 43210',
      flatNo: 'A-402, Royal Residency',
      street: '100 Feet Road, Indiranagar',
      landmark: 'Near Metro Station',
      pincode: '560038',
      city: 'Bengaluru',
      isDefault: true
    }
  ],
  savedAddresses: [
    {
      id: 'addr-1',
      type: 'Home',
      label: 'Home',
      name: 'iGO Customer',
      phone: '+91 98765 43210',
      flatNo: 'A-402',
      street: '100 Feet Road, Indiranagar',
      landmark: 'Near Metro Station',
      city: 'Bengaluru',
      fullAddress: 'A-402, Royal Residency, 100 Feet Road, Indiranagar',
      pincode: '560038',
      isDefault: true
    }
  ]
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Order PC-2026-9812 Dispatched!',
    message: 'Ramesh Express is on the way with your 0-4°C fresh cuts. ETA 18 mins.',
    type: 'delivery',
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    isRead: false,
    deepLink: '/tracking/ord-1001'
  },
  {
    id: 'notif-2',
    title: 'Flash Sale Alert: Wild Sea Bass 20% Off',
    message: 'Fresh catch from Cochin Harbor just arrived in store. Claim before stock ends.',
    type: 'flash_sale',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    isRead: false,
    deepLink: '/offers'
  },
  {
    id: 'notif-3',
    title: '₹100 Cashback Credited to iGO Wallet',
    message: 'Your cashback for order PC-2026-8812 was added to your wallet balance.',
    type: 'referral',
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    isRead: true,
    deepLink: '/account/wallet'
  }
];

export const INITIAL_COMBO_PACKS = [
  {
    id: 'combo-1',
    title: 'Weekly Gym Bro High-Protein Mega Pack',
    tagline: '100% Boneless Chicken Breast + Salmon Fillet + Country Eggs',
    badge: 'Save 22%',
    originalPrice: 1290,
    comboPrice: 999,
    savings: 'Save ₹291 instantly',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    items: [
      { productId: 'chk-02', productName: 'Tender Chicken Breast Boneless', weightLabel: '1000g', qty: 1 },
      { productId: 'fsh-01', productName: 'Fresh Atlantic Salmon Steak', weightLabel: '250g', qty: 1 },
      { productId: 'egg-01', productName: 'Farm Fresh Organic Brown Eggs', weightLabel: '6 Pack', qty: 2 }
    ]
  },
  {
    id: 'combo-2',
    title: 'Sunday Family Feast Barbecue Combo',
    tagline: 'Mutton Curry Cut + Chicken Drumsticks + Prawns',
    badge: 'Popular Choice',
    originalPrice: 1540,
    comboPrice: 1199,
    savings: 'Save ₹341',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    items: [
      { productId: 'mut-01', productName: 'Rich Goat Mutton Curry Cut', weightLabel: '500g', qty: 1 },
      { productId: 'chk-01', productName: 'Fresh Farm Chicken Curry Cut', weightLabel: '500g', qty: 1 },
      { productId: 'fsh-02', productName: 'Cleaned Tiger Prawns', weightLabel: '250g', qty: 1 }
    ]
  }
];

export const INITIAL_FAQS = [
  {
    id: 'faq-1',
    question: 'How do you guarantee 0-4°C freshness during delivery?',
    answer: 'All our meat is cut in temperature-controlled dark stores operating at 2°C. Packages are insulated with food-grade gel ice pads inside thermal delivery bags, maintaining strictly 0-4°C until handoff.',
    category: 'Quality & Sourcing',
    helpfulVotes: 142,
    unhelpfulVotes: 3
  },
  {
    id: 'faq-2',
    question: 'Are your chickens antibiotic and chemical free?',
    answer: 'Yes! We partner exclusively with certified biosecure farms. Birds are raised on natural grain diets without any antibiotic growth promoters, steroids, or artificial hormones.',
    category: 'Quality & Sourcing',
    helpfulVotes: 98,
    unhelpfulVotes: 1
  },
  {
    id: 'faq-3',
    question: 'What is Express 30-Minute Delivery?',
    answer: 'Express 30 Mins is our hyper-local delivery service operating from dark stores within 4km radius. If your pincode is eligible, your order is dispatched immediately after butcher packing.',
    category: 'Delivery',
    helpfulVotes: 210,
    unhelpfulVotes: 8
  },
  {
    id: 'faq-4',
    question: 'How does Protein Cuts Subscription work?',
    answer: 'Choose your desired cuts, frequency (daily, weekly, monthly), and preferred delivery time. You receive automated zero-delivery-fee morning deliveries, and can pause or cancel anytime.',
    category: 'Subscriptions',
    helpfulVotes: 87,
    unhelpfulVotes: 2
  },
  {
    id: 'faq-5',
    question: 'What if I receive a item with damaged packaging?',
    answer: 'We offer an instant 100% replacement or full refund to your iGO Wallet if you raise a photo ticket within 2 hours of delivery.',
    category: 'Refunds & Returns',
    helpfulVotes: 175,
    unhelpfulVotes: 4
  }
];

export const INITIAL_TICKETS = [
  {
    id: 'tkt-101',
    ticketNumber: 'TCK-2026-401',
    subject: 'Packaging Seal Check Request',
    category: 'Quality Issue',
    status: 'In Progress',
    priority: 'Medium',
    orderId: 'ord-1001',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
    messages: [
      {
        id: 'm1',
        sender: 'user',
        senderName: 'Anand Kumar',
        message: 'Hi team, my chicken breast vacuum seal was slightly loose upon delivery. Product is cold but wanted to confirm.',
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
      },
      {
        id: 'm2',
        sender: 'agent',
        senderName: 'iGO Quality Officer (Suresh)',
        message: 'Hello Anand! Thank you for letting us know. If the thermal temperature was under 4°C, it is completely safe. However, as per our 100% Quality Guarantee, we have credited ₹100 goodwill bonus to your iGO Wallet!',
        createdAt: new Date(Date.now() - 3600000 * 1).toISOString()
      }
    ]
  }
];

export const INITIAL_REWARDS_HISTORY = [
  { id: 'rw-1', type: 'earned', points: 250, description: 'Order #PC-2026-9812 Bonus', date: '2026-07-24' },
  { id: 'rw-2', type: 'earned', points: 500, description: 'Friend Referral Bonus (Rohan S)', date: '2026-07-20' },
  { id: 'rw-3', type: 'earned', points: 500, description: 'Gold Tier Birthday Perk', date: '2026-07-01' }
];

export const INITIAL_WALLET_HISTORY = [
  { id: 'w-1', type: 'credit', amount: 100, description: 'Goodwill Credit for Order #PC-2026-9812', date: '2026-07-25', status: 'Completed' },
  { id: 'w-2', type: 'credit', amount: 150, description: 'Referral Cashback Reward', date: '2026-07-18', status: 'Completed' }
];

export const INITIAL_DELIVERY_PARTNERS = [
  { id: 'dp-1', name: 'Ramesh Rider', phone: '+91 91234 56789', vehicleNo: 'KA-01-EV-4092', rating: 4.9, activeOrdersCount: 1, status: 'On Delivery' },
  { id: 'dp-2', name: 'Suresh Express', phone: '+91 98888 77777', vehicleNo: 'KA-05-EV-1029', rating: 4.95, activeOrdersCount: 0, status: 'Available' },
  { id: 'dp-3', name: 'Vikram Darkstore', phone: '+91 97777 66666', vehicleNo: 'KA-03-EV-8821', rating: 4.88, activeOrdersCount: 2, status: 'On Delivery' }
];

export const INITIAL_AUDIT_LOGS = [
  { id: 'log-1', performedBy: 'Super Admin', role: 'Super Admin', action: 'Update Product Stock', entity: 'Fresh Farm Chicken', entityId: 'chk-01', timestamp: '2026-07-25 09:12:00', details: 'Added +50 units morning butchery stock.' },
  { id: 'log-2', performedBy: 'Inventory Manager', role: 'Manager', action: 'Create Coupon', entity: 'PROTEIN100', entityId: 'c-1', timestamp: '2026-07-24 14:30:00', details: 'Created flat ₹100 discount coupon code.' }
];

