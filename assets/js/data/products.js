/**
 * MAURICE APPLIANCES — Master Product & Company Dataset
 * Single source of truth for all client-side catalog views, search, filters & PDP rendering.
 */

// Company Profile, pp. 2–8 and 26; Delhi office: Items Description, p. 186.
export const COMPANY = {
  "name": "Maurice Appliances",
  "tagline": "Bright Ideas For Beautiful Homes",
  "legalTagline": "Bright Ideas For Beautiful Homes",
  "brandLaunched": 2011,
  "address": "VPO Jia, Tehsil Bhunter, District Kullu, Himachal Pradesh 175 125",
  "corporateOffice": "6487 C-6, Vatika Complex, Vasant Kunj, New Delhi 110 070",
  "phones": [
    "+91 98165 91699"
  ],
  "email": "mauriceappliances@gmail.com",
  "infoEmail": "mauriceappliances@gmail.com",
  "careEmail": "mauriceappliances@gmail.com",
  "web": "www.mauriceappliances.in",
  "whatsapp": "+919816591699",
  "certifications": [
    "BIS (ISI) certification in the company journey (2016–2017)"
  ],
  "manufacturingUnits": [
    {
      "name": "Delhi Manufacturing Unit",
      "location": "Bawana, Delhi"
    },
    {
      "name": "Himachal Pradesh Manufacturing Unit",
      "location": "Kullu, Himachal Pradesh"
    }
  ],
  "journey": [
    {
      "year": "2011",
      "events": [
        "Maurice brand launched",
        "First product: Heat Pillar",
        "Water heaters from 1 L to 25 L"
      ]
    },
    {
      "year": "2013",
      "events": [
        "Added Madhani, gas stoves and chimneys",
        "Added carbon rod heat pillars and ABS water heaters",
        "Added 35 L and 50 L geysers"
      ]
    },
    {
      "year": "2015",
      "events": [
        "Manufacturing in Bawana and Kullu",
        "Introduced induction cooktops, gas room heaters and mixers",
        "Added JMG, hand blenders and choppers"
      ]
    },
    {
      "year": "2016–2017",
      "events": [
        "Expanded heater and fan ranges",
        "BIS (ISI) certification"
      ]
    },
    {
      "year": "2018",
      "events": [
        "Started induction manufacturing",
        "Became HPBOCW L-1 vendor for induction cooktops",
        "Supplied 45,000 MIC-21 induction units and 95,000 heat pillars"
      ]
    },
    {
      "year": "2019",
      "events": [
        "Supplied 9,600 heat pillars to the Himachal Pradesh Sericulture Department",
        "Introduced ABS heat blowers and single-rod heat pillars",
        "Started selling on the GeM portal"
      ]
    },
    {
      "year": "2021–2022",
      "events": [
        "Added kettles, a sandwich toaster and domestic atta chakki",
        "Added exhaust and ventilation fans"
      ]
    },
    {
      "year": "2023 onward",
      "events": [
        "Expanded into air coolers"
      ]
    }
  ],
  "vision": "To become one of India's most trusted and globally recognized home appliance brands by delivering innovative, energy-efficient and high-quality products.",
  "missions": [
    "Design and manufacture home appliances with uncompromising quality.",
    "Innovate through advanced technology and modern manufacturing.",
    "Provide outstanding customer service and dependable after-sales support.",
    "Strengthen our presence in domestic and international markets.",
    "Deliver value through performance, durability and affordability."
  ],
  "coreValues": [
    {
      "name": "Quality",
      "body": "Focus on product safety, durability, efficiency and consistency."
    },
    {
      "name": "Innovation",
      "body": "Develop practical appliances around evolving household needs."
    },
    {
      "name": "Integrity",
      "body": "Conduct business with honesty, transparency and professional standards."
    },
    {
      "name": "Customer First",
      "body": "Focus on the experience before, during and after purchase."
    },
    {
      "name": "Excellence",
      "body": "Improve manufacturing, product development and service."
    }
  ],
  "philosophy": {
    "quote": "Technology should simplify life rather than complicate it.",
    "principles": [
      "Innovation that improves everyday living",
      "Quality without compromise",
      "Reliability customers can depend on",
      "Affordability accessible to every family",
      "Service Excellence that builds lifelong relationships"
    ]
  }
};

export const CATEGORIES = [
  {
    id: "room-heaters",
    name: "Room Heaters",
    blurb:
      "Quartz, carbon-rod and blower heating engineered for Indian winters.",
    iconCategory: "Heating Solutions",
    badge: "Best Seller",
  },
  {
    id: "water-heaters",
    name: "Water Heaters",
    blurb: "Glass-lined, ABS and metal water heaters, plus immersion rods.",
    iconCategory: "Heating Solutions",
    badge: "Water Heating",
  },
  {
    id: "fans",
    name: "Fans",
    blurb: "Table, wall, pedestal, exhaust and ventilation fans.",
    iconCategory: "Cooling & Utility",
    badge: "High Velocity",
  },
  {
    id: "mixer-grinders",
    name: "Mixer Grinders",
    blurb: "500–600 W mixer grinders and juicer mixer grinders.",
    iconCategory: "Kitchen & Cooking",
    badge: "Mixer Grinders",
  },
  {
    id: "gas-stoves",
    name: "Gas Stoves",
    blurb: "Toughened-glass and stainless-steel cooktops, 1 to 4 burners.",
    iconCategory: "Kitchen & Cooking",
    badge: "Brass Burners",
  },
  {
    id: "induction",
    name: "Induction & Infrared",
    blurb: "Push-button, touch and commercial induction with infrared cookers.",
    iconCategory: "Kitchen & Cooking",
    badge: "Smart Touch",
  },
  {
    id: "irons",
    name: "Irons",
    blurb:
      "Dry irons from lightweight to heavy-weight, Teflon and steel soles.",
    iconCategory: "Cooling & Utility",
    badge: "Teflon Coated",
  },
  {
    id: "chimneys",
    name: "Chimneys",
    blurb: "Auto-clean electric chimneys, 60cm and 90cm, motion-sensor.",
    iconCategory: "Kitchen & Cooking",
    badge: "Motion Sensor",
  },
  {
    id: "kitchen-appliances",
    name: "Kitchen Appliances",
    blurb:
      "Kettles, air fryers, oven toaster grillers, breakfast makers and atta chakki.",
    iconCategory: "Kitchen & Cooking",
    badge: "Multi-utility",
  },
  {
    id: "madhani",
    name: "Madhani & Madhani Mini",
    blurb:
      "Electric churners from 75 W Mini models to the 200 W Madhana.",
    iconCategory: "Kitchen & Cooking",
    badge: "Double Bearing",
  },
  {
    id: "coolers-ac",
    name: "Air Coolers",
    blurb: "Residential and commercial air coolers from 35 L to 200 L.",
    iconCategory: "Cooling & Utility",
    badge: "Air Cooling",
  },
];

