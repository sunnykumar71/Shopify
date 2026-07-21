import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'prod_monster',
    title: 'Pocket Monster 4WD Off-Road RC',
    handle: 'pocket-monster-4wd',
    price: 1799,
    compareAtPrice: 2699,
    rating: 4.9,
    reviewsCount: 168,
    images: [
      '/src/assets/images/crawler_car_1784638729090.jpg',
      'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'POCKET MONSTER',
    overlaySubtitle: 'Crush It All',
    overlayBadge: 'RC OFF-ROAD',
    secondaryBadge: 'BESTSELLER',
    tag: 'SELLING FAST',
    colors: ['Blue', 'Yellow', 'Red', 'Orange', 'Green'],
    colorCodes: ['#2563EB', `#FBBF24`, `#EF4444`, `#F97316`, `#22C55E`],
    soldCountText: '16 sold this month',
    shortDescription: 'Unleash the beast. Over-sized micro monster wheels and heavy-duty portal axle simulation for high-climbing over desk obstacles.',
    description: `The Pocket Monster 4WD is the ultimate desktop monster truck, packing extreme crawler suspension and high-torque crawling action. Featuring massive, deep-dish micro rubber chevron tires, this micro machine automatically conquers high office obstacles, allowing you to pull off incredible desk-climbing stunts across keyboards, books, and laptops.`,
    features: [
      'Oversized chevron-tread micro rubber monster tires',
      'High-clearance raised portal axle simulation suspension',
      'Heavy-duty planetary gear transmission for ultimate torque',
      'Vibrant custom flag antenna and high-brightness spotlight bar',
      'Includes micro stunt obstacle cylinders'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '55mm x 32mm x 28mm',
      'Weight': '21 grams',
      'Ground Clearance': '8mm (Super high for micro scale!)',
      'Battery': '3.7V 80mAh high-discharge LiPo',
      'Charging Time': '22 minutes',
      'Drive Type': 'High-torque 4WD'
    },
    warranty: '1-Year Structural Warranty & 7-Day Replacements',
    stockStatus: 'low_stock',
    stockCount: 5,
    variants: [
      {
        id: 'var_monster_blue',
        name: 'Blue - Standard',
        price: 1799,
        compareAtPrice: 2699,
        stock: 5,
        options: { 'Color': 'Blue', 'Package': 'Standard' }
      },
      {
        id: 'var_monster_yellow',
        name: 'Yellow - Standard',
        price: 1799,
        compareAtPrice: 2699,
        stock: 3,
        options: { 'Color': 'Yellow', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_monster_1',
        author: 'Aman S.',
        rating: 5,
        date: 'July 18, 2026',
        verified: true,
        title: 'Hilarious and fun!',
        content: 'I love driving this over stacks of sticky notes and my computer mouse. The huge tires really make a difference. Highly recommended!'
      }
    ]
  },
  {
    id: 'prod_f1',
    title: 'Pocket F1 Classic Track RC',
    handle: 'pocket-f1-classic',
    price: 1699,
    compareAtPrice: 2299,
    rating: 4.8,
    reviewsCount: 94,
    images: [
      'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80',
      '/src/assets/images/drift_car_1784638713375.jpg'
    ],
    overlayTitle: 'POCKET F1',
    overlaySubtitle: 'Open-Wheel Drift',
    overlayBadge: 'RC DRIFT',
    secondaryBadge: '',
    tag: '',
    colors: ['White', 'Red'],
    colorCodes: ['#FFFFFF', '#EF4444'],
    soldCountText: '',
    shortDescription: 'Classic open-wheel Grand Prix model with specialized hard polymer drift rings. Pull high-speed, sweeping sideways slides.',
    description: `The Pocket F1 Classic Track RC is designed for pure track velocity and sweeping drifting angles. Stripping away heavy components to achieve an incredibly light profile, this open-wheel bullet model turns any smooth wooden, tile, or linoleum surface into a professional GP circuit.`,
    features: [
      'Authentic open-wheel formula suspension simulation styling',
      'Fully functional LED warning lights on rear spoiler',
      'Includes specialized hard-polymer drift slick rings',
      'USB-C rapid charging directly from transmitter'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '52mm x 25mm x 16mm',
      'Weight': '13 grams',
      'Top Speed': '15 km/h',
      'Battery': '3.7V 70mAh LiPo',
      'Charging Time': '20 minutes',
      'Drive Type': 'RWD with Drift Setup'
    },
    warranty: '1-Year Limited Hobby Warranty & 7-Day Replacements',
    stockStatus: 'low_stock',
    stockCount: 2,
    variants: [
      {
        id: 'var_f1_white',
        name: 'White - Standard',
        price: 1699,
        compareAtPrice: 2299,
        stock: 2,
        options: { 'Color': 'White', 'Package': 'Standard' }
      },
      {
        id: 'var_f1_red',
        name: 'Red - Standard',
        price: 1699,
        compareAtPrice: 2299,
        stock: 1,
        options: { 'Color': 'Red', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_f1_1',
        author: 'Rohan M.',
        rating: 5,
        date: 'July 15, 2026',
        verified: true,
        title: 'Incredible speed!',
        content: 'This thing is lightning fast on tile floors. Sweeping drift angles are very stable thanks to the balanced RWD. Absolute recommend!'
      }
    ]
  },
  {
    id: 'prod_thar',
    title: 'Pocket Thar Off-Road RC',
    handle: 'pocket-thar-offroad',
    price: 1299,
    compareAtPrice: 1999,
    rating: 4.7,
    reviewsCount: 112,
    images: [
      'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=600&q=80',
      '/src/assets/images/crawler_car_1784638729090.jpg'
    ],
    overlayTitle: 'POCKET THAR',
    overlaySubtitle: 'Made for India',
    overlayBadge: 'RC OFF-ROAD',
    secondaryBadge: '',
    tag: '',
    colors: ['Blue', 'Yellow', 'White', 'Black'],
    colorCodes: ['#1E40AF', '#EAB308', '#FFFFFF', '#111827'],
    soldCountText: '',
    shortDescription: 'India\'s beloved off-road king, scaled down for your workspace. True four-link metal suspension linkages and high climbing power.',
    description: `Pay homage to the ultimate Indian off-roader. Outfitted with specialized high-articulation suspension, standard full-time locked differentials, and heavy rubber lug-treads that bite into any study table surface.`,
    features: [
      'True 4-link high-articulation off-road suspension',
      'Solid heavy-duty steel gear ratios for scaling steep slopes',
      'Signature Indian off-road grille and scale decals',
      'High-brightness bumper LED light bar'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '53mm x 28mm x 26mm',
      'Weight': '18 grams',
      'Climbing Angle': 'Up to 50 degrees',
      'Battery': '3.7V 80mAh LiPo',
      'Charging Time': '20 minutes',
      'Drive Type': 'Locked 4WD'
    },
    warranty: '1-Year Structural Warranty & 7-Day Replacements',
    stockStatus: 'in_stock',
    stockCount: 4,
    variants: [
      {
        id: 'var_thar_blue',
        name: 'Blue - Standard',
        price: 1299,
        compareAtPrice: 1999,
        stock: 4,
        options: { 'Color': 'Blue', 'Package': 'Standard' }
      },
      {
        id: 'var_thar_yellow',
        name: 'Yellow - Standard',
        price: 1299,
        compareAtPrice: 1999,
        stock: 3,
        options: { 'Color': 'Yellow', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_thar_1',
        author: 'Vikram K.',
        rating: 5,
        date: 'July 14, 2026',
        verified: true,
        title: 'Perfect scale details!',
        content: 'Looks exactly like the real Thar! Crawls over books, rulers, and even my mouse without breaking a sweat.'
      }
    ]
  },
  {
    id: 'prod_porsche',
    title: 'Pocket Porsche GT3 Drift RC',
    handle: 'pocket-porsche-gt3',
    price: 1299,
    compareAtPrice: 1999,
    rating: 4.8,
    reviewsCount: 86,
    images: [
      '/src/assets/images/drift_car_1784638713375.jpg',
      'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'POCKET PORSCHE',
    overlaySubtitle: 'GT3 Drift Silhouette',
    overlayBadge: 'RC DRIFT',
    secondaryBadge: '',
    tag: '15 KMPH',
    colors: ['Dark Blue', 'Yellow', 'Red'],
    colorCodes: ['#1E3A8A', '#EAB308', '#EF4444'],
    soldCountText: '8 sold this month',
    shortDescription: 'High-speed counter-steering and extreme sideways drifting. Outfitted with matte-carbon chassis and dual-sensor active gyro core.',
    description: `Bring the thrilling speed of the racetrack to your desktop. The Pocket Porsche features a built-in micro gyroscope that automatically balances your cornering angles, allowing even first-time drivers to sustain deep, sweep slides.`,
    features: [
      'Built-in Adjustable Micro-Gyroscope (ESP) for drift control',
      'High-performance RWD layout with working rear differential',
      'Carbon-fiber composite styling and detailed wing spoiler',
      'USB-C charging in less than 25 minutes'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '50mm x 25mm x 19mm',
      'Weight': '16 grams',
      'Top Speed': '15 km/h',
      'Battery': '3.7V 75mAh LiPo',
      'Charging Time': '25 minutes',
      'Drive Type': 'RWD Active Drift Setup'
    },
    warranty: '1-Year Limited Warranty & 7-Day Free Replacements',
    stockStatus: 'in_stock',
    stockCount: 4,
    variants: [
      {
        id: 'var_porsche_blue',
        name: 'Dark Blue - Standard',
        price: 1299,
        compareAtPrice: 1999,
        stock: 4,
        options: { 'Color': 'Dark Blue', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_porsche_1',
        author: 'Arjun P.',
        rating: 5,
        date: 'July 19, 2026',
        verified: true,
        title: 'Stunning drifter!',
        content: 'This holds slides incredibly well on my study table. Super smooth controls and looks beautiful!'
      }
    ]
  },
  {
    id: 'prod_bmw',
    title: 'Pocket BMW Drift RC',
    handle: 'pocket-bmw-drift',
    price: 1399,
    compareAtPrice: 2199,
    rating: 4.9,
    reviewsCount: 75,
    images: [
      'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80',
      '/src/assets/images/drift_car_1784638713375.jpg'
    ],
    overlayTitle: 'POCKET BMW',
    overlaySubtitle: 'High-Angle Slider',
    overlayBadge: 'RC DRIFT',
    secondaryBadge: 'NEW',
    tag: 'SELLING FAST',
    colors: ['White', 'Blue', 'Red'],
    colorCodes: ['#FFFFFF', '#3B82F6', '#EF4444'],
    soldCountText: '12 sold this month',
    shortDescription: 'Aerodynamic track speed and extreme high-angle slides. Active counter-steering assist with micro digital servo.',
    description: `Engineered for pure sideways precision. The Pocket BMW Drift RC matches an aerodynamic light profile with specialized hard-polymer tyres for breaking traction effortlessly.`,
    features: [
      'Interactive dual-sensor gyro steering controller',
      'Aero-tuned matte white polycarbonate drift shell',
      'Tail lights that flare during active breaking',
      'Pinpoint 2.4Ghz digital proportional remote'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '50mm x 24mm x 18mm',
      'Weight': '15 grams',
      'Top Speed': '14 km/h',
      'Battery': '3.7V 75mAh LiPo',
      'Charging Time': '20 minutes',
      'Drive Type': 'RWD Drift Core'
    },
    warranty: '1-Year Limited Hobby Warranty & 7-Day Replacements',
    stockStatus: 'in_stock',
    stockCount: 6,
    variants: [
      {
        id: 'var_bmw_white',
        name: 'White - Standard',
        price: 1399,
        compareAtPrice: 2199,
        stock: 6,
        options: { 'Color': 'White', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_bmw_1',
        author: 'Siddharth R.',
        rating: 5,
        date: 'July 20, 2026',
        verified: true,
        title: 'Mind-boggling sideways slides',
        content: 'Unbelievably precise. Once you get the drift angle set, it just locks in and glides. Very high-quality remote control.'
      }
    ]
  },
  {
    id: 'prod_police',
    title: 'Pocket Police Interceptor',
    handle: 'pocket-police-interceptor',
    price: 1499,
    compareAtPrice: 1999,
    rating: 4.6,
    reviewsCount: 42,
    images: [
      'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'POCKET POLICE',
    overlaySubtitle: 'Siren Pursuit',
    overlayBadge: 'RC RACER',
    secondaryBadge: 'NEW',
    tag: 'STROBES',
    colors: ['Black', 'White'],
    colorCodes: ['#111827', '#FFFFFF'],
    soldCountText: '5 sold this month',
    shortDescription: 'Equipped with flashing blue and red LED strobe bars. Apprehend other micro desktop drifters in high-pursuit style.',
    description: `Maintain laws of speed on your desktop Grand Prix. Outfitted with true police strobe light bars on top, high-traction speed tyres, and double-rate speed selectors (Patrol mode vs Pursuit turbo mode).`,
    features: [
      'Highly visible flashing blue and red LED rooftop bar',
      'Patrol livery with scale heavy push-bumpers',
      'Proportional digital high-response speed controls',
      'Charges in under 18 minutes'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '50mm x 25mm x 18mm',
      'Weight': '15 grams',
      'Top Speed': '13 km/h',
      'Strobes': 'Vibrant blue & red flashing LEDs',
      'Battery': '3.7V 70mAh LiPo',
      'Charging Time': '18 minutes',
      'Drive Type': 'RWD Pursuit Setup'
    },
    warranty: '1-Year Limited Warranty & 7-Day Free Replacements',
    stockStatus: 'low_stock',
    stockCount: 5,
    variants: [
      {
        id: 'var_police_black',
        name: 'Black/White - Standard',
        price: 1499,
        compareAtPrice: 1999,
        stock: 5,
        options: { 'Color': 'Black & White', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_police_1',
        author: 'Kartik D.',
        rating: 5,
        date: 'July 18, 2026',
        verified: true,
        title: 'Amazing strobes!',
        content: 'Blinking lights are very bright and realistic. Makes chase games with other drifters incredibly fun.'
      }
    ]
  },
  {
    id: 'prod_atv',
    title: 'Pocket ATV Quad Off-Road',
    handle: 'pocket-atv-quad',
    price: 1199,
    compareAtPrice: 1799,
    rating: 4.5,
    reviewsCount: 29,
    images: [
      'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'POCKET ATV',
    overlaySubtitle: 'All-Terrain Beast',
    overlayBadge: 'RC OFF-ROAD',
    secondaryBadge: 'NEW',
    tag: '',
    colors: ['Black', 'Red'],
    colorCodes: ['#111827', '#EF4444'],
    soldCountText: '',
    shortDescription: 'Rugged all-terrain micro ATV quad frame with large-lug tyres for ripping across carpet paths and desk books.',
    description: `Classic quad bike scaling. Heavily treaded rubber quad tyres, full driver-bar detailing, and a crash-resistant polymer shell to survive rapid rollovers.`,
    features: [
      'Classic sand quad handlebar design',
      'Oversized heavy-grip mud tyres',
      'Long-travel shock absorption frame',
      'High-torque geared micro engine'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '51mm x 30mm x 24mm',
      'Weight': '16 grams',
      'Battery': '3.7V 70mAh LiPo',
      'Charging Time': '20 minutes',
      'Drive Type': 'RWD Quad Core'
    },
    warranty: '1-Year Structural Warranty & 7-Day Replacements',
    stockStatus: 'in_stock',
    stockCount: 10,
    variants: [
      {
        id: 'var_atv_black',
        name: 'Black - Standard',
        price: 1199,
        compareAtPrice: 1799,
        stock: 10,
        options: { 'Color': 'Black', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_atv_1',
        author: 'Pooja T.',
        rating: 5,
        date: 'July 05, 2026',
        verified: true,
        title: 'Very fun on rugs!',
        content: 'Bounces around nicely. Lands perfectly and drives over small rug bumps effortlessly.'
      }
    ]
  },
  {
    id: 'prod_defender',
    title: 'Pocket Defender Classic RC',
    handle: 'pocket-defender-classic',
    price: 1599,
    compareAtPrice: 2399,
    rating: 4.7,
    reviewsCount: 51,
    images: [
      'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'POCKET DEFENDER',
    overlaySubtitle: 'Legacy Off-Road',
    overlayBadge: 'RC OFF-ROAD',
    secondaryBadge: '',
    tag: 'POPULAR',
    colors: ['Green', 'Sand', 'Black'],
    colorCodes: ['#14532D', '#FEF08A', '#111827'],
    soldCountText: '14 sold this month',
    shortDescription: 'The classic British exploration utility 4x4, engineered down to miniature. Perfect scale headlights and safari cargo rails.',
    description: `A vintage classic. Designed for desktop overland expeditions. Full cargo rail bar styling, rear mounting wheel details, and four-link high travel suspension.`,
    features: [
      'Safari-styled external roll cage with climbing rails',
      'Long-articulation mechanical dampers',
      'Lug-threaded super-soft trail tires',
      'High-brightness headlights and high-beam bumper lamps'
    ],
    specifications: {
      'Scale': '1:76 Ultra Micro',
      'Dimensions': '54mm x 28mm x 27mm',
      'Weight': '19 grams',
      'Battery': '3.7V 80mAh LiPo',
      'Charging Time': '22 minutes',
      'Drive Type': 'Locked 4WD'
    },
    warranty: '1-Year Structural Warranty & 7-Day Replacements',
    stockStatus: 'in_stock',
    stockCount: 7,
    variants: [
      {
        id: 'var_defender_green',
        name: 'Green - Standard',
        price: 1599,
        compareAtPrice: 2399,
        stock: 7,
        options: { 'Color': 'Green', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_defender_1',
        author: 'Varun G.',
        rating: 5,
        date: 'July 11, 2026',
        verified: true,
        title: 'Incredible details',
        content: 'The small rack and spare wheel look amazing. Crawling capability is superb.'
      }
    ]
  },
  {
    id: 'prod_excavator',
    title: 'Pocket Crawler Excavator RC',
    handle: 'pocket-crawler-excavator',
    price: 1899,
    compareAtPrice: 2999,
    rating: 4.9,
    reviewsCount: 78,
    images: [
      'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'EXCAVATOR RC',
    overlaySubtitle: '360° Rotating Cab',
    overlayBadge: 'RC BUILDERS',
    secondaryBadge: 'HOT SELLER',
    tag: 'METAL BUCKET',
    colors: ['Yellow'],
    colorCodes: ['#EAB308'],
    soldCountText: '24 sold this week',
    shortDescription: 'Heavy-duty caterpillar crawler tracks, fully functional rotating cabin, and a motorized 3-point joint articulating arm with metal bucket.',
    description: 'Bring the heavy machinery to your workspace desk! The Pocket Crawler Excavator RC is built for heavy lifting with detailed scale design, independent crawler-track motors, a 360-degree rotating crane cab, and a full motorized mechanical excavator arm featuring a durable steel bucket.',
    features: [
      'Full 3-point joint articulation excavator arm',
      'Realistic high-traction rubber caterpillar treads',
      'Real alloy metal digging bucket for lifting actual gravel/sand',
      '360° infinite cabin rotation with working signal strobes',
      'Dual active joystick transmitter included'
    ],
    specifications: {
      'Scale': '1:64 Micro Construction',
      'Dimensions': '115mm x 45mm x 60mm',
      'Weight': '35 grams',
      'Articulations': 'Cabin rotating, boom, arm and bucket motors',
      'Battery': '3.7V 120mAh rechargeable LiPo',
      'Charging Time': '25 minutes',
      'Drive Type': 'Independent dual caterpillars'
    },
    warranty: '1-Year Heavy Duty Warranty & 7-Day Free Replacement',
    stockStatus: 'in_stock',
    stockCount: 12,
    variants: [
      {
        id: 'var_excavator_standard',
        name: 'Yellow - Standard Edition',
        price: 1899,
        compareAtPrice: 2999,
        stock: 12,
        options: { 'Color': 'Yellow', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_excavator_1',
        author: 'Nikhil P.',
        rating: 5,
        date: 'July 19, 2026',
        verified: true,
        title: 'Outstanding quality and controls!',
        content: 'The independent track controls make it feel like a real bulldozer/excavator. Kids and I are building paper-shred mountain tracks. Incredible!'
      }
    ]
  },
  {
    id: 'prod_dumper',
    title: 'Pocket Heavy Dumper 6WD',
    handle: 'pocket-heavy-dumper',
    price: 1799,
    compareAtPrice: 2699,
    rating: 4.8,
    reviewsCount: 54,
    images: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'HEAVY DUMPER',
    overlaySubtitle: 'Motorized Lift Bed',
    overlayBadge: 'RC BUILDERS',
    secondaryBadge: '',
    tag: '6-WHEEL DRIVE',
    colors: ['Yellow'],
    colorCodes: ['#EAB308'],
    soldCountText: '15 sold this week',
    shortDescription: 'Rigid dumper frame, high-torque 6-wheel drive system, and automatic motorized tipping cargo bed.',
    description: 'The Pocket Heavy Dumper is designed to carry and dispatch heavy loads across indoor obstacle courses. Featuring a powerful 6WD drivetrain that conquers deep gravel and books, plus an on-command motorized tipping loader to automatically empty cargo.',
    features: [
      'Interactive motorized tipping bed controlled from transmitter',
      'Full-time high-torque 6-wheel drive axle simulation',
      'Reinforced high-load dump chassis design',
      'Working front high-beam LED headlamps'
    ],
    specifications: {
      'Scale': '1:64 Micro Construction',
      'Dimensions': '110mm x 48mm x 42mm',
      'Weight': '29 grams',
      'Drivetrain': 'High-torque 6WD',
      'Battery': '3.7V 100mAh LiPo',
      'Charging Time': '20 minutes',
      'Tipping Bed': 'Automatic electric lift gear'
    },
    warranty: '1-Year Heavy Duty Warranty & 7-Day Replacements',
    stockStatus: 'in_stock',
    stockCount: 8,
    variants: [
      {
        id: 'var_dumper_standard',
        name: 'Yellow - Standard Edition',
        price: 1799,
        compareAtPrice: 2699,
        stock: 8,
        options: { 'Color': 'Yellow', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_dumper_1',
        author: 'Amit S.',
        rating: 5,
        date: 'July 14, 2026',
        verified: true,
        title: 'Very durable and high load!',
        content: 'Carries small screws, eraser shavings, and marbles perfectly. The tipping bed works seamlessly from the remote!'
      }
    ]
  },
  {
    id: 'prod_forklift',
    title: 'Pocket Heavy Forklift RC',
    handle: 'pocket-heavy-forklift',
    price: 1699,
    compareAtPrice: 2499,
    rating: 4.7,
    reviewsCount: 39,
    images: [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'PRO FORKLIFT',
    overlaySubtitle: 'Motorized Lift Mast',
    overlayBadge: 'RC BUILDERS',
    secondaryBadge: 'NEW',
    tag: 'INCLUDES PALLETS',
    colors: ['Yellow'],
    colorCodes: ['#EAB308'],
    soldCountText: '',
    shortDescription: 'Interactive vertical forklift mast hoist, includes miniature wood cargo pallets and crates, with high-torque RWD steering.',
    description: 'Keep your desktop warehouse organized! This micro Forklift RC features a fully motorized vertical mast mechanism that lifts and lowers pallets on demand. Complete with true RWD tight-radius steering and functional cargo pallets.',
    features: [
      'Motorized elevator lift mast controlled from transmitter',
      'Includes 2 mini wooden pallets and scale cargo crates',
      'Tight-turn radius rear wheel steering mechanism',
      'Rubberized anti-slip loading forks'
    ],
    specifications: {
      'Scale': '1:64 Micro Construction',
      'Dimensions': '98mm x 40mm x 72mm',
      'Weight': '26 grams',
      'Lift Height': 'Up to 55mm height',
      'Battery': '3.7V 90mAh LiPo',
      'Charging Time': '18 minutes'
    },
    warranty: '1-Year Heavy Duty Warranty & 7-Day Replacements',
    stockStatus: 'in_stock',
    stockCount: 15,
    variants: [
      {
        id: 'var_forklift_standard',
        name: 'Yellow - Standard Edition',
        price: 1699,
        compareAtPrice: 2499,
        stock: 15,
        options: { 'Color': 'Yellow', 'Package': 'Standard' }
      }
    ],
    reviews: [
      {
        id: 'rev_forklift_1',
        author: 'Preeti M.',
        rating: 5,
        date: 'July 11, 2026',
        verified: true,
        title: 'Insanely fun desk accessory',
        content: 'It comes with little pallets! I stack my business cards on it and lift them up. Absolutely brilliant product.'
      }
    ]
  },
  {
    id: 'prod_constructor_bundle',
    title: 'Constructor Series 3-Pack',
    handle: 'constructor-3-pack-bundle',
    price: 4999,
    compareAtPrice: 8197,
    rating: 5.0,
    reviewsCount: 124,
    images: [
      'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&w=600&q=80'
    ],
    overlayTitle: 'CONSTRUCTOR TRIO',
    overlaySubtitle: 'All 3 Machines',
    overlayBadge: '3-PACK COMBO',
    secondaryBadge: 'BEST VALUE',
    tag: 'SAVE ₹3,198',
    colors: ['Yellow'],
    colorCodes: ['#EAB308'],
    soldCountText: '42 combo packs sold this week',
    shortDescription: 'The ultimate heavy machinery bundle! Includes Crawler Excavator, Heavy Dumper, Pro Forklift, 3 controllers, and mini pallets.',
    description: 'Transform your room or office desk into a living, working micro-construction site. This ultimate value bundle packs the three iconic construction models together: the mechanical Excavator, the six-wheel Dump Truck, and the lifting Forklift. Equipped with individual 2.4Ghz multi-channel controllers, dual chargers, cargo pallets, and full warranty.',
    features: [
      'Includes Excavator, Dump Truck, and Forklift together',
      '3 separate proportional 2.4Ghz remote transmitters (play together!)',
      'Save a massive ₹3,198 compared to buying individually',
      'Includes deluxe construction barriers, pallets, and hazard cones'
    ],
    specifications: {
      'Pack Contents': 'Crawler Excavator + Heavy Dumper + Pro Forklift',
      'Controllers Included': '3 x individual 2.4Ghz Transmitters',
      'Charging Cables': '3 x High-speed USB charging lines',
      'Scale': '1:64 micro construction series',
      'Bundle Savings': 'Save ₹3,198 instantly!'
    },
    warranty: '1-Year Heavy Duty Warranty & 7-Day Free Replacements',
    stockStatus: 'in_stock',
    stockCount: 18,
    variants: [
      {
        id: 'var_bundle_standard',
        name: '3-Pack Yellow Combo',
        price: 4999,
        compareAtPrice: 8197,
        stock: 18,
        options: { 'Color': 'Yellow', 'Package': 'Deluxe 3-Pack' }
      }
    ],
    reviews: [
      {
        id: 'rev_bundle_1',
        author: 'Rajat V.',
        rating: 5,
        date: 'July 20, 2026',
        verified: true,
        title: 'Perfect sibling/friend gift!',
        content: 'Bought this for my kids. Because it has three separate controllers, they are building roads together on the living room rug. Kept them busy for hours! Phenomenal quality.'
      }
    ]
  }
];
