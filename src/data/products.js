// Mock database of 605 high-fidelity real-world products for Shopper
const CATEGORIES = [
  'electronics', 'mobiles', 'appliances', 'fashion', 'home', 
  'furniture', 'sports', 'beauty', 'books', 'toys', 'grocery'
];

const SEED_DATA = {
  mobiles: {
    names: [
      "Motorola Edge 50 Ultra", 
      "iPhone 15 Pro Max", 
      "Google Pixel 8 Pro", 
      "Samsung Galaxy S24 Ultra", 
      "Realme 16T 5G", 
      "Redmi Note 13 Pro+",
      "Motorola Razr 50 Ultra",
      "iPhone 15 Plus",
      "Google Pixel 8a",
      "Samsung Galaxy A55 5G",
      "Realme GT 6T",
      "Redmi 13C 5G"
    ],
    descriptions: [
      "Experience premium mobile speed. Features standard high-refresh OLED display, powerful processor, and excellent battery life.",
      "Professional-grade camera system with beautiful titanium finish. Exceptional performance and unmatched hardware durability.",
      "Unleash productivity with built-in stylus, expansive display, and AI-driven camera zoom capabilities. Ultimate android flagship.",
      "The smartest smartphone. Incredible AI computational photography, clean software, and a beautiful sleek glass visor.",
      "High-speed charging, gorgeous curved display, and premium Hasselblad-tuned cameras. Flagship experience at amazing value."
    ],
    prices: [59999, 139999, 99999, 119999, 26999, 31999, 89999, 89999, 52999, 39999, 30999, 11999],
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1565849906660-446e295391e1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1573148195900-7845dcb9b127?auto=format&fit=crop&w=600&q=80"
    ]
  },
  electronics: {
    names: ["VoltSound H500 Wireless ANC Headphones", "AeroWatch Chrono Smartwatch", "ChargeBeam Duo 15W Wireless Charger", "ProStreamer USB Condenser Microphone", "NomadGo 10,000mAh Compact Power Bank", "Apex Mechanical Gaming Keyboard", "PulseFit True Wireless Earbuds", "SwiftClick Ergonomic Wireless Mouse", "Lumina RGB Smart Desk Lamp"],
    descriptions: [
      "Immerse yourself in pure high-fidelity sound. Features active noise cancellation (ANC), ultra-soft earcups, and excellent battery life.",
      "Track your health and stay connected in style. Incorporates heart rate monitoring, sleep tracking, and custom watch faces.",
      "Double up your charging convenience. Fast charge your smartphone and wireless earbuds simultaneously on your desk.",
      "Studio-quality audio recording at your desk. Designed for gaming, podcasting, voice-overs, and remote work conference calls.",
      "Pocket-sized backup power with ultra-fast delivery. Includes USB-C and USB-A output ports to recharge on the move."
    ],
    prices: [4999, 3499, 1299, 5299, 1599, 4599, 2199, 1899, 2499],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1590608897129-79da98d15969?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
    ]
  },
  appliances: {
    names: ["SoundBar Pro 60W Home Theater", "Orbit 1080p Smart Security Camera", "Dyson V15 Cordless Vacuum", "LG Smart French Door Refrigerator", "Samsung Front Load Washer", "Philips Air Fryer XL", "Panasonic Inverter Microwave", "Dyson Purifying Cool Fan"],
    descriptions: [
      "Deep surround sound in a compact soundbar design. Built-in subwoofers and Bluetooth 5.0 enable simple home theater setups.",
      "360-degree rotation security camera with night vision and two-way audio talkback. Safe security monitoring from your smartphone.",
      "Incredible suction power designed to deep-clean your entire home. Intelligently calculates dust particles and surface types.",
      "Smart refrigerator with adjustable cooling zones, spacious drawers, and elegant fingerprint-resistant exterior coating.",
      "Quiet, energy-efficient front load washing machine. Features deep steam wash cycles to eliminate stains and allergens."
    ],
    prices: [8999, 2799, 45999, 89999, 34999, 9999, 12499, 29999],
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1601740982034-56bc8b398a7a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1595231712425-60418475518b?auto=format&fit=crop&w=600&q=80"
    ]
  },
  fashion: {
    names: ["Urban Classic Denim Jacket", "Apex Breathable Running Shoes", "Vintage Minimalist Leather Watch", "CozyKnit Oversized Knit Sweater", "Explorer Waterproof Canvas Backpack", "CloudSoft Premium Cotton Hoodie", "Aero Polarized Sunglasses UV400", "Modern Fit Linen Casual Shirt", "FlexMove Joggers Trackpants", "Chelsea Suede Leather Boots"],
    descriptions: [
      "A timeless outer layer crafted from premium 100% cotton denim. Classic washed indigo look perfect for casual layering.",
      "Run lighter, run faster. Outfitted with responsive foam cushioning and breathable mesh knit uppers for high athletics.",
      "Elegant quartz watch featuring a genuine brown leather strap and high-grade stainless steel dial. Daily class accessory.",
      "Ultimate warmth meets modern style. Loose knit acrylic blend fabric with ribbed mock neck and cuffs. Beautiful ivory shade.",
      "Rugged high-density canvas backpack with dedicated laptop compartment. Ideal for daily commutes or weekend trips."
    ],
    prices: [2499, 3799, 2999, 1899, 1699, 1499, 999, 1399, 1199, 4299],
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1574164904299-3a102b110380?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
    ]
  },
  home: {
    names: ["Aura Glass Watering Spray Bottle", "Nordic Ceramic Coffee Mug", "Aromatherapy Soy Wax Candle", "Linen Loft Accent Throw Pillow", "Earthy Ceramic Flower Vase", "Velvet Fleece Throw Blanket", "Modern Glass Water Pitcher", "Natural Bamboo Laundry Basket", "French Press Coffee Maker", "Hanging Macrame Plant Holder"],
    descriptions: [
      "Give your houseplants the royal misting they deserve. Retro ribbed glass mister with premium nozzle spray pump.",
      "Cozy up your coffee ritual. Thick-walled stoneware mug with speckle glaze finish. Fits comfortably in your palms.",
      "Hand-poured lavender and eucalyptus scented soy candle. Burns cleanly for up to 50 hours inside a reusable glass jar.",
      "Elevate your sofa styling. Woven linen cushion cover with fluffy insert included. Invisible hidden zipper closure.",
      "Artisan clay flower vase. Rough textured base with sleek white matte top glaze. Beautiful standalone shelf accent."
    ],
    prices: [699, 599, 899, 799, 1499, 1899, 999, 1599, 1299, 499],
    images: [
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1603356033288-acfcb5141b1e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=600&q=80"
    ]
  },
  furniture: {
    names: ["Minimalist Wall Floating Shelves", "Nautical Round Wall Mirror", "Cozy Woolen Area Rug", "Ergonomic Mesh Office Chair", "Solid Oak Dining Table", "Mid-Century Modern Sideboard", "Velvet Accent Armchair", "Minimalist Oak Study Desk", "Platform Wooden Bed Frame"],
    descriptions: [
      "Solid oak wood floating shelves. Concealed metal brackets allow easy wall mounting to display books and plants.",
      "Stunning 24-inch round wall mirror with high-quality copper metal frame. Instantly opens up space and brings elegance.",
      "Handcrafted woolen geometric area rug. Neutral tones blend seamlessly with Scandinavian minimalist home decors.",
      "Fully adjustable ergonomic office chair. High density mesh backing with lumbar support and customizable armrests.",
      "Beautiful dining table crafted from solid American white oak. Elegant clean profiles suitable for 6 guests."
    ],
    prices: [1199, 2799, 4999, 8999, 24999, 18999, 7999, 6299, 15999],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80"
    ]
  },
  sports: {
    names: ["VoltGrip Pro Adjustable Dumbbell", "EcoAlignment TPE Yoga Mat", "HydroFlow Insulated Water Bottle", "ProSpeed Heavy Jump Rope", "Resistance Loops Band Set", "ToughSkin Leather Boxing Gloves", "AeroSpin Table Tennis Racket Set", "Pathfinder Trekking Pole Set", "Apex Muscle Foam Roller", "Trailblazer Hydration Backpack", "SwiftKick Leather Football", "VoltPulse Smart Ab Wheel"],
    descriptions: [
      "Ditch multiple dumbbells. Quick dial mechanism allows switching weights from 2.5kg up to 24kg on a single handle.",
      "Eco-friendly, non-slip, and odor-free TPE yoga mat. 6mm padding thickness protects joints and knees during pose hold.",
      "Double-walled vacuum insulated flask. Keeps drinks icy cold for 24 hours. Leakproof straw lid with sweat-free finish.",
      "Weighted cardio jump rope with high speed ball bearings. Heavy handles build wrist and forearm endurance.",
      "Set of 5 natural latex loop bands ranging from Light to Extra Heavy. Perfect for physical therapy or strength drills."
    ],
    prices: [4999, 1899, 1199, 799, 599, 2499, 1599, 1999, 999, 2299, 1299, 899],
    images: [
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1544033527-b192daee1f5b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1551632879-c8611f543c6c?auto=format&fit=crop&w=600&q=80"
    ]
  },
  beauty: {
    names: ["HydraRose Glow Face Serum", "Natural Jade Gua Sha Massage Tool", "ClayPure Detox Bentonite Clay Mask", "Sandalwood Botanical Essential Oil", "LashCurl Waterproof Black Mascara", "CocoGlow Argan Hair Serum", "Charcoal Bright Teeth Powder", "Mineral Sunscreen SPF 50 PA+++", "VelvetMatte Nude Cream Lipstick", "Luminous Mineral Eyeshadow Palette", "Citrus Grove Body Wash"],
    descriptions: [
      "Revitalize dull skin. Infused with pure rosewater distillate and hyaluronic acid weights. Deep hydration for glowing skin.",
      "Drape your skin in cool luxury. Face sculpting jade stone relieves muscle fatigue and aids face serum absorption.",
      "Deep pore cleansing bentonite clay. Formulated to clear oil and environmental toxins without damaging dry barriers.",
      "100% therapeutic grade essential sandalwood oil. Promotes calm and relaxes the mind with rich woody fragrances.",
      "Waterproof lengthening mascara. Flexible comb lifts lashes from root to tip without clumping or smudging."
    ],
    prices: [1199, 699, 899, 1499, 799, 999, 499, 1099, 899, 1799, 599],
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1631730359575-38e4755d772b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1598440947572-c2834b92b67f?auto=format&fit=crop&w=600&q=80"
    ]
  },
  books: {
    names: ["The Creative Mind: Habits of Design", "Aesthetica: The Philosophy of Space", "Gourmet Garden: Plant Based Recipes", "JavaScript Mastery: Modern Architecture", "Chasing Shadows: Science Fiction Novel", "Mindfulness: Finding Quiet in Chaos", "The Coffee Roast: A Historian's Journey", "Financial Freedom: Smart Investing 101", "Wonders of the Wild: Nature Journal", "Minimal Design: The Less is More Philosophy"],
    descriptions: [
      "Discover the routines of legendary innovators. A deep dive into creative design processes, mental focus, and grit.",
      "Unraveling how environments influence thoughts and behavior. A beautifully bound paperback focusing on architecture.",
      "Over 120 vibrant recipes emphasizing farm-to-table organic ingredients. Includes full-page color food photography.",
      "Master clean code, design patterns, and asynchronous structures in JavaScript. Absolute handbook for developers.",
      "A gripping space exploration adventure detailing humanity's first contact with dark matter entities in Orion."
    ],
    prices: [499, 599, 899, 1199, 399, 450, 699, 549, 799, 999],
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=600&q=80"
    ]
  },
  toys: {
    names: ["Builderbot DIY Robotics Kit", "Cosmic Glow Star Projector", "Retro Arcade Handheld Console", "Magnetic Wooden Building Blocks", "Mini Hand-Controlled Smart Drone", "Apex Wooden Train Track Set", "Cosmic Sandbox Kinetic Sand Set", "ActiveKids Bubble Blowing Mower", "Retro Speed Loop Track Racing Set"],
    descriptions: [
      "Unleash engineering skills. Build your own walking robot equipped with motor sensors and infrared detection.",
      "Cast the universe on your bedroom ceiling. Moving nebula cloud colors and realistic green laser stars create wonder.",
      "Retro pocket game console preloaded with 200 classic 8-bit games. Rechargeable battery makes it perfect for travel.",
      "Highly durable wooden blocks embedded with secure magnets. Inspires children's geometric and spatial creativity.",
      "Toss to launch. Motion-controlled flying drone requires no remote. Navigates around obstacles using smart sensors."
    ],
    prices: [2499, 1599, 1899, 1299, 2199, 1799, 999, 1499, 2799],
    images: [
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1500990721673-c87db18579d4?auto=format&fit=crop&w=600&q=80"
    ]
  },
  grocery: {
    names: ["Premium Roast Coffee Beans", "Organic Canadian Maple Syrup", "Cold Pressed Extra Virgin Olive Oil", "Ceremonial Grade Matcha Powder", "Himalayan Pink Rock Salt Grinder", "Pure Raw Manuka Honey MGO 400+", "Whole Wheat Rolled Oats", "Organic Ground Ceylon Cinnamon", "Salted Caramel Protein Granola Bar"],
    descriptions: [
      "Medium roast Arabica coffee beans sourced from single origin farms in Ethiopia. Yields rich citrus floral notes.",
      "100% pure Grade A dark maple syrup. Deep caramel flavor profile perfect for pancakes, waffles, and baking recipes.",
      "Handpicked olives cold-extracted within 24 hours. Exceptionally low acidity with fresh grassy pepper finishes.",
      "Finely stone-ground green tea leaves sourced from Uji, Japan. Rich in antioxidants with smooth earthy umami tastes.",
      "Premium pink salt crystals rich in trace minerals. Housed in a durable, adjustable ceramic core kitchen grinder."
    ],
    prices: [799, 1299, 1499, 1999, 399, 3499, 450, 499, 899],
    images: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543083503-4def71154f55?auto=format&fit=crop&w=600&q=80"
    ]
  }
};