// Prefer the dedicated price list for the advertised SKU and MRP. Older literature
// is used for specifications only when it identifies the same variant. Null MRP means
// the supplied material does not confirm a list price for that exact model.
export const RAW_PRODUCTS = {
  "mixer-grinders": [
    {
      "model": "UNIQUE",
      "title": "Unique 2-Jar Mixer Grinder 500 W",
      "slug": "unique-mixer-grinder-unique-deluxe-2-jar-500-watts",
      "capacity": "2 jars",
      "specs": [],
      "wattage": 500,
      "mrp": 3490,
      "image": "assets/images/catalogue-verified/mixer-grinders-unique.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "COMPANY PROFILE.pdf, p. 20"
      ]
    },
    {
      "model": "STAR",
      "title": "Star 2-Jar Mixer Grinder 500 W",
      "slug": "star-mixer-grinder-star-2-jar-600-watts",
      "capacity": "2 jars",
      "dim": "390 x 150 x 150",
      "weight": "3.2 kg",
      "netWeight": "2.8 kg",
      "warranty": "2 Years",
      "specs": [
        "30 Minutes Continuous Rating",
        "High Quality Stainless Steel Blade",
        "Adjustable Speed Switch",
        "Shock Proof Plastic Handle",
        "Two stainless steel jars",
        "Heavier base"
      ],
      "wattage": 500,
      "mrp": 2490,
      "image": "assets/images/catalogue-verified/mixer-grinders-star.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "Items Description.pdf, p. 121"
      ]
    },
    {
      "model": "PERFECT",
      "title": "Perfect 3-Jar Mixer Grinder 600 W",
      "slug": "perfect-mixer-grinder-perfect-3-jar-600-watts",
      "capacity": "3 jars",
      "specs": [],
      "wattage": 600,
      "mrp": 3990,
      "image": "assets/images/catalogue-verified/mixer-grinders-perfect.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "COMPANY PROFILE.pdf, p. 20"
      ]
    },
    {
      "model": "STAR DX",
      "title": "Star DX 3-Jar Mixer Grinder 600 W",
      "slug": "star-dx-mixer-grinder-star-dx-3-jar-750-watts",
      "capacity": "3 jars",
      "specs": [],
      "wattage": 600,
      "mrp": 2990,
      "image": "assets/images/catalogue-verified/mixer-grinders-star-dx.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1"
      ]
    },
    {
      "model": "FIGO",
      "title": "Figo 2-Jar Mixer Grinder 500 W",
      "slug": "figo-mixer-grinder-figo-2-jar-500-watts",
      "capacity": "2 jars",
      "specs": [],
      "wattage": 500,
      "mrp": 2990,
      "image": "assets/images/catalogue-verified/mixer-grinders-figo.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1"
      ]
    },
    {
      "model": "FIGO 3 JAR",
      "title": "Figo 3-Jar Mixer Grinder 600 W",
      "slug": "figo-dx-mixer-grinder-figo-deluxe-3-jar-600-watts",
      "capacity": "3 jars",
      "dim": "390 x 150 x 150",
      "weight": "2.5 kg",
      "netWeight": "2.2 kg",
      "warranty": "2 Years",
      "specs": [
        "30 Minutes Continuous Rating",
        "High Quality Stainless Steel Blade",
        "Adjustable Speed Switch",
        "Shock Proof Plastic Handle"
      ],
      "wattage": 600,
      "mrp": 3490,
      "image": "assets/images/catalogue-verified/mixer-grinders-figo-3-jar.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "Items Description.pdf, p. 117"
      ]
    },
    {
      "model": "SAMPHIRE",
      "title": "Samphire 2-Jar Juicer Mixer Grinder 500 W",
      "slug": "samphire-juicer-mixer-grinder-samphire-500-watts",
      "capacity": "2 jars",
      "dim": "293 x 159 x 293",
      "weight": "4.3 kg",
      "netWeight": "3.8 kg",
      "warranty": "2 Years",
      "specs": [
        "See Through Top Cover",
        "ABS Body",
        "30 Minutes Continuous Rating",
        "High Quality Stainless Steel Blade",
        "2 Jars, 1 Transparent & 1 SS",
        "One transparent jar and one stainless steel jar",
        "Adjustable speed switch"
      ],
      "wattage": 500,
      "mrp": 3590,
      "image": "assets/images/catalogue-verified/mixer-grinders-samphire.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "Items Description.pdf, p. 125"
      ]
    }
  ],
  "irons": [
    {
      "model": "SUPREME",
      "title": "Supreme Dry Iron 750 W",
      "slug": "supreme-dry-iron-supreme-750-watts",
      "dim": "220 x 98 x 98",
      "weight": "800 g",
      "netWeight": "700 g",
      "warranty": "2 Years",
      "specs": [
        "Teflon Coated Base",
        "Power Indicators",
        "Adjustable Thermostat",
        "Shock Proof Plastic Handle",
        "Chrome Plated Top"
      ],
      "wattage": 750,
      "mrp": 790,
      "image": "assets/images/catalogue-verified/irons-supreme.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "Items Description.pdf, p. 99"
      ]
    },
    {
      "model": "PREMIUM",
      "title": "Premium Dry Iron 750 W",
      "slug": "premium-dry-iron-premium-750-watts",
      "dim": "239 x 105 x 110",
      "weight": "850 g",
      "netWeight": "750 g",
      "warranty": "2 Years",
      "specs": [
        "Adjustable Thermostat",
        "Shock Proof Plastic Handle",
        "FR Grade Body",
        "Teflon Coated Base",
        "Power Indicators"
      ],
      "wattage": 750,
      "mrp": 1290,
      "image": "assets/images/catalogue-verified/irons-premium.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "Items Description.pdf, p. 101"
      ]
    },
    {
      "model": "ICON",
      "title": "Icon Heavy Weight Iron 1200 W",
      "slug": "icon-icon-heavy-weight-dry-iron-750-watts",
      "specs": [],
      "wattage": 1200,
      "mrp": 2490,
      "image": "assets/images/catalogue-verified/irons-icon.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "COMPANY PROFILE.pdf, p. 18"
      ]
    },
    {
      "model": "STEELCO",
      "title": "Steelco Dry Iron 1000 W",
      "slug": "steelo-steelo-heavy-duty-dry-iron-1000-watts",
      "specs": [],
      "wattage": 1000,
      "mrp": 1090,
      "image": "assets/images/catalogue-verified/irons-steelco.webp",
      "sources": [
        "Product name with MRP.pdf, p. 1",
        "COMPANY PROFILE.pdf, p. 18"
      ]
    }
  ],
  "water-heaters": [
    {
      "model": "LOTUS 1L INSTANT",
      "title": "1 L ABS Lotus Instant Water Heater",
      "slug": "lotus-1l-instant-1-ltr-instant-abs-lotus",
      "capacity": "1 L",
      "dim": "146 x 122 x 293",
      "weight": "2.5 kg",
      "netWeight": "1.95 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 3000,
      "elementType": "Enameled heating element",
      "specs": [
        "ABS Outer Body",
        "Stainless Steel Assembly",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 2990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-1l-instant.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 59"
      ]
    },
    {
      "model": "LOTUS 3L INSTANT",
      "title": "3 L ABS Lotus Instant Water Heater",
      "slug": "lotus-3l-instant-3-ltr-instant-abs-lotus",
      "capacity": "3 L",
      "dim": "195 x 147 x 366",
      "weight": "3.5 kg",
      "netWeight": "2.5 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 3000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "ABS Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 3990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-3l-instant.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 61"
      ]
    },
    {
      "model": "LOTUS 6L INSTANT",
      "title": "6 L ABS Lotus Instant Water Heater",
      "slug": "lotus-6l-instant-6-ltr-instant-abs-lotus",
      "capacity": "6 L",
      "dim": "195 x 244 x 340",
      "weight": "5.5 kg",
      "netWeight": "4.5 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "ABS Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 5990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-6l-instant.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 63"
      ]
    },
    {
      "model": "OPTRA 6L",
      "title": "6 L Metal Optra Instant Water Heater",
      "slug": "optra-6l-6-ltr-storage-metal-optra",
      "capacity": "6 L",
      "dim": "247 x 247 x 440",
      "weight": "5.5 kg",
      "netWeight": "4.5 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "Rust Resistant Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 4590,
      "image": "assets/images/catalogue-verified/water-heaters-optra-6l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 49"
      ]
    },
    {
      "model": "LOTUS 10L",
      "title": "10 L ABS Lotus Storage Water Heater",
      "slug": "lotus-10l-10-ltr-storage-abs-lotus",
      "capacity": "10 L",
      "dim": "220 x 247 x 415",
      "weight": "6 kg",
      "netWeight": "4.8 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "ABS Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 6490,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-10l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 65"
      ]
    },
    {
      "model": "OPTRA 10L",
      "title": "10 L Metal Optra Storage Water Heater",
      "slug": "optra-10l-10-ltr-storage-metal-optra",
      "capacity": "10 L",
      "specs": [],
      "mrp": 4990,
      "image": "assets/images/catalogue-verified/water-heaters-optra-10l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2"
      ]
    },
    {
      "model": "OPTRA 15L",
      "title": "15 L Metal Optra Storage Water Heater",
      "slug": "optra-15l-15-ltr-storage-metal-optra",
      "capacity": "15 L",
      "dim": "268 x 290 x 464",
      "weight": "8.5 kg",
      "netWeight": "7 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "Rust Resistant Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 5990,
      "image": "assets/images/catalogue-verified/water-heaters-optra-15l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 51"
      ]
    },
    {
      "model": "OPTRA 25L",
      "title": "25 L Metal Optra Storage Water Heater",
      "slug": "optra-25l-25-ltr-storage-metal-optra",
      "capacity": "25 L",
      "dim": "293 x 317 x 488",
      "weight": "10 kg",
      "netWeight": "8 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "Rust Resistant Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 6490,
      "image": "assets/images/catalogue-verified/water-heaters-optra-25l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 53"
      ]
    },
    {
      "model": "LOTUS 15L",
      "title": "15 L ABS Lotus Storage Water Heater",
      "slug": "lotus-15l-15-ltr-storage-abs-lotus",
      "capacity": "15 L",
      "dim": "244 x 268 x 512",
      "weight": "7.8 kg",
      "netWeight": "6.2 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "ABS Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 7490,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-15l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 67"
      ]
    },
    {
      "model": "LOTUS 25L",
      "title": "25 L ABS Lotus Storage Water Heater",
      "slug": "lotus-25l-25-ltr-storage-abs-lotus",
      "capacity": "25 L",
      "dim": "268 x 317 x 561",
      "weight": "8.5 kg",
      "netWeight": "7.5 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "ABS Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 7990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-25l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "Items Description.pdf, p. 69"
      ]
    },
    {
      "model": "LAVA 15L",
      "title": "15 L ABS Lava Storage Water Heater with Temperature Meter",
      "slug": "lava-15l-15-ltr-abs-lava-with-temperature-meter",
      "capacity": "15 L",
      "dim": "293 x 293 x 512",
      "weight": "7.9 kg",
      "netWeight": "6.6 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Temperature Indicators",
        "Outer Thermostat Control Switch",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "ABS Outer Body",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "External thermostat control switch"
      ],
      "mrp": 7990,
      "image": "assets/images/catalogue-verified/water-heaters-lava-15l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "Items Description.pdf, p. 71"
      ]
    },
    {
      "model": "LAVA 25L",
      "title": "25 L ABS Lava Storage Water Heater with Temperature Meter",
      "slug": "lava-25l-25-ltr-abs-lava-with-temperature-meter",
      "capacity": "25 L",
      "dim": "293 x 317 x 586",
      "weight": "8.9 kg",
      "netWeight": "7.6 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Temperature Indicators",
        "Outer Thermostat Control Switch",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "ABS Outer Body",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "External thermostat control switch"
      ],
      "mrp": 8990,
      "image": "assets/images/catalogue-verified/water-heaters-lava-25l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "Items Description.pdf, p. 73"
      ]
    },
    {
      "model": "OPTRA 35L",
      "title": "35 L Metal Optra Storage Water Heater",
      "slug": "optra-35l-35-ltr-storage-metal-optra",
      "capacity": "35 L",
      "dim": "305 x 342 x 586",
      "weight": "11.5 kg",
      "netWeight": "9.5 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "Rust Resistant Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 7990,
      "image": "assets/images/catalogue-verified/water-heaters-optra-35l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 55"
      ]
    },
    {
      "model": "OPTRA 50L",
      "title": "50 L Metal Optra Storage Water Heater",
      "slug": "optra-50l-50-ltr-storage-metal-optra",
      "capacity": "50 L",
      "dim": "354 x 390 x 600",
      "weight": "14 kg",
      "netWeight": "12 kg",
      "warranty": "2 years; 5 years on the inner container",
      "wattage": 2000,
      "elementType": "Enameled heating element",
      "specs": [
        "Stainless Steel Assembly",
        "Rust Resistant Outer Body",
        "Long Life Enameled Heating Element",
        "Long Life Superior Insulation",
        "With 7 Safety Devices",
        "Fire-retardant cable with 15 A three-pin plug",
        "Stainless steel assembly"
      ],
      "mrp": 8990,
      "image": "assets/images/catalogue-verified/water-heaters-optra-50l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 2",
        "Items Description.pdf, p. 57"
      ]
    },
    {
      "model": "LOTUS PLUS GLASS LINE 3L",
      "title": "3 L Glass-Lined Lotus Plus Water Heater",
      "slug": "lotus-glass-line-3l-3-ltr-glass-lined-lotus",
      "capacity": "3 L",
      "specs": [],
      "mrp": 4990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-glass-line-3l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3"
      ]
    },
    {
      "model": "LOTUS PLUS GLASS LINE 6L",
      "title": "6 L Glass-Lined Lotus Plus Water Heater",
      "slug": "lotus-glass-line-6l-6-ltr-glass-lined-lotus",
      "capacity": "6 L",
      "specs": [],
      "mrp": 5990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-glass-line-6l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3"
      ]
    },
    {
      "model": "LOTUS PLUS GLASS LINE 10L",
      "title": "10 L Glass-Lined Lotus Plus Water Heater",
      "slug": "lotus-glass-line-10l-10-ltr-glass-lined-lotus",
      "capacity": "10 L",
      "specs": [],
      "mrp": 6490,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-glass-line-10l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3"
      ]
    },
    {
      "model": "LOTUS PLUS GLASS LINE 15L",
      "title": "15 L Glass-Lined Lotus Plus Water Heater",
      "slug": "lotus-glass-line-15l-15-ltr-glass-lined-lotus",
      "capacity": "15 L",
      "specs": [],
      "mrp": 8990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-glass-line-15l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "COMPANY PROFILE.pdf, p. 13"
      ]
    },
    {
      "model": "LOTUS PLUS GLASS LINE 25L",
      "title": "25 L Glass-Lined Lotus Plus Water Heater",
      "slug": "lotus-glass-line-25l-25-ltr-glass-lined-lotus",
      "capacity": "25 L",
      "specs": [],
      "mrp": 9990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-glass-line-25l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "COMPANY PROFILE.pdf, p. 13"
      ]
    },
    {
      "model": "LOTUS PLUS DIGITAL GLASS LINE 15L",
      "title": "15 L Glass-Lined Lotus Plus Digital Water Heater",
      "slug": "lotus-plus-glass-line-15l-15-ltr-glass-lined-lotus-plus",
      "capacity": "15 L",
      "specs": [],
      "mrp": 9990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-digital-glass-line-15l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "COMPANY PROFILE.pdf, p. 13"
      ]
    },
    {
      "model": "LOTUS PLUS DIGITAL GLASS LINE 25L",
      "title": "25 L Glass-Lined Lotus Plus Digital Water Heater",
      "slug": "lotus-plus-glass-line-25l-25-ltr-glass-lined-lotus-plus",
      "capacity": "25 L",
      "specs": [],
      "mrp": 10990,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-digital-glass-line-25l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "COMPANY PROFILE.pdf, p. 13"
      ]
    },
    {
      "model": "LAVA DIGITAL GLASS LINE 25L",
      "title": "25 L Glass-Lined Lava Digital Water Heater",
      "slug": "lava-digital-glass-line-25l-25-ltr-glass-lined-lava-digital",
      "capacity": "25 L",
      "specs": [],
      "mrp": 10990,
      "image": "assets/images/catalogue-verified/water-heaters-lava-digital-glass-line-25l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 3",
        "COMPANY PROFILE.pdf, p. 13"
      ]
    },
    {
      "model": "LAVA DIGITAL GLASS LINE 15L",
      "title": "15 L Glass-Lined Lava Digital Water Heater",
      "slug": "lava-standard-glass-line-25l-25-ltr-glass-lined-lava-standard",
      "capacity": "15 L",
      "specs": [],
      "mrp": 10490,
      "image": "assets/images/catalogue-verified/water-heaters-lava-digital-glass-line-15l.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "COMPANY PROFILE.pdf, p. 13"
      ]
    },
    {
      "model": "LOTUS PLUS GLASS LINE 25L H/Z",
      "title": "25 L Glass-Lined Lotus Plus Horizontal Water Heater",
      "slug": "lotus-plus-glass-line-25l-hz-25-ltr-glass-lined-lotus-plus-horizontal",
      "capacity": "25 L",
      "specs": [],
      "mrp": 11490,
      "image": "assets/images/catalogue-verified/water-heaters-lotus-plus-glass-line-25l-hz.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "COMPANY PROFILE.pdf, p. 13"
      ]
    },
    {
      "model": "SPARK 2000W",
      "title": "Spark Immersion Rod 2000 W",
      "slug": "spark-immersion-rod-immersion-water-heater-rod-2000w",
      "warranty": "1 year",
      "elementType": "Stainless steel 304",
      "specs": [
        "Stainless steel 304 heating element",
        "Shockproof body",
        "304 stainless-steel element",
        "Shock-proof body",
        "ISI-marked main cable"
      ],
      "wattage": 2000,
      "mrp": 790,
      "image": "assets/images/catalogue-verified/water-heaters-spark-2000w.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "Items Description.pdf, p. 133",
        "COMPANY PROFILE.pdf, p. 14"
      ]
    },
    {
      "model": "VOLT",
      "title": "Volt Regular Immersion Rod 1500 W",
      "slug": "immersion-rod-regular-immersion-water-heater-regular-1500w",
      "specs": [],
      "wattage": 1500,
      "mrp": 890,
      "image": "assets/images/catalogue-verified/water-heaters-volt.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "COMPANY PROFILE.pdf, p. 14"
      ]
    },
    {
      "model": "TURBO",
      "title": "Turbo Waterproof Immersion Rod 1500 W",
      "slug": "immersion-rod-waterproof-immersion-water-heater-waterproof-1500w",
      "specs": [],
      "wattage": 1500,
      "mrp": 990,
      "image": "assets/images/catalogue-verified/water-heaters-turbo.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "COMPANY PROFILE.pdf, p. 14"
      ]
    },
    {
      "model": "BLAZE",
      "title": "Blaze Waterproof Auto-Cut LED Immersion Rod 1500 W",
      "slug": "immersion-rod-auto-cut-led-immersion-water-heater-waterproof-auto-cut-led-2000w",
      "specs": [],
      "wattage": 1500,
      "mrp": 1350,
      "image": "assets/images/catalogue-verified/water-heaters-blaze.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "COMPANY PROFILE.pdf, p. 14"
      ]
    },
    {
      "model": "THERMO",
      "title": "Thermo Copper Waterproof Immersion Rod 1500 W",
      "specs": [],
      "wattage": 1500,
      "mrp": 1110,
      "image": "assets/images/catalogue-verified/water-heaters-thermo.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "COMPANY PROFILE.pdf, p. 14"
      ]
    },
    {
      "model": "SPARK 1500W",
      "title": "Spark Immersion Rod 1500 W",
      "warranty": "1 year",
      "elementType": "Stainless steel 304",
      "specs": [
        "Stainless steel 304 heating element",
        "Shockproof body",
        "304 stainless-steel element",
        "Shock-proof body",
        "ISI-marked main cable"
      ],
      "wattage": 1500,
      "mrp": 690,
      "image": "assets/images/catalogue-verified/water-heaters-spark-1500w.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "Items Description.pdf, p. 133",
        "COMPANY PROFILE.pdf, p. 14"
      ]
    }
  ],
  "fans": [
    {
      "model": "MENTOR AIR 150",
      "title": "Mentor Air 150 mm Ventilation Fan",
      "slug": "mentor-air-150-mentor-air-150-mm-automatic-shutter-fan-25w",
      "capacity": "150 mm",
      "dim": "220 x 110 x 220",
      "weight": "1.5 kg",
      "netWeight": "1.3 kg",
      "warranty": "1 Year",
      "wattage": 60,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Automatic Openable Shutter",
        "ABS Body",
        "Computerised Balanced Blade",
        "Fan speed: 1550 rpm",
        "Blade sweep: 150 mm (6 Inch)"
      ],
      "mrp": 1390,
      "image": "assets/images/catalogue-verified/fans-mentor-air-150.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 157"
      ]
    },
    {
      "model": "MENTOR AIR 200",
      "title": "Mentor Air 200 mm Ventilation Fan",
      "slug": "mentor-air-200-mentor-air-200-mm-automatic-shutter-fan-30w",
      "capacity": "200 mm",
      "dim": "281 x 134 x 317",
      "weight": "2.2 kg",
      "netWeight": "1.7 kg",
      "warranty": "1 Year",
      "wattage": 60,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Automatic Openable Shutter",
        "ABS Body",
        "Computerised Balanced Blade",
        "Fan speed: 1550 rpm",
        "Blade sweep: 200 mm (8 Inch)"
      ],
      "mrp": 1495,
      "image": "assets/images/catalogue-verified/fans-mentor-air-200.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 159"
      ]
    },
    {
      "model": "MENTOR AIR 250",
      "title": "Mentor Air 250 mm Ventilation Fan",
      "slug": "mentor-air-250-mentor-air-250-mm-automatic-shutter-fan-35w",
      "capacity": "250 mm",
      "dim": "317 x 134 x 317",
      "weight": "2.3 kg",
      "netWeight": "1.9 kg",
      "warranty": "1 Year",
      "wattage": 60,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Automatic Openable Shutter",
        "ABS Body",
        "Computerised Balanced Blade",
        "Fan speed: 1550 rpm",
        "Blade sweep: 250 mm (10 Inch)"
      ],
      "mrp": 1725,
      "image": "assets/images/catalogue-verified/fans-mentor-air-250.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 161"
      ]
    },
    {
      "model": "AXEL MENTOR AIR",
      "title": "Axel Mentor Air 150 mm Ventilation Fan",
      "slug": "axel-mentor-air-excel-mentor-air-150-mm-ventilation-fan-25w",
      "capacity": "150 mm",
      "specs": [
        "150 mm blade sweep"
      ],
      "mrp": 1490,
      "image": "assets/images/catalogue-verified/fans-axel-mentor-air.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "COMPANY PROFILE.pdf, p. 23"
      ]
    },
    {
      "model": "CETA MENTOR AIR",
      "title": "Ceta Mentor Air 150 mm Ventilation Fan",
      "slug": "ceta-mentor-air-cata-mentor-air-150-mm-bathroom-ventilation-fan-25w",
      "capacity": "150 mm",
      "specs": [
        "150 mm blade sweep"
      ],
      "mrp": 1715,
      "image": "assets/images/catalogue-verified/fans-ceta-mentor-air.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "COMPANY PROFILE.pdf, p. 23"
      ]
    },
    {
      "model": "EXHAUST FAN 6\"",
      "title": "6-Inch Exhaust Fan",
      "slug": "exhaust-fan-6-heavy-duty-metal-exhaust-fan-6-inch-150-mm-40w",
      "capacity": "6\"",
      "dim": "220 x 220 x 170",
      "weight": "2 kg",
      "netWeight": "1.5 kg",
      "warranty": "1 Year",
      "wattage": 55,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Grill",
        "Computerised Balanced Blade",
        "Powder Coated Body",
        "Fan speed: 2400 rpm",
        "Blade sweep: 150 mm (6 Inch)"
      ],
      "mrp": 1260,
      "image": "assets/images/catalogue-verified/fans-exhaust-fan-6.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 163"
      ]
    },
    {
      "model": "EXHAUST FAN 9\"",
      "title": "9-Inch Exhaust Fan",
      "slug": "exhaust-fan-9-heavy-duty-metal-exhaust-fan-9-inch-225-mm-55w",
      "capacity": "9\"",
      "dim": "260 x 260 x 180",
      "weight": "2.5 kg",
      "netWeight": "2 kg",
      "warranty": "1 Year",
      "wattage": 55,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Grill",
        "Computerised Balanced Blade",
        "Powder Coated Body",
        "Fan speed: 2400 rpm",
        "Blade sweep: 225 mm (9 Inch)"
      ],
      "mrp": 1370,
      "image": "assets/images/catalogue-verified/fans-exhaust-fan-9.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 165"
      ]
    },
    {
      "model": "EXHAUST FAN 12\"",
      "title": "12-Inch Exhaust Fan",
      "slug": "exhaust-fan-12-heavy-duty-metal-exhaust-fan-12-inch-300-mm-75w",
      "capacity": "12\"",
      "dim": "350 x 350 x 220",
      "weight": "3 kg",
      "netWeight": "2.5 kg",
      "warranty": "1 Year",
      "wattage": 55,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Grill",
        "Computerised Balanced Blade",
        "Powder Coated Body",
        "Fan speed: 2400 rpm",
        "Blade sweep: 300 mm (12 Inch)"
      ],
      "mrp": 1599,
      "image": "assets/images/catalogue-verified/fans-exhaust-fan-12.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 167"
      ]
    },
    {
      "model": "SCORPIO",
      "title": "Scorpio 400 mm Table Fan",
      "slug": "scorpio-scorpio-400-mm-super-high-speed-table-fan-125w",
      "capacity": "400 mm",
      "dim": "536 x 98 x 293",
      "weight": "4.8 kg",
      "netWeight": "3.5 kg",
      "warranty": "1 Year",
      "wattage": 75,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Grill",
        "Computerised Balanced Blade",
        "Oscillation Fan",
        "Fan speed: 1,850 rpm",
        "Oscillation: 10-12 rpm"
      ],
      "mrp": 2650,
      "image": "assets/images/catalogue-verified/fans-scorpio.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 145"
      ]
    },
    {
      "model": "MOON",
      "title": "Moon 300 mm All-Purpose Fan",
      "slug": "moon-moon-400-mm-table-fan-60w",
      "capacity": "300 mm",
      "dim": "390 x 208 x 439",
      "weight": "2.9 kg",
      "netWeight": "2.3 kg",
      "warranty": "1 Year",
      "wattage": 60,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Grill",
        "Computerised Balanced Blade",
        "Fan speed: 2,250 rpm"
      ],
      "mrp": 1725,
      "image": "assets/images/catalogue-verified/fans-moon.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 137"
      ]
    },
    {
      "model": "STAR",
      "title": "Star 300 mm Oscillating All-Purpose Fan",
      "slug": "star-star-400-mm-high-speed-table-fan-70w",
      "capacity": "300 mm",
      "dim": "391 x 220 x 464",
      "weight": "3.1 kg",
      "netWeight": "2.5 kg",
      "warranty": "1 Year",
      "wattage": 60,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Grill",
        "Computerised Balanced Blade",
        "Oscillation Fan",
        "Fan speed: 2,250 rpm",
        "Oscillation: 10-12 rpm"
      ],
      "mrp": 1950,
      "image": "assets/images/catalogue-verified/fans-star.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 139"
      ]
    },
    {
      "model": "ZEN PLUS",
      "title": "Zen Plus 400 mm Wall Fan",
      "slug": "zen-plus-zen-plus-400-mm-wall-fan-80w",
      "capacity": "400 mm",
      "dim": "536 x 98 x 293",
      "weight": "3.7 kg",
      "netWeight": "2.9 kg",
      "warranty": "1 Year",
      "wattage": 75,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Grill",
        "Computerised Balanced Blade",
        "Oscillation Fan",
        "Fan speed: 1,850 rpm",
        "Oscillation: 10-12 rpm",
        "Two pull cords"
      ],
      "mrp": 2640,
      "image": "assets/images/catalogue-verified/fans-zen-plus.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 147"
      ]
    },
    {
      "model": "ACTIVA",
      "title": "Activa 400 mm Pedestal Fan",
      "slug": "activa-activa-400-mm-telescopic-pedestal-fan-100w",
      "capacity": "400 mm",
      "dim": "490 x 220 x 950",
      "weight": "6.8 kg",
      "netWeight": "5.5 kg",
      "warranty": "1 Year",
      "wattage": 75,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Adjustable Height",
        "Safety Grill",
        "Computerised Balanced Blade",
        "Fan speed: 1,850 rpm",
        "Oscillation: 10-12 rpm",
        "ABS base"
      ],
      "mrp": 3440,
      "image": "assets/images/catalogue-verified/fans-activa.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 149"
      ]
    },
    {
      "model": "FARRATTA",
      "title": "Farratta 600 mm Fan A.W.",
      "slug": "farratta-faratta-industrial-air-wing-fan-500-mm-160w",
      "capacity": "600 mm",
      "specs": [],
      "mrp": 3790,
      "image": "assets/images/catalogue-verified/fans-farratta.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8"
      ]
    },
    {
      "model": "FARRATTA GREY",
      "title": "Farratta Grey 600 mm Fan C.W.",
      "slug": "farratta-grey-faratta-industrial-cross-wing-fan-500-mm-160w",
      "capacity": "600 mm",
      "specs": [],
      "mrp": 4135,
      "image": "assets/images/catalogue-verified/fans-farratta-grey.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8"
      ]
    }
  ],
  "room-heaters": [
    {
      "model": "MH-101",
      "title": "MH-101 Two-Rod Quartz Heater 800 W",
      "slug": "mh-101-mh-101-heat-convector-1000w",
      "dim": "293 x 73 x 390",
      "weight": "1.3 kg",
      "netWeight": "0.9 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "elementType": "Quartz",
      "specs": [
        "Safety Mesh Grill",
        "FR Grade Body",
        "Tilt Over Switch For Safety",
        "Two 400 W quartz rods",
        "Power settings: 400 W / 800 W",
        "Tilt-over safety switch"
      ],
      "wattage": 800,
      "mrp": 995,
      "image": "assets/images/catalogue-verified/room-heaters-mh-101.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 27"
      ]
    },
    {
      "model": "MH-101 PLUS",
      "title": "MH-101 Plus Metal Body Two-Rod Heater 800 W",
      "slug": "mh-101-plus-mh-101-plus-metal-body-heat-convector-2000w",
      "dim": "300 x 73 x 390",
      "weight": "3 kg",
      "netWeight": "2.5 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Safety Mesh Grill",
        "Power Indicator",
        "Tilt Over Switch For Safety",
        "Powder Coated Body",
        "Two 400 W heating rods",
        "Power settings: 400 W / 800 W",
        "Tilt-over safety switch"
      ],
      "wattage": 800,
      "mrp": 1490,
      "image": "assets/images/catalogue-verified/room-heaters-mh-101-plus.webp",
      "sources": [
        "Product name with MRP.pdf, p. 4",
        "Items Description.pdf, p. 29"
      ]
    },
    {
      "model": "MH-102",
      "title": "MH-102 Heat Blower 2000 W",
      "slug": "mh-102-mh-102-twin-turbo-heat-convector-2000w",
      "dim": "310 x 73 x 146",
      "weight": "3.2 kg",
      "netWeight": "2.7 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Easy Grip Handle",
        "Powder Coated Body",
        "Easy Carrying Handle",
        "Power settings: 1000 W / 2000 W",
        "Adjustable chrome stand"
      ],
      "wattage": 2000,
      "mrp": 1875,
      "image": "assets/images/catalogue-verified/room-heaters-mh-102.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 31"
      ]
    },
    {
      "model": "MH-105",
      "title": "MH-105 Gas Heater",
      "slug": "mh-105-gas-room-heater-mh-105-ceramic-plaque",
      "dim": "415 x 317 x 695",
      "weight": "9.8 kg",
      "netWeight": "8.3 kg",
      "warranty": "1 Year",
      "specs": [
        "Piezo Ignition & On/Off Switch",
        "Powder Coated Outer Body",
        "Fitted With Flame Failure Device (ODS)",
        "LPG operation; 1500 W, 3000 W and 4500 W gas heat settings",
        "Revolving wheels"
      ],
      "mrp": 9990,
      "image": "assets/images/catalogue-verified/mh-105.webp",
      "sources": [
        "Items Description.pdf, p. 43",
        "Items Description.pdf, p. 42"
      ]
    },
    {
      "model": "PRUNTO",
      "title": "Prunto Fan Heater 2000 W",
      "slug": "prunto-prunto-fan-heater-2000w",
      "dim": "268 x 244 x 98",
      "weight": "1.5 kg",
      "netWeight": "1.2 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Powder Coated Grill",
        "Thermostat Control Switch",
        "FR Grade Body",
        "Power settings: 1000 W / 2000 W"
      ],
      "wattage": 2000,
      "mrp": 1390,
      "image": "assets/images/catalogue-verified/room-heaters-prunto.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 37"
      ]
    },
    {
      "model": "SUPRO",
      "title": "Supro Fan Heater 2000 W",
      "slug": "supro-supro-fan-heater-2000w",
      "dim": "195 x 195 x 98",
      "weight": "1.5 kg",
      "netWeight": "1.2 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Powder Coated Grill",
        "Thermostat Control Switch",
        "FR Grade Body",
        "Power settings: 1000 W / 2000 W"
      ],
      "wattage": 2000,
      "mrp": 1290,
      "image": "assets/images/catalogue-verified/room-heaters-supro.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 33"
      ]
    },
    {
      "model": "SUPRO PLUS",
      "title": "Supro Plus Fan Heater 2000 W",
      "slug": "supro-plus-supro-plus-fan-heater-2000w",
      "dim": "232 x 232 x 98",
      "weight": "1.7 kg",
      "netWeight": "1.2 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Powder Coated Grill",
        "Thermostat Control Switch",
        "FR Grade Body",
        "Power settings: 1000 W / 2000 W"
      ],
      "wattage": 2000,
      "mrp": 1490,
      "image": "assets/images/catalogue-verified/room-heaters-supro-plus.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 35"
      ]
    },
    {
      "model": "MX-10",
      "title": "MX-10 Fan Heater 2000 W",
      "slug": "mx-10-mx-10-fan-heater-with-thermostat-2000w",
      "dim": "220 x 232 x 110",
      "weight": "1.5 kg",
      "netWeight": "1.2 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Powder Coated Grill",
        "Thermostat Control Switch",
        "FR Grade Body",
        "Power settings: 1000 W / 2000 W"
      ],
      "wattage": 2000,
      "mrp": 1590,
      "image": "assets/images/catalogue-verified/room-heaters-mx-10.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 41"
      ]
    },
    {
      "model": "FLASHY S/R",
      "title": "Flashy Single-Rod Room Heater 1000 W",
      "slug": "flashy-sr-flashy-sr-single-rod-room-heater-1000w",
      "dim": "293 x 110 x 207",
      "weight": "1.2 kg",
      "netWeight": "0.8 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Stainless Steel 304 Reflector",
        "Easy Carrying Handle",
        "Powder Coated Body"
      ],
      "wattage": 1000,
      "mrp": 890,
      "image": "assets/images/catalogue-verified/room-heaters-flashy-sr.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 17"
      ]
    },
    {
      "model": "FLASHY D/R",
      "title": "Flashy Double-Rod Room Heater 2000 W",
      "slug": "flashy-dr-flashy-dr-double-rod-room-heater-2000w",
      "dim": "293 x 110 x 207",
      "weight": "1.9 kg",
      "netWeight": "0.9 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Stainless Steel 304 Reflector",
        "Easy Carrying Handle",
        "Powder Coated Body",
        "Power settings: 1000 W / 2000 W"
      ],
      "wattage": 2000,
      "mrp": 990,
      "image": "assets/images/catalogue-verified/room-heaters-flashy-dr.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 19"
      ]
    },
    {
      "model": "BOBBY S/R",
      "title": "Bobby Single-Rod Room Heater 1000 W",
      "slug": "bobby-sr-bobby-sr-single-rod-reflector-heater-1000w",
      "dim": "293 x 159 x 170",
      "weight": "1.9 kg",
      "netWeight": "1.3 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Stainless Steel 304 Reflector",
        "Easy Carrying Handle",
        "Powder Coated Body"
      ],
      "wattage": 1000,
      "mrp": 1099,
      "image": "assets/images/catalogue-verified/room-heaters-bobby-sr.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 21"
      ]
    },
    {
      "model": "BOBBY D/R",
      "title": "Bobby Double-Rod Room Heater 2000 W",
      "slug": "bobby-dr-bobby-dr-double-rod-reflector-heater-2000w",
      "dim": "293 x 159 x 170",
      "weight": "1.5 kg",
      "netWeight": "1.2 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Chrome Grill & Handle",
        "Easy Carrying Handle",
        "Stainless Steel 304 Reflector",
        "Powder Coated Body",
        "Power settings: 1000 W / 2000 W"
      ],
      "wattage": 2000,
      "mrp": 1199,
      "image": "assets/images/catalogue-verified/room-heaters-bobby-dr.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 23"
      ]
    },
    {
      "model": "RADO",
      "title": "Rado Quartz Heat Pillar 1500 W",
      "slug": "rado-rado-heat-pillar-1500w-quartz",
      "dim": "139 x 110 x 805",
      "weight": "5 kg",
      "netWeight": "3.6 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "elementType": "Quartz",
      "specs": [
        "Chrome Grill & Handle",
        "Two 750 W quartz rods",
        "Power settings: 750 W / 1500 W",
        "Oscillation: 5-8 rpm",
        "10 cm propeller fan at 2,400 rpm"
      ],
      "isNo": "2082",
      "cmlNo": "9600024116",
      "wattage": 1500,
      "mrp": 3850,
      "image": "assets/images/catalogue-verified/room-heaters-rado.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 7"
      ]
    },
    {
      "model": "RADO PLUS",
      "title": "Rado Plus Carbon Heat Pillar 1500 W",
      "slug": "rado-plus-rado-plus-heat-pillar-1500w-carbon",
      "dim": "139 x 110 x 805",
      "weight": "5 kg",
      "netWeight": "3.5 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "elementType": "Carbon",
      "specs": [
        "Chrome Grill & Handle",
        "Two 750 W carbon rods",
        "Power settings: 750 W / 1500 W",
        "Oscillation: 5-8 rpm",
        "10 cm propeller fan at 2,400 rpm"
      ],
      "isNo": "2082",
      "cmlNo": "9600024116",
      "wattage": 1500,
      "mrp": 4490,
      "image": "assets/images/catalogue-verified/room-heaters-rado-plus.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 9"
      ]
    },
    {
      "model": "CRYSTAL",
      "title": "Crystal Quartz Heat Pillar 1500 W",
      "slug": "crystal-crystal-heat-pillar-1500w-quartz",
      "dim": "215 x 85 x 780",
      "weight": "6 kg",
      "netWeight": "4.5 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "elementType": "Quartz",
      "specs": [
        "Chrome Grill & Handle",
        "Two 750 W quartz rods",
        "Power settings: 750 W / 1500 W",
        "Oscillation: 5-8 rpm",
        "10 cm propeller fan at 2,400 rpm"
      ],
      "isNo": "2082",
      "cmlNo": "9600024116",
      "wattage": 1500,
      "mrp": 4290,
      "image": "assets/images/catalogue-verified/room-heaters-crystal.webp",
      "sources": [
        "Product name with MRP.pdf, p. 5",
        "Items Description.pdf, p. 11"
      ]
    },
    {
      "model": "CRYSTAL PLUS",
      "title": "Crystal Plus Carbon Heat Pillar 1500 W",
      "slug": "crystal-plus-crystal-plus-heat-pillar-1500w-carbon",
      "dim": "215 x 85 x 780",
      "weight": "6 kg",
      "netWeight": "4.5 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "elementType": "Carbon",
      "specs": [
        "Chrome Grill & Handle",
        "Two 750 W carbon rods",
        "Oscillation: 5-8 rpm",
        "10 cm propeller fan at 2,400 rpm",
        "Power settings: 750 W / 1,500 W"
      ],
      "isNo": "2082",
      "cmlNo": "9600024116",
      "wattage": 1500,
      "mrp": 4990,
      "image": "assets/images/catalogue-verified/room-heaters-crystal-plus.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "Items Description.pdf, p. 13"
      ]
    },
    {
      "model": "MINI CARBON",
      "title": "Mini Carbon Single-Rod Heat Pillar 750 W",
      "slug": "mini-carbon-mini-carbon-single-rod-pillar-750w",
      "dim": "146 x 146 x 680",
      "weight": "3.5 kg",
      "netWeight": "2.75 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "elementType": "Carbon",
      "specs": [
        "Stainless Steel Front Grill",
        "Powder Coated Metal Base"
      ],
      "wattage": 750,
      "mrp": 1890,
      "image": "assets/images/catalogue-verified/room-heaters-mini-carbon.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "Items Description.pdf, p. 15"
      ]
    },
    {
      "model": "MINI SINGLE ROD",
      "title": "Mini Single-Rod Heat Pillar 750 W",
      "slug": "mini-quartz-mini-quartz-single-rod-pillar-750w",
      "specs": [],
      "wattage": 750,
      "mrp": 1490,
      "image": "assets/images/catalogue-verified/room-heaters-mini-single-rod.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6"
      ]
    },
    {
      "model": "CLASSIC",
      "title": "Classic Double-Rod Room Heater 2000 W",
      "slug": "classic-classic-2-rod-room-heater-1000w",
      "dim": "377 x 170 x 310",
      "weight": "2.6 kg",
      "netWeight": "2.25 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Easy Carrying Handle",
        "Stainless Steel 304 Reflector",
        "Powder Coated Body",
        "Powder Coated Metal Base",
        "Power settings: 1,000 W / 2,000 W"
      ],
      "wattage": 2000,
      "mrp": 1390,
      "image": "assets/images/catalogue-verified/room-heaters-classic.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "Items Description.pdf, p. 25"
      ]
    },
    {
      "model": "MH-105 2 IN 1",
      "title": "MH-105 2-in-1 Gas and Electric Heater",
      "slug": "gas-heater-single-gas-room-heater-single-burner-portable",
      "dim": "415 x 317 x 695",
      "weight": "10 kg",
      "netWeight": "8.5 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "elementType": "Quartz",
      "specs": [
        "Powder Coated Outer Body",
        "Fitted With Flame Failure Device (ODS)",
        "LPG operation with 1500 W, 3000 W and 4500 W gas heat settings",
        "Three 500 W electric quartz rods",
        "Piezo ignition",
        "Revolving wheels"
      ],
      "wattage": 1500,
      "mrp": 10990,
      "image": "assets/images/catalogue-verified/mh-105-2-in-1.webp",
      "sources": [
        "Items Description.pdf, p. 45",
        "COMPANY PROFILE.pdf, p. 11",
        "Items Description.pdf, p. 44"
      ]
    }
  ],
  "madhani": [
    {
      "model": "MADHANI ALU.",
      "title": "Electric Madhani 125 W Aluminium Double Bearing",
      "slug": "madhani-alu-electric-madhani-125w-aluminium-winding",
      "dim": "390 x 293 x 293",
      "weight": "6.2 kg",
      "netWeight": "5.7 kg",
      "warranty": "1 Year",
      "specs": [
        "Easy Grip Handle"
      ],
      "wattage": 125,
      "mrp": 2490,
      "image": "assets/images/catalogue-verified/madhani-madhani-alu.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "Items Description.pdf, p. 107"
      ]
    },
    {
      "model": "MADHANI",
      "title": "Electric Madhani 170 W Copper Winding Double Bearing",
      "slug": "madhani-electric-madhani-125w-double-ball-bearing",
      "specs": [],
      "wattage": 170,
      "mrp": 2990,
      "image": "assets/images/catalogue-verified/madhani-madhani.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "COMPANY PROFILE.pdf, p. 19"
      ]
    },
    {
      "model": "MADHANA ALU.",
      "title": "Electric Madhana 175 W Aluminium Double Bearing",
      "slug": "madhana-alu-electric-madhana-commercial-175w-aluminium",
      "dim": "239 x 293 x 293",
      "warranty": "1 Year",
      "specs": [
        "Easy Grip Handle"
      ],
      "wattage": 175,
      "mrp": 2990,
      "image": "assets/images/catalogue-verified/madhani-madhana-alu.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "Items Description.pdf, p. 111"
      ]
    },
    {
      "model": "MADHANA",
      "title": "Electric Madhana 200 W Copper Winding Double Bearing",
      "slug": "madhana-electric-madhana-commercial-175w-cast-base",
      "dim": "239 x 293 x 293",
      "warranty": "1 Year",
      "specs": [
        "Easy Grip Handle"
      ],
      "wattage": 200,
      "mrp": 3490,
      "image": "assets/images/catalogue-verified/madhani-madhana.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "Items Description.pdf, p. 113"
      ]
    },
    {
      "model": "MADHANI MINI 75W WOOD",
      "title": "Mini Madhani 75 W (Wooden Plate)",
      "slug": "madhani-mini-75w-aw-electric-madhani-mini-75w-aluminium-winding",
      "specs": [
        "Wooden plate",
        "Aluminium winding"
      ],
      "wattage": 75,
      "mrp": 1490,
      "image": "assets/images/catalogue-verified/madhani-madhani-mini-75w-wood.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "COMPANY PROFILE.pdf, p. 19"
      ]
    },
    {
      "model": "MADHANI MINI 75W SS",
      "title": "Mini Madhani 75 W (Stainless Steel Plate)",
      "slug": "madhani-mini-75w-cw-electric-madhani-mini-75w-copper-winding",
      "specs": [
        "Stainless-steel plate",
        "Aluminium winding"
      ],
      "wattage": 75,
      "mrp": 1290,
      "image": "assets/images/catalogue-verified/madhani-madhani-mini-75w-ss.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "COMPANY PROFILE.pdf, p. 19"
      ]
    }
  ],
  "gas-stoves": [
    {
      "model": "POPULAR",
      "title": "Popular Stainless Steel Gas Stove 2 Burner",
      "slug": "popular-popular-stainless-steel-gas-stove-2-burner",
      "capacity": "2 burners",
      "dim": "647 x 317 x 110",
      "weight": "3.5 kg",
      "netWeight": "3 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Stainless Steel Body 304",
        "Rust Proof Drip Trays",
        "Aluminum Mixing Tubes",
        "Brass burners: 325 g per set"
      ],
      "mrp": 1890,
      "image": "assets/images/catalogue-verified/gas-stoves-popular.webp",
      "sources": [
        "Product name with MRP.pdf, p. 6",
        "Items Description.pdf, p. 79"
      ]
    },
    {
      "model": "POPULAR PLUS",
      "title": "Popular Plus Stainless Steel Gas Stove 2 Burner",
      "slug": "popular-plus-popular-plus-stainless-steel-gas-stove-2-burner",
      "capacity": "2 burners",
      "dim": "634 x 598 x 159",
      "weight": "4.5 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Stainless Steel Body 304",
        "Rust Proof Drip Trays",
        "Aluminum Mixing Tubes",
        "Brass burners: 325 g per set"
      ],
      "mrp": 2290,
      "image": "assets/images/catalogue-verified/gas-stoves-popular-plus.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 81"
      ]
    },
    {
      "model": "POPULAR MINI",
      "title": "Popular Mini Stainless Steel Gas Stove 1 Burner",
      "slug": "popular-single-popular-stainless-steel-gas-stove-1-burner",
      "capacity": "1 burner",
      "dim": "325 x 310 x 135",
      "weight": "1.5 kg",
      "netWeight": "1.19 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Stainless Steel Body 304",
        "Rust Proof Drip Trays",
        "Aluminum Mixing Tubes",
        "Stainless Steel Body",
        "Brass burner: 180 g"
      ],
      "mrp": 1290,
      "image": "assets/images/catalogue-verified/gas-stoves-popular-mini.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 77"
      ]
    },
    {
      "model": "GRANITE SS SINGLE",
      "title": "Granite Round Stainless Steel Gas Stove 1 Burner",
      "slug": "granite-ss-single-granite-mirror-stainless-steel-gas-stove-1-burner",
      "capacity": "1 burner",
      "specs": [],
      "mrp": 2290,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-ss-single.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7"
      ]
    },
    {
      "model": "GRANITE SS DUAL",
      "title": "Granite Round Stainless Steel Gas Stove 2 Burner",
      "slug": "granite-ss-dual-granite-mirror-stainless-steel-gas-stove-2-burner",
      "capacity": "2 burners",
      "specs": [],
      "mrp": 3790,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-ss-dual.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7"
      ]
    },
    {
      "model": "GRANITE 2 BR",
      "title": "Granite Toughened Glass Gas Stove 2 Burner",
      "slug": "granite-2-br-granite-toughened-glass-gas-stove-2-burner",
      "capacity": "2 burners",
      "dim": "659 x 366 x 110",
      "weight": "7.5 kg",
      "netWeight": "6.5 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Powder Coated body",
        "8 mm toughened-glass cooktop",
        "Brass burners: 325 g per set"
      ],
      "mrp": 4990,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-2-br.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 83"
      ]
    },
    {
      "model": "GRANITE 3 BR",
      "title": "Granite Toughened Glass Gas Stove 3 Burner",
      "slug": "granite-3-br-granite-toughened-glass-gas-stove-3-burner",
      "capacity": "3 burners",
      "dim": "756 x 373 x 110",
      "weight": "8.5 kg",
      "netWeight": "7.5 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Powder Coated Body",
        "8 mm toughened-glass cooktop",
        "Brass burners: 325 g per set"
      ],
      "mrp": 5990,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-3-br.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 87"
      ]
    },
    {
      "model": "GRANITE 4 BR",
      "title": "Granite Toughened Glass Gas Stove 4 Burner",
      "slug": "granite-4-br-granite-toughened-glass-gas-stove-4-burner",
      "capacity": "4 burners",
      "dim": "593 x 537 x 122",
      "weight": "9.5 kg",
      "netWeight": "8.3 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "8 mm toughened-glass cooktop",
        "Brass burners: 325 g per set"
      ],
      "mrp": 6990,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-4-br.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 91"
      ]
    },
    {
      "model": "GRANITE 2 BR AUTO",
      "title": "Granite Toughened Glass Gas Stove 2 Burner Auto Ignition",
      "slug": "granite-2-br-auto-granite-toughened-glass-gas-stove-2-burner-auto-ignition",
      "capacity": "2 burners",
      "dim": "659 x 366 x 110",
      "weight": "7.7 kg",
      "netWeight": "6.7 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Push Type Multi Spark Auto Ignition",
        "Powder Coated body",
        "8 mm toughened-glass cooktop",
        "Brass burners: 325 g per set"
      ],
      "mrp": 5990,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-2-br-auto.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 85"
      ]
    },
    {
      "model": "GRANITE 3 BR AUTO",
      "title": "Granite Toughened Glass Gas Stove 3 Burner Auto Ignition",
      "slug": "granite-3-br-auto-granite-toughened-glass-gas-stove-3-burner-auto-ignition",
      "capacity": "3 burners",
      "dim": "756 x 373 x 110",
      "weight": "8.7 kg",
      "netWeight": "7.7 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Push Type Multi Spark Auto Ignition",
        "8 mm toughened-glass cooktop",
        "Brass burners: 325 g per set"
      ],
      "mrp": 6990,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-3-br-auto.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 89"
      ]
    },
    {
      "model": "GRANITE 4 BR AUTO",
      "title": "Granite Toughened Glass Gas Stove 4 Burner Auto Ignition",
      "slug": "granite-4-br-auto-granite-toughened-glass-gas-stove-4-burner-auto-ignition",
      "capacity": "4 burners",
      "dim": "593 x 537 x 122",
      "weight": "9.9 kg",
      "netWeight": "8.8 kg",
      "warranty": "2 years; 5 years on the brass burners",
      "specs": [
        "Push Type Multi Spark Auto Ignition",
        "8 mm toughened-glass cooktop",
        "Brass burners: 325 g per set"
      ],
      "mrp": 7990,
      "image": "assets/images/catalogue-verified/gas-stoves-granite-4-br-auto.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 93"
      ]
    }
  ],
  "chimneys": [
    {
      "model": "INNOVA-60 AC",
      "title": "Innova 60 cm Auto-Clean Chimney 1250 m³/h",
      "slug": "innova-60-ac-innova-60-cm-thermal-auto-clean-chimney-1250-mh",
      "capacity": "60 cm",
      "dim": "600 x 600 x 440",
      "weight": "18 kg",
      "netWeight": "15 kg",
      "warranty": "5 Years",
      "wattage": 90,
      "specs": [
        "Feather Touch Control",
        "Auto Clean",
        "Motion Sensor",
        "Oil Collector Tray",
        "Stainless-steel baffle filter"
      ],
      "mrp": 17990,
      "image": "assets/images/catalogue-verified/chimneys-innova-60-ac.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 177"
      ]
    },
    {
      "model": "SCORPIO-60 AC",
      "title": "Scorpio 60 cm Auto-Clean Chimney 1100 m³/h",
      "slug": "scorpio-60-ac-scorpio-60-cm-auto-clean-chimney-1100-mh",
      "capacity": "60 cm",
      "dim": "600 x 600 x 440",
      "weight": "18 kg",
      "netWeight": "15 kg",
      "warranty": "5 Years",
      "wattage": 90,
      "specs": [
        "Feather Touch Control",
        "Auto Clean",
        "Oil Collector Tray",
        "Stainless-steel baffle filter"
      ],
      "mrp": 16990,
      "image": "assets/images/catalogue-verified/chimneys-scorpio-60-ac.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 181"
      ]
    },
    {
      "model": "INNOVA-90 AC",
      "title": "Innova 90 cm Auto-Clean Chimney 1250 m³/h",
      "slug": "innova-90-ac-innova-90-cm-thermal-auto-clean-chimney-1250-mh",
      "capacity": "90 cm",
      "dim": "900 x 600 x 440",
      "weight": "12 kg",
      "netWeight": "10 kg",
      "warranty": "5 Years",
      "wattage": 90,
      "specs": [
        "Feather Touch Control",
        "Auto Clean",
        "Motion Sensor",
        "Oil Collector Tray",
        "Stainless-steel baffle filter"
      ],
      "mrp": 19990,
      "image": "assets/images/catalogue-verified/chimneys-innova-90-ac.webp",
      "sources": [
        "Product name with MRP.pdf, p. 7",
        "Items Description.pdf, p. 179"
      ]
    },
    {
      "model": "SCORPIO-90 AC",
      "title": "Scorpio 90 cm Motion-Sensor Chimney 1100 m³/h",
      "slug": "scorpio-90-ac-scorpio-90-cm-auto-clean-chimney-1100-mh",
      "capacity": "90 cm",
      "specs": [
        "Auto-clean"
      ],
      "mrp": 18990,
      "image": "assets/images/catalogue-verified/chimneys-scorpio-90-ac.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 180"
      ]
    },
    {
      "model": "FORTUNER-90 AC",
      "title": "Fortuner 90 cm Foldable Auto-Clean Chimney 1250 m³/h",
      "slug": "fortuner-90-ac-fortuner-90-cm-foldable-hood-auto-clean-chimney-1350-mh",
      "capacity": "90 cm",
      "dim": "890 x 600 x 440",
      "weight": "22 kg",
      "netWeight": "20 kg",
      "warranty": "5 Years",
      "wattage": 120,
      "specs": [
        "Feather Touch Control",
        "Auto Clean",
        "Motion Sensor",
        "Oil Collector Tray",
        "Stainless-steel baffle filter",
        "Lighting: 2 x 1.5 W"
      ],
      "mrp": 24990,
      "image": "assets/images/catalogue-verified/chimneys-fortuner-90-ac.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 183"
      ]
    }
  ],
  "induction": [
    {
      "model": "MIC-02",
      "title": "MIC-02 Push-Button Induction Cooktop 2000 W",
      "slug": "mic-02-mi-102-push-button-induction-cooktop-2000w",
      "specs": [],
      "wattage": 2000,
      "mrp": 3490,
      "image": "assets/images/catalogue-verified/induction-mic-02.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9"
      ]
    },
    {
      "model": "MIC-01",
      "title": "MIC-01 Push-Button Induction Cooktop 2000 W",
      "slug": "mic-01-mi-101-push-button-induction-cooktop-2000w",
      "specs": [],
      "wattage": 2000,
      "mrp": 2990,
      "image": "assets/images/catalogue-verified/induction-mic-01.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9"
      ]
    },
    {
      "model": "MIC-21",
      "title": "MIC-21 Touch Induction Cooktop 2000 W",
      "slug": "mic-21-mi-21-touch-control-induction-cooktop-2000w",
      "specs": [],
      "wattage": 2000,
      "mrp": 3990,
      "image": "assets/images/catalogue-verified/induction-mic-21.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9",
        "COMPANY PROFILE.pdf, p. 16"
      ]
    },
    {
      "model": "MIC-31",
      "title": "MIC-31 Touch Induction Cooktop 2000 W",
      "slug": "mic-31-mi-31-touch-control-heavy-duty-induction-2000w",
      "specs": [],
      "wattage": 2000,
      "mrp": 3990,
      "image": "assets/images/catalogue-verified/induction-mic-31.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9",
        "COMPANY PROFILE.pdf, p. 16"
      ]
    },
    {
      "model": "FLARE INFRARED",
      "title": "Flare Infrared Cooktop 2000 W",
      "slug": "flare-infrared-flare-infrared-cooktop-2000w-all-cookware",
      "weight": "3.1 kg",
      "netWeight": "2.5 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Toughened Glass",
        "Touch Panel",
        "ABS Body",
        "On/off button",
        "ISI-marked main cable"
      ],
      "wattage": 2000,
      "mrp": 3990,
      "image": "assets/images/catalogue-verified/induction-flare-infrared.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9",
        "Items Description.pdf, p. 128"
      ],
      "dim": "460 x 120 x 335"
    },
    {
      "model": "STEELO INFRARED",
      "title": "Steelo Infrared Cooktop 2000 W",
      "slug": "steelo-infrared-steelo-stainless-steel-infrared-cooker-2000w",
      "weight": "2.8 kg",
      "netWeight": "2.3 kg",
      "warranty": "1 Year",
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Toughened Glass",
        "Touch Panel",
        "Stainless Steel Body",
        "Aluminium Side handles",
        "Without grill",
        "ISI-marked main cable"
      ],
      "wattage": 2000,
      "mrp": 4790,
      "image": "assets/images/catalogue-verified/induction-steelo-infrared.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9",
        "Items Description.pdf, p. 129",
        "COMPANY PROFILE.pdf, p. 16"
      ],
      "dim": "410 x 110 x 320"
    },
    {
      "model": "STEELO DELUXE INFRARED",
      "title": "Steelo Deluxe Infrared Cooktop 2000 W",
      "slug": "steelo-deluxe-infrared-steelo-deluxe-stainless-steel-infrared-cooker-2000w",
      "specs": [
        "Includes grill"
      ],
      "wattage": 2000,
      "mrp": 4990,
      "image": "assets/images/catalogue-verified/induction-steelo-deluxe-infrared.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9",
        "COMPANY PROFILE.pdf, p. 16"
      ]
    },
    {
      "model": "MINI MIC-101",
      "title": "Mini MIC-101 Induction Cooktop 1000 W",
      "slug": "mini-mic-101-mini-induction-cooktop-compact-1000w",
      "specs": [],
      "wattage": 1000,
      "mrp": 2990,
      "image": "assets/images/catalogue-verified/induction-mini-mic-101.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9"
      ]
    },
    {
      "model": "COMMERCIAL HEAVY DUTY",
      "title": "Commercial Induction Cooktop 5000 W",
      "slug": "commercial-heavy-duty-commercial-heavy-duty-induction-cooker-5000w",
      "specs": [],
      "wattage": 5000,
      "mrp": 24990,
      "image": "assets/images/catalogue-verified/induction-commercial-heavy-duty.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9"
      ]
    }
  ],
  "kitchen-appliances": [
    {
      "model": "FLASH KETTLE 1.5",
      "title": "Flash Stainless Steel Electric Kettle 1.5 L 1200 W",
      "slug": "flash-kettle-15-flash-electric-kettle-15-l-1200w-stainless-steel",
      "capacity": "1.5 L",
      "weight": "0.8 kg",
      "netWeight": "0.6 kg",
      "warranty": "1 Year",
      "wattage": 1200,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Stainless Steel Body",
        "Auto Cut off",
        "Easy Grip Handle",
        "Power Indicator",
        "Stainless steel container",
        "On/off button",
        "ISI-marked main cable"
      ],
      "mrp": 1290,
      "image": "assets/images/catalogue-verified/kitchen-appliances-flash-kettle-15.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 131"
      ],
      "dim": "200 x 170 x 225"
    },
    {
      "model": "FLASH KETTLE 1.8",
      "title": "Flash Stainless Steel Electric Kettle 1.8 L 1200 W",
      "slug": "flash-kettle-18-flash-electric-kettle-18-l-1200w-stainless-steel",
      "capacity": "1.8 L",
      "weight": "0.9 kg",
      "netWeight": "0.75 kg",
      "warranty": "1 Year",
      "wattage": 1200,
      "voltage": "220-230 V AC, 50 Hz",
      "specs": [
        "Stainless Steel Body",
        "Auto Cut off",
        "Easy Grip Handle",
        "Power Indicator",
        "Stainless steel container",
        "On/off button",
        "ISI-marked main cable"
      ],
      "mrp": 1490,
      "image": "assets/images/catalogue-verified/kitchen-appliances-flash-kettle-18.webp",
      "sources": [
        "Product name with MRP.pdf, p. 8",
        "Items Description.pdf, p. 132"
      ],
      "dim": "210 x 165 x 230"
    },
    {
      "model": "MULTIPURPOSE KETTLE 1.5",
      "title": "Multipurpose Electric Kettle 1.5 L",
      "slug": "multipurpose-kettle-15-multipurpose-electric-kettle-15-l-1200w-with-3-in-1-accessories",
      "capacity": "1.5 L",
      "specs": [],
      "mrp": 3990,
      "image": "assets/images/catalogue-verified/kitchen-appliances-multipurpose-kettle-15.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9"
      ]
    },
    {
      "model": "UNIQUE KETTLE 1.5",
      "title": "Unique Electric Kettle 1.5 L",
      "slug": "unique-kettle-15-unique-double-wall-cool-touch-electric-kettle-15-l-1500w",
      "capacity": "1.5 L",
      "specs": [],
      "mrp": null,
      "image": "assets/images/catalogue-verified/kitchen-appliances-unique-kettle-15.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 21"
      ]
    },
    {
      "model": "AIR PRO 3.2",
      "title": "Air Pro 3.2 Digital Air Fryer 1000 W",
      "slug": "air-pro-32-digital-air-fryer-32-l-1000w-rapid-circulation",
      "specs": [],
      "wattage": 1000,
      "mrp": 6990,
      "image": "assets/images/catalogue-verified/kitchen-appliances-air-pro-32.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9",
        "COMPANY PROFILE.pdf, p. 21"
      ]
    },
    {
      "model": "BREAKFAST MAKER",
      "title": "Breakfast Maker: Oven, Grill and Coffee Maker",
      "slug": "breakfast-maker-3-in-1-multi-station-breakfast-maker-1200w",
      "specs": [
        "Oven, grill and coffee maker"
      ],
      "mrp": 6490,
      "image": "assets/images/catalogue-verified/kitchen-appliances-breakfast-maker.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "COMPANY PROFILE.pdf, p. 21"
      ]
    },
    {
      "model": "OTG 15 LTR",
      "title": "Oven Toaster Griller 15 L",
      "slug": "otg-15-ltr-oven-toaster-griller-15-l-1200w-dual-quartz-elements",
      "capacity": "15 L",
      "specs": [],
      "mrp": 4990,
      "image": "assets/images/catalogue-verified/kitchen-appliances-otg-15-ltr.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "COMPANY PROFILE.pdf, p. 21"
      ]
    },
    {
      "model": "OTG 25 LTR",
      "title": "Oven Toaster Griller 25 L",
      "slug": "otg-21-ltr-oven-toaster-griller-21-l-1400w-multi-bake-function",
      "capacity": "25 L",
      "specs": [],
      "mrp": 6990,
      "image": "assets/images/catalogue-verified/kitchen-appliances-otg-25-ltr.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "COMPANY PROFILE.pdf, p. 21"
      ]
    },
    {
      "model": "ATTA CHAKKI MAC-01",
      "title": "Atta Chakki MAC-01 (Traditional Stone Grinding)",
      "slug": "atta-chakki-mac-01-atta-chakki-mac-01-1-hp-traditional-stone-grinding",
      "specs": [
        "Traditional stone grinding"
      ],
      "mrp": 11990,
      "image": "assets/images/catalogue-verified/kitchen-appliances-atta-chakki-mac-01.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10",
        "Items Description.pdf, p. 185"
      ]
    },
    {
      "model": "ATTA CHAKKI MAC-02",
      "title": "Atta Chakki MAC-02",
      "slug": "atta-chakki-mac-02-atta-chakki-mac-02-125-hp-multiple-grinding-options",
      "specs": [],
      "mrp": 17990,
      "image": "assets/images/catalogue-verified/kitchen-appliances-atta-chakki-mac-02.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10"
      ]
    },
    {
      "model": "ATTA CHAKKI MAC-03",
      "title": "Atta Chakki MAC-03",
      "slug": "atta-chakki-mac-03-atta-chakki-mac-03-15-hp-with-masala-grinder-options",
      "specs": [],
      "mrp": 15990,
      "image": "assets/images/catalogue-verified/kitchen-appliances-atta-chakki-mac-03.webp",
      "sources": [
        "Product name with MRP.pdf, p. 10"
      ]
    },
    {
      "model": "UNIQUE KETTLE 1.8",
      "title": "Unique Electric Kettle 1.8 L",
      "capacity": "1.8 L",
      "specs": [],
      "mrp": 1690,
      "image": "assets/images/catalogue-verified/kitchen-appliances-unique-kettle-18.webp",
      "sources": [
        "Product name with MRP.pdf, p. 9"
      ]
    },
    {
      "model": "COFFEE MAKER",
      "title": "Drip Coffee Maker",
      "slug": "coffee-maker-drip-coffee-maker-4-cup-600w-with-glass-carafe",
      "specs": [],
      "mrp": null,
      "image": "assets/images/catalogue-verified/kitchen-appliances-coffee-maker.webp"
    },
    {
      "model": "MICROWAVE 20L",
      "title": "20 L Solo Microwave Oven",
      "slug": "microwave-20l-solo-microwave-oven-20-l-700w-digital",
      "specs": [],
      "mrp": null,
      "image": "assets/images/catalogue-verified/kitchen-appliances-microwave-20l.webp"
    }
  ],
  "coolers-ac": [
    {
      "model": "DESIRE 55",
      "title": "Desire 55 Air Cooler 35 L",
      "capacity": "35 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-desire-55.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "DESIRE 55",
      "title": "Desire 55 Air Cooler 55 L",
      "capacity": "55 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-desire-55.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "DESIRE 80",
      "title": "Desire 80 Air Cooler 80 L",
      "capacity": "80 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-desire-80.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "SONET FORCE",
      "title": "Sonet Force Air Cooler 125 L",
      "capacity": "125 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-sonet-force.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "SONET FORCE",
      "title": "Sonet Force Air Cooler 160 L",
      "capacity": "160 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-sonet-force.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "VENTO",
      "title": "Vento Air Cooler 90 L",
      "capacity": "90 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-vento.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "FORTUNE",
      "title": "Fortune Air Cooler 90 L",
      "capacity": "90 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-fortune.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "FORTUNE",
      "title": "Fortune Air Cooler 110 L",
      "capacity": "110 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-fortune.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "COMMERCIAL BMW 1",
      "title": "Commercial BMW 1 Air Cooler 120 L",
      "capacity": "120 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-commercial-bmw-1.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "COMMERCIAL BMW 1",
      "title": "Commercial BMW 1 Air Cooler 140 L",
      "capacity": "140 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-commercial-bmw-1.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    },
    {
      "model": "COMMERCIAL BMW 2",
      "title": "Commercial BMW 2 Air Cooler 200 L",
      "capacity": "200 L",
      "mrp": null,
      "specs": [],
      "image": "assets/images/catalogue-verified/coolers-commercial-bmw-2.webp",
      "sources": [
        "COMPANY PROFILE.pdf, p. 24"
      ]
    }
  ]
};

