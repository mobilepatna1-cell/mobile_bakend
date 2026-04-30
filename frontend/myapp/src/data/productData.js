// data/products.js
// Central product catalogue for MyShop
// productType: 'mobile' | 'accessory'
// All prices in INR (₹)

export const PRODUCTS = [

  /* ═══════════ MOBILES ═══════════ */
  {
    id: 'p001',
    productName: 'iPhone 15 Pro Max',
    productSlug: 'iphone-15-pro-max',
    productImage: {
      main: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
      ],
    },
    productType: 'mobile',
    brand: 'Apple',
    category: 'electronics',
    badge: 'Hot',                    // 'Hot' | 'Sale' | 'Top Rated' | 'New' | null
    price: 134900,
    originalPrice: 159900,
    inStock: true,
    stockCount: 14,
    rating: 4.8,
    reviewCount: 2341,
    highlights: [
      'A17 Pro chip — fastest mobile CPU',
      'Titanium design, lighter than ever',
      '48MP main + 12MP ultra-wide + 12MP 5× telephoto',
      'USB-C with USB 3 speeds',
    ],
    productDetails: {
      model: 'Apple iPhone 15 Pro Max',
      releaseYear: 2023,
      display: {
        size: '6.7 inch',
        type: 'Super Retina XDR OLED',
        resolution: '2796 × 1290 px',
        refreshRate: '120 Hz ProMotion',
        brightness: '2000 nits peak',
      },
      processor: {
        chip: 'Apple A17 Pro',
        cores: '6-core CPU, 6-core GPU',
        nm: '3 nm',
        neuralEngine: '16-core',
      },
      ram: '8 GB',
      storage: ['256 GB', '512 GB', '1 TB'],
      camera: {
        main: '48 MP, f/1.78, OIS',
        ultraWide: '12 MP, f/2.2, 120° FOV',
        telephoto: '12 MP, f/2.8, 5× optical zoom',
        front: '12 MP TrueDepth, f/1.9',
        videoMax: '4K @ 60fps ProRes',
        features: ['Cinematic mode', 'Action mode', 'Macro photography', 'Night mode'],
      },
      battery: {
        capacity: '4422 mAh',
        life: 'Up to 29 hrs video playback',
        chargingWired: '27W fast charging',
        chargingWireless: 'MagSafe 15W, Qi 7.5W',
      },
      os: 'iOS 17',
      connectivity: {
        network: '5G (Sub-6 GHz + mmWave)',
        wifi: 'Wi-Fi 6E',
        bluetooth: 'Bluetooth 5.3',
        nfc: true,
        usb: 'USB-C (USB 3)',
        simType: 'Nano-SIM + eSIM (Dual eSIM in India)',
      },
      dimensions: { height: '159.9 mm', width: '76.7 mm', depth: '8.25 mm', weight: '221 g' },
      colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
      material: 'Titanium frame, textured matte glass back',
      biometrics: ['Face ID'],
      waterResistance: 'IP68 (6m for 30 min)',
      warranty: '1 year manufacturer warranty',
      inTheBox: ['iPhone 15 Pro Max', 'USB-C Cable (1m)', 'Documentation'],
    },
  },

  {
    id: 'p002',
    productName: 'Samsung Galaxy S24 Ultra',
    productSlug: 'samsung-galaxy-s24-ultra',
    productImage: {
      main: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80',
        'https://images.unsplash.com/photo-1542779283-429940ce8336?w=600&q=80',
      ],
    },
    productType: 'mobile',
    brand: 'Samsung',
    category: 'electronics',
    badge: 'Sale',
    price: 89999,
    originalPrice: 109999,
    inStock: true,
    stockCount: 22,
    rating: 4.7,
    reviewCount: 1852,
    highlights: [
      'Built-in S Pen — first time on Ultra',
      '200 MP main camera with AI Scene Optimizer',
      'Snapdragon 8 Gen 3 — fastest Android chip',
      '5000 mAh battery with 45W fast charge',
    ],
    productDetails: {
      model: 'Samsung Galaxy S24 Ultra',
      releaseYear: 2024,
      display: {
        size: '6.8 inch',
        type: 'Dynamic AMOLED 2X',
        resolution: '3088 × 1440 px (QHD+)',
        refreshRate: '1–120 Hz adaptive',
        brightness: '2600 nits peak',
        protection: 'Corning Gorilla Glass Armor',
      },
      processor: {
        chip: 'Snapdragon 8 Gen 3',
        cores: 'Octa-core (1×3.39 GHz + 3×3.1 GHz + 2×2.9 GHz + 2×2.2 GHz)',
        nm: '4 nm',
      },
      ram: '12 GB',
      storage: ['256 GB', '512 GB', '1 TB'],
      camera: {
        main: '200 MP, f/1.7, OIS, PDAF',
        ultraWide: '12 MP, f/2.2, 120° FOV',
        telephoto1: '10 MP, f/2.4, 3× optical zoom',
        telephoto2: '50 MP, f/3.4, 5× optical zoom',
        front: '12 MP, f/2.2',
        videoMax: '8K @ 30fps',
        features: ['AI Zoom (100×)', 'ProVisual Engine', 'Nightography', 'Expert RAW'],
      },
      battery: {
        capacity: '5000 mAh',
        life: 'Up to 27 hrs video playback',
        chargingWired: '45W super fast charging',
        chargingWireless: '15W wireless, 4.5W reverse wireless',
      },
      os: 'Android 14 + One UI 6.1',
      connectivity: {
        network: '5G (Sub-6 GHz + mmWave)',
        wifi: 'Wi-Fi 7',
        bluetooth: 'Bluetooth 5.3',
        nfc: true,
        usb: 'USB-C (USB 3.2)',
        simType: 'Nano-SIM + eSIM',
      },
      dimensions: { height: '162.3 mm', width: '79.0 mm', depth: '8.6 mm', weight: '232 g' },
      colors: ['Titanium Black', 'Titanium Gray', 'Titanium Violet', 'Titanium Yellow'],
      material: 'Titanium frame, Armor Aluminum',
      biometrics: ['Under-display fingerprint (ultrasonic)', 'Face recognition'],
      spen: { included: true, latency: '2.8 ms', tilt: true },
      waterResistance: 'IP68 (2m for 30 min)',
      warranty: '1 year manufacturer warranty',
      inTheBox: ['Galaxy S24 Ultra', 'S Pen', 'USB-C Cable', 'Ejection Pin'],
    },
  },

  {
    id: 'p003',
    productName: 'Google Pixel 8 Pro',
    productSlug: 'google-pixel-8-pro',
    productImage: {
      main: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80',
      ],
    },
    productType: 'mobile',
    brand: 'Google',
    category: 'electronics',
    badge: null,
    price: 79999,
    originalPrice: 94999,
    inStock: true,
    stockCount: 9,
    rating: 4.6,
    reviewCount: 987,
    highlights: [
      'Google Tensor G3 — AI-first chip',
      'Temperature sensor — world first on a phone',
      'Magic Eraser, Photo Unblur, Best Take AI features',
      '7 years of OS + security updates',
    ],
    productDetails: {
      model: 'Google Pixel 8 Pro',
      releaseYear: 2023,
      display: {
        size: '6.7 inch',
        type: 'LTPO OLED',
        resolution: '2992 × 1344 px (WQHD+)',
        refreshRate: '1–120 Hz LTPO',
        brightness: '2400 nits peak',
        protection: 'Corning Gorilla Glass Victus 2',
      },
      processor: {
        chip: 'Google Tensor G3',
        cores: 'Nona-core',
        nm: '4 nm',
        tpu: 'Google TPU (6th gen)',
      },
      ram: '12 GB',
      storage: ['128 GB', '256 GB', '1 TB'],
      camera: {
        main: '50 MP, f/1.68, OIS, PDAF',
        ultraWide: '48 MP, f/1.95, autofocus',
        telephoto: '48 MP, f/2.8, 5× optical zoom',
        front: '10.5 MP, f/2.2',
        videoMax: '4K @ 60fps',
        features: ['Magic Eraser', 'Photo Unblur', 'Best Take', 'Night Sight', 'Astrophotography'],
      },
      battery: {
        capacity: '5050 mAh',
        life: 'Up to 24 hrs (up to 72 hrs Extreme Battery Saver)',
        chargingWired: '30W wired fast charging',
        chargingWireless: '23W wireless (Pixel Stand), 12W Qi',
      },
      os: 'Android 14 (guaranteed Android 21)',
      connectivity: {
        network: '5G',
        wifi: 'Wi-Fi 7',
        bluetooth: 'Bluetooth 5.3',
        nfc: true,
        usb: 'USB-C (USB 3.2)',
        simType: 'Nano-SIM + eSIM',
      },
      dimensions: { height: '162.6 mm', width: '76.5 mm', depth: '8.8 mm', weight: '213 g' },
      colors: ['Obsidian', 'Porcelain', 'Bay'],
      material: 'Polished aluminum frame, matte glass back',
      biometrics: ['Under-display fingerprint', 'Face Unlock'],
      extras: ['Temperature sensor', 'Thermometer app'],
      waterResistance: 'IP68',
      warranty: '1 year manufacturer warranty',
      inTheBox: ['Pixel 8 Pro', 'USB-C Cable (1m)', 'Quick Switch Adapter'],
    },
  },

  /* ═══════════ ACCESSORIES ═══════════ */
  {
    id: 'p004',
    productName: 'AirPods Pro (2nd Gen)',
    productSlug: 'airpods-pro-2nd-gen',
    productImage: {
      main: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&q=80',
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80',
      ],
    },
    productType: 'accessory',
    accessoryType: 'earbuds',
    brand: 'Apple',
    category: 'electronics',
    badge: 'Top Rated',
    price: 19900,
    originalPrice: 24900,
    inStock: true,
    stockCount: 48,
    rating: 4.9,
    reviewCount: 4120,
    highlights: [
      'Active Noise Cancellation — 2× better than gen 1',
      'Adaptive Transparency mode',
      'Personalised Spatial Audio with head tracking',
      'Up to 30 hrs total battery with case',
    ],
    productDetails: {
      model: 'Apple AirPods Pro (2nd generation)',
      releaseYear: 2022,
      type: 'In-ear TWS',
      chip: 'Apple H2',
      anc: { supported: true, type: 'Active Noise Cancellation + Adaptive Transparency' },
      audio: {
        drivers: 'Custom Apple driver + high dynamic range amplifier',
        spatialAudio: true,
        headTracking: true,
        adaptiveEQ: true,
      },
      battery: {
        budsLife: '6 hrs (ANC on)',
        totalWithCase: '30 hrs',
        caseCharging: 'Lightning + MagSafe + Qi',
        quickCharge: '5 min = 1 hr playback',
      },
      connectivity: {
        bluetooth: 'Bluetooth 5.3',
        range: '10 m',
        pairing: 'One-tap instant pairing (iPhone)',
        multipoint: false,
      },
      controls: 'Force sensor, touch swipe volume (new)',
      voiceAssistant: 'Siri',
      waterResistance: { buds: 'IPX4', case: 'IPX4' },
      compatibility: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'Apple TV'],
      colors: ['White'],
      dimensions: {
        buds: '30.9 × 21.8 × 24 mm',
        case: '45.2 × 60.6 × 21.7 mm',
        weight: { eachBud: '5.3 g', case: '50.8 g' },
      },
      warranty: '1 year manufacturer warranty',
      inTheBox: ['AirPods Pro (2nd gen)', 'MagSafe Charging Case (Lightning)', 'S/M/L ear tips', 'Lightning to USB-C Cable'],
    },
    compatibleWith: ['iPhone 8 and later', 'iPad (5th gen and later)', 'Mac (macOS Monterey+)'],
  },

  {
    id: 'p005',
    productName: 'Anker 65W GaN Charger (4-port)',
    productSlug: 'anker-65w-gan-charger',
    productImage: {
      main: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
      ],
    },
    productType: 'accessory',
    accessoryType: 'charger',
    brand: 'Anker',
    category: 'electronics',
    badge: 'New',
    price: 2999,
    originalPrice: 3999,
    inStock: true,
    stockCount: 130,
    rating: 4.7,
    reviewCount: 876,
    highlights: [
      '65W total output — charge laptop + phone simultaneously',
      'GaN II technology — 35% smaller than standard chargers',
      'PowerIQ 3.0 intelligent power delivery',
      'MultiProtocol: PD 3.0, QC 4.0+, AFC, FCP',
    ],
    productDetails: {
      model: 'Anker 736 Charger (Nano II 65W)',
      type: 'GaN wall charger',
      totalPower: '65W',
      ports: [
        { port: 'USB-C 1', maxOutput: '65W (solo) / 45W (shared)', protocols: ['PD 3.0', 'PPS', 'QC 4.0+'] },
        { port: 'USB-C 2', maxOutput: '20W', protocols: ['PD 3.0'] },
        { port: 'USB-A',   maxOutput: '22.5W', protocols: ['QC 3.0', 'AFC', 'FCP'] },
      ],
      technology: 'GaN II (Gallium Nitride)',
      safetyFeatures: ['Overcharge protection', 'Overheat protection', 'Short-circuit protection', 'PowerSafe technology'],
      input: '100–240V AC, 50/60Hz (global compatible)',
      dimensions: '62 × 62 × 32 mm',
      weight: '140 g',
      colors: ['Black', 'White'],
      certifications: ['BIS certified', 'CE', 'FCC'],
      warranty: '18 months manufacturer warranty',
      inTheBox: ['Anker 65W GaN Charger', 'Welcome guide'],
    },
    compatibleWith: ['iPhone 15 series', 'Samsung Galaxy S24 series', 'MacBook Air (M1/M2)', 'iPad Pro', 'All USB-C devices'],
  },

  {
    id: 'p006',
    productName: 'Spigen Ultra Hybrid Case — iPhone 15 Pro',
    productSlug: 'spigen-ultra-hybrid-iphone-15-pro',
    productImage: {
      main: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80',
      ],
    },
    productType: 'accessory',
    accessoryType: 'case',
    brand: 'Spigen',
    category: 'electronics',
    badge: null,
    price: 999,
    originalPrice: 1499,
    inStock: true,
    stockCount: 204,
    rating: 4.5,
    reviewCount: 3210,
    highlights: [
      'Crystal-clear back — show off your iPhone color',
      'Air Cushion corners absorb drops',
      'Mil-Grade MIL-STD-810G drop protection',
      'Yellowing-resistant polycarbonate',
    ],
    productDetails: {
      model: 'Spigen Ultra Hybrid (ACS06714)',
      type: 'Protective phone case',
      compatibleModel: 'iPhone 15 Pro (6.1 inch)',
      material: {
        back: 'Hard polycarbonate (anti-yellow)',
        bumper: 'TPU (thermoplastic polyurethane)',
      },
      protection: {
        dropRating: 'MIL-STD-810G',
        corners: 'Air Cushion technology',
        raisedBezels: { front: '1.5 mm', camera: '0.8 mm' },
      },
      wireless: { magsafe: true, qi: true },
      finish: 'Matte frame, clear back',
      portCoverage: false,
      screenProtectorIncluded: false,
      colors: ['Crystal Clear', 'Frost Black', 'Navy Blue', 'Sand Beige'],
      dimensions: { height: '143.9 mm', width: '72.6 mm', depth: '10.2 mm', addedBulk: '+1.5 mm per side' },
      weight: '29 g',
      warranty: 'Lifetime manufacturer warranty',
      inTheBox: ['Spigen Ultra Hybrid Case'],
    },
    compatibleWith: ['iPhone 15 Pro (6.1 inch only)'],
  },

  {
    id: 'p007',
    productName: 'OnePlus 12',
    productSlug: 'oneplus-12',
    productImage: {
      main: 'https://images.unsplash.com/photo-1544866092-1935c5ef2a8f?w=600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1544866092-1935c5ef2a8f?w=600&q=80',
      ],
    },
    productType: 'mobile',
    brand: 'OnePlus',
    category: 'electronics',
    badge: 'New',
    price: 64999,
    originalPrice: 69999,
    inStock: true,
    stockCount: 35,
    rating: 4.6,
    reviewCount: 1123,
    highlights: [
      'Snapdragon 8 Gen 3 flagship performance',
      'Hasselblad camera system — tuned by masters',
      '100W SUPERVOOC — 0 to 100% in 26 minutes',
      '50W wireless charging',
    ],
    productDetails: {
      model: 'OnePlus 12 (CPH2573)',
      releaseYear: 2024,
      display: {
        size: '6.82 inch',
        type: 'LTPO3 AMOLED',
        resolution: '3168 × 1440 px (QHD+)',
        refreshRate: '1–120 Hz LTPO',
        brightness: '4500 nits peak',
        protection: 'Corning Gorilla Glass Victus 2',
      },
      processor: {
        chip: 'Snapdragon 8 Gen 3',
        nm: '4 nm',
      },
      ram: '12 GB / 16 GB',
      storage: ['256 GB', '512 GB'],
      camera: {
        main: '50 MP Sony LYT-808, f/1.6, OIS',
        ultraWide: '48 MP, f/2.2, 114° FOV',
        telephoto: '64 MP, f/2.6, 3× optical zoom',
        front: '32 MP, f/2.4',
        videoMax: '4K @ 60fps',
        collab: 'Hasselblad Natural Colour Calibration',
        features: ['Hasselblad Pro mode', 'XPan mode', 'Master scene recognition'],
      },
      battery: {
        capacity: '5400 mAh',
        life: 'All-day battery',
        chargingWired: '100W SUPERVOOC',
        chargingWireless: '50W AirVOOC',
        chargingReverse: '10W reverse wireless',
        chargeTime: '0–100% in ~26 min (wired)',
      },
      os: 'Android 14 + OxygenOS 14',
      connectivity: {
        network: '5G',
        wifi: 'Wi-Fi 7',
        bluetooth: 'Bluetooth 5.4',
        nfc: true,
        usb: 'USB-C (USB 3.2)',
        simType: 'Dual Nano-SIM (no eSIM in India)',
      },
      dimensions: { height: '164.3 mm', width: '75.8 mm', depth: '9.15 mm', weight: '220 g' },
      colors: ['Silky Black', 'Flowy Emerald'],
      material: 'Aluminium frame, glass back (Emerald) / vegan leather (Black)',
      biometrics: ['Under-display fingerprint (optical)', 'Face Unlock'],
      waterResistance: 'IP65',
      warranty: '1 year manufacturer warranty',
      inTheBox: ['OnePlus 12', '100W SUPERVOOC charger', 'USB-C Cable', 'Case', 'SIM tray tool'],
    },
  },
]

/* ─── Derived helpers ─── */

/** All mobile products */
export const MOBILE_PRODUCTS = PRODUCTS.filter(p => p.productType === 'mobile')

/** All accessory products */
export const ACCESSORY_PRODUCTS = PRODUCTS.filter(p => p.productType === 'accessory')

/** Find by id */
export function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) ?? null
}

/** Find by slug */
export function getProductBySlug(slug) {
  return PRODUCTS.find(p => p.productSlug === slug) ?? null
}

/** Discount percentage */
export function discountPercent(product) {
  return Math.round((1 - product.price / product.originalPrice) * 100)
}

/** Same brand / type / category first; excludes current product */
export function getRelatedProducts(product, limit = 4) {
  return PRODUCTS.filter(p => p.id !== product.id)
    .map(p => ({
      p,
      score:
        (p.brand === product.brand ? 4 : 0) +
        (p.productType === product.productType ? 3 : 0) +
        (p.category === product.category ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => x.p)
}