// Generate 55 high-quality products per category, yielding 605 total products.
const generateProducts = () => {
  const list = [];
  let globalId = 1;

  CATEGORIES.forEach((category) => {
    const seed = SEED_DATA[category];
    
    // Generate exactly 55 products for this category
    for (let index = 0; index < 55; index++) {
      const nameSeed = seed.names[index % seed.names.length];
      const descSeed = seed.descriptions[index % seed.descriptions.length];
      const priceSeed = seed.prices[index % seed.prices.length];
      let imageSeed = seed.images[index % seed.images.length];
      
      // Brand-specific real-world phone images for mobiles category
      if (category === 'mobiles') {
        if (nameSeed.includes("iPhone")) {
          imageSeed = "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80"; // iPhone 15 Pro Max
        } else if (nameSeed.includes("Samsung")) {
          imageSeed = "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?auto=format&fit=crop&w=600&q=80"; // Samsung Galaxy S24 Ultra
        } else if (nameSeed.includes("Google") || nameSeed.includes("Pixel")) {
          imageSeed = "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80"; // Google Pixel 8 Pro
        } else if (nameSeed.includes("Motorola")) {
          imageSeed = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80"; // Motorola Edge 50
        } else if (nameSeed.includes("Realme")) {
          imageSeed = "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80"; // Realme 16T
        } else if (nameSeed.includes("Redmi")) {
          imageSeed = "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80"; // Redmi Note 13
        }
      }
      
      // Dynamic variance variables
      const specNum = 100 + index * 8;
      const rating = Number((4.0 + (index % 10) * 0.1).toFixed(1));
      const reviewsCount = 45 + (index * 7);
      
      // Differentiate names and descriptions slightly to prevent duplicates
      let title = "";
      let description = descSeed;
      let price = priceSeed;

      if (category === 'mobiles') {
        const specs = ["128GB Sky Blue", "256GB Platinum Gray", "512GB Obsidian Black", "Ultra Thin Edition"][index % 4];
        title = `${nameSeed} (${specs})`;
        price = Math.round((priceSeed * (1 + (index % 3) * 0.1)));
      } else if (category === 'electronics') {
        const gen = ["Gen 2", "Pro Series", "v3", "Classic"][index % 4];
        title = `${nameSeed} ${gen}`;
        price = Math.round(priceSeed * (1 + (index % 4) * 0.05));
      } else if (category === 'fashion') {
        const color = ["Crimson Red", "Midnight Blue", "Forest Green", "Classic Slate", "Ivory White"][index % 5];
        const size = ["S", "M", "L", "XL"][index % 4];
        title = `${nameSeed} (${color}, Size ${size})`;
        description = `${descSeed} Comes in high-comfort premium fabric selections.`;
        price = Math.round(priceSeed * (0.9 + (index % 5) * 0.1));
      } else if (category === 'books') {
        const vol = `Vol. ${Math.floor(index / 10) + 1}`;
        title = `${nameSeed} (${vol})`;
        description = `${descSeed} A comprehensive reading material for scholars.`;
        price = Math.round(priceSeed + (index * 15));
      } else {
        const model = `Model M-${specNum}`;
        title = `${nameSeed} (${model})`;
        price = Math.round(priceSeed * (1 + (index % 5) * 0.08));
      }

      // Safeguard price bounds to avoid zero or negative prices
      if (price <= 0) price = 499;

      // Rule: In every category, at least 15 products must be marked as new launches
      // We will mark the first 16 products of each category as new launches!
      const isNew = index < 16;

      // Dynamic discount calculation
      const discountPercent = 10 + (index % 5) * 5; // 10%, 15%, 20%, 25%, 30%
      const originalPrice = Math.round(price / (1 - discountPercent / 100));

      list.push({
        id: globalId++,
        title,
        price,
        originalPrice,
        discountPercent,
        category,
        rating,
        reviewsCount,
        image: imageSeed,
        description,
        isNew
      });
    }
  });

  return list;
};

export const PRODUCTS_DB = generateProducts();