export function getProductCertification(product) {
  return { isNo: product?.isNo ?? null, cmlNo: product?.cmlNo ?? null };
}

export function formatCertificationDetails(product) {
  const { isNo, cmlNo } = getProductCertification(product);
  if (!isNo || !cmlNo) return { hasBis: false, isNo: null, cmlNo: null };
  const licenseString = "IS: " + isNo + " CM/L-" + cmlNo;
  return {
    hasBis: true,
    isNo,
    cmlNo,
    licenseString,
    badgeText: "ISI IS: " + isNo,
    certTagHtml: "BIS / ISI License: <strong>" + licenseString + "</strong>",
    complianceText: "The product literature lists " + licenseString + ".",
    featureHeading: "BIS (ISI) License",
    featureDesc: "The product literature lists " + licenseString + ".",
    tableValue: licenseString,
  };
}

export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function parseWarrantyYears(warrantyStr) {
  const match = (warrantyStr || "").match(/(\d+)\s*[Yy]ear/);
  return match ? parseInt(match[1], 10) : null;
}

export function getPriceBand(mrp) {
  if (!Number.isFinite(mrp)) return null;
  if (mrp < 1500) return "under-1500";
  if (mrp < 3000) return "1500-3000";
  if (mrp < 6000) return "3000-6000";
  return "6000-plus";
}

export const ALL_PRODUCTS = [];
export const PRODUCTS_BY_CAT = {};

Object.keys(RAW_PRODUCTS).forEach((catId) => {
  PRODUCTS_BY_CAT[catId] = [];
  RAW_PRODUCTS[catId].forEach((item, index) => {
    const slug = item.slug || slugify(`${item.model}-${item.title}`);
    const warrantyYears = parseWarrantyYears(item.warranty);
    // Ensure main product image is primary and gallery is always properly populated
    let gallery = item.gallery
      ? [...item.gallery]
      : item.image
        ? [item.image]
        : [];
    if (item.image && gallery.length > 0 && gallery[0] !== item.image) {
      gallery = [item.image, ...gallery.filter((g) => g !== item.image)];
    }

    const cert = getProductCertification(item, catId);
    const certDetails = formatCertificationDetails({ ...item, ...cert });

    const enriched = {
      ...item,
      cat: catId,
      slug: slug,
      warrantyYears: warrantyYears,
      priceBand: getPriceBand(item.mrp),
      gallery: gallery,
      isNo: cert.isNo,
      cmlNo: cert.cmlNo,
      certDetails: certDetails,
      index: index,
    };
    PRODUCTS_BY_CAT[catId].push(enriched);
    ALL_PRODUCTS.push(enriched);
  });
});

export function getCategories() {
  return CATEGORIES.map((c) => ({
    ...c,
    count: (PRODUCTS_BY_CAT[c.id] || []).length,
  }));
}

export function getCategory(catId) {
  return CATEGORIES.find((c) => c.id === catId) || null;
}

export function getProducts(catId) {
  return PRODUCTS_BY_CAT[catId] || [];
}

export function getProductBySlug(slug, catId = null) {
  if (catId && PRODUCTS_BY_CAT[catId]) {
    const found = PRODUCTS_BY_CAT[catId].find(
      (p) => p.slug === slug || slugify(p.model) === slug,
    );
    if (found) return found;
  }
  return (
    ALL_PRODUCTS.find((p) => p.slug === slug || slugify(p.model) === slug) ||
    null
  );
}

export function getProductByModel(model) {
  const norm = (model || "").trim().toUpperCase();
  return (
    ALL_PRODUCTS.find((p) => (p.model || "").toUpperCase() === norm) || null
  );
}

export function getRelatedProducts(catId, currentSlug, limit = 3) {
  const list = PRODUCTS_BY_CAT[catId] || [];
  return list.filter((p) => p.slug !== currentSlug).slice(0, limit);
}

export function getTotalProductsCount() {
  return ALL_PRODUCTS.length;
}
