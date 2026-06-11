// Major oil producing/exporting countries with their crude grades and base prices
const OIL_DATA = [
  {
    id: "SA",
    country: "Saudi Arabia",
    flag: "🇸🇦",
    grade: "Arab Light",
    basePrice: 83.40,
    production: 9.5,   // mb/d
    reserves: 267.0,   // billion barrels
    org: "OPEC",
    lat: 23.9, lng: 45.0,
    color: "#f59e0b",
    description: "World's largest oil exporter and de-facto OPEC leader. Arab Light is the benchmark Arabian crude."
  },
  {
    id: "RU",
    country: "Russia",
    flag: "🇷🇺",
    grade: "Urals Blend",
    basePrice: 68.20,
    production: 9.2,
    reserves: 107.8,
    org: "OPEC+",
    lat: 61.5, lng: 105.3,
    color: "#3b82f6",
    description: "Russia's flagship Urals crude is a sour medium grade. A key benchmark for European and Asian markets."
  },
  {
    id: "US",
    country: "United States",
    flag: "🇺🇸",
    grade: "WTI",
    basePrice: 79.85,
    production: 13.1,
    reserves: 38.2,
    org: "Non-OPEC",
    lat: 37.1, lng: -95.7,
    color: "#6366f1",
    description: "West Texas Intermediate (WTI) is a key global oil benchmark and the domestic US reference grade."
  },
  {
    id: "IQ",
    country: "Iraq",
    flag: "🇮🇶",
    grade: "Basra Light",
    basePrice: 80.60,
    production: 4.2,
    reserves: 145.0,
    org: "OPEC",
    lat: 33.2, lng: 43.7,
    color: "#10b981",
    description: "Second-largest OPEC producer. Basra Light is Iraq's primary export crude from the southern fields."
  },
  {
    id: "AE",
    country: "UAE",
    flag: "🇦🇪",
    grade: "Murban",
    basePrice: 84.10,
    production: 3.0,
    reserves: 97.8,
    org: "OPEC",
    lat: 23.4, lng: 53.8,
    color: "#8b5cf6",
    description: "Murban is ADNOC's flagship crude — a light, sweet grade and the Abu Dhabi benchmark."
  },
  {
    id: "KW",
    country: "Kuwait",
    flag: "🇰🇼",
    grade: "Kuwait Export",
    basePrice: 81.30,
    production: 2.7,
    reserves: 101.5,
    org: "OPEC",
    lat: 29.3, lng: 47.5,
    color: "#ec4899",
    description: "Kuwait Export Crude (KEC) is a medium sour grade produced primarily from the Burgan field."
  },
  {
    id: "IR",
    country: "Iran",
    flag: "🇮🇷",
    grade: "Iran Heavy",
    basePrice: 74.50,
    production: 3.4,
    reserves: 208.6,
    org: "OPEC",
    lat: 32.4, lng: 53.7,
    color: "#f97316",
    description: "Under sanctions, Iran sells Iran Heavy crude at steep discounts primarily to China and other buyers."
  },
  {
    id: "VE",
    country: "Venezuela",
    flag: "🇻🇪",
    grade: "Merey (VHO)",
    basePrice: 52.30,
    production: 0.8,
    reserves: 303.8,
    org: "OPEC",
    lat: 6.4, lng: -66.6,
    color: "#14b8a6",
    description: "Venezuela has the world's largest reserves but heavy crude and economic crisis limit output."
  },
  {
    id: "NG",
    country: "Nigeria",
    flag: "🇳🇬",
    grade: "Bonny Light",
    basePrice: 86.20,
    production: 1.3,
    reserves: 36.9,
    org: "OPEC",
    lat: 9.1, lng: 8.7,
    color: "#22c55e",
    description: "Bonny Light is a high-value sweet crude commanding a premium on global markets."
  },
  {
    id: "LY",
    country: "Libya",
    flag: "🇱🇾",
    grade: "Es Sider",
    basePrice: 85.70,
    production: 1.2,
    reserves: 48.4,
    org: "OPEC",
    lat: 26.3, lng: 17.2,
    color: "#a855f7",
    description: "Es Sider is Libya's largest crude stream — a premium light sweet grade exported from Tripoli."
  },
  {
    id: "CA",
    country: "Canada",
    flag: "🇨🇦",
    grade: "WCS",
    basePrice: 61.40,
    production: 5.6,
    reserves: 168.1,
    org: "Non-OPEC",
    lat: 56.1, lng: -106.3,
    color: "#ef4444",
    description: "Western Canadian Select (WCS) is a heavy, high-sulphur blend from Alberta oil sands — trades at a discount to WTI."
  },
  {
    id: "NO",
    country: "Norway",
    flag: "🇳🇴",
    grade: "Johan Sverdrup",
    basePrice: 82.50,
    production: 2.0,
    reserves: 8.1,
    org: "Non-OPEC",
    lat: 60.5, lng: 8.5,
    color: "#0ea5e9",
    description: "Norway's Johan Sverdrup field produces a medium sweet crude from the North Sea."
  },
  {
    id: "MX",
    country: "Mexico",
    flag: "🇲🇽",
    grade: "Maya",
    basePrice: 72.80,
    production: 1.8,
    reserves: 5.8,
    org: "Non-OPEC",
    lat: 23.6, lng: -102.5,
    color: "#84cc16",
    description: "Maya is Mexico's main export blend — a heavy, high-sulphur crude priced against WTI."
  },
  {
    id: "AO",
    country: "Angola",
    flag: "🇦🇴",
    grade: "Girassol",
    basePrice: 84.80,
    production: 1.1,
    reserves: 7.8,
    org: "OPEC",
    lat: -11.2, lng: 17.9,
    color: "#f43f5e",
    description: "Girassol is Angola's flagship deep-water crude — a high-quality sweet light grade."
  },
  {
    id: "KZ",
    country: "Kazakhstan",
    flag: "🇰🇿",
    grade: "KEBCO",
    basePrice: 76.90,
    production: 1.9,
    reserves: 30.0,
    org: "OPEC+",
    lat: 48.0, lng: 68.0,
    color: "#06b6d4",
    description: "Kazakhstan Export Blend (KEBCO) is a medium sour crude routed through the CPC pipeline to Novorossiysk."
  },
  {
    id: "BR",
    country: "Brazil",
    flag: "🇧🇷",
    grade: "Tupi (BM-S-11)",
    basePrice: 81.10,
    production: 3.4,
    reserves: 12.7,
    org: "Non-OPEC",
    lat: -14.2, lng: -51.9,
    color: "#34d399",
    description: "Brazil's pre-salt Tupi field produces a medium-light crude from ultra-deep Atlantic waters."
  },
  {
    id: "QA",
    country: "Qatar",
    flag: "🇶🇦",
    grade: "Qatar Marine",
    basePrice: 82.00,
    production: 1.8,
    reserves: 25.2,
    org: "Non-OPEC",
    lat: 25.4, lng: 51.2,
    color: "#fb923c",
    description: "Qatar Marine is a medium sour crude; Qatar is more focused on LNG but remains a significant crude exporter."
  },
  {
    id: "GQ",
    country: "Equatorial Guinea",
    flag: "🇬🇶",
    grade: "Zafiro",
    basePrice: 83.60,
    production: 0.08,
    reserves: 1.1,
    org: "OPEC",
    lat: 1.7, lng: 10.3,
    color: "#c084fc",
    description: "Zafiro is a premium sweet crude from Equatorial Guinea's offshore fields."
  }
];

// GeoJSON ISO codes mapped to our country IDs
const ISO_TO_ID = {
  "SAU": "SA", "RUS": "RU", "USA": "US", "IRQ": "IQ", "ARE": "AE",
  "KWT": "KW", "IRN": "IR", "VEN": "VE", "NGA": "NG", "LBY": "LY",
  "CAN": "CA", "NOR": "NO", "MEX": "MX", "AGO": "AO", "KAZ": "KZ",
  "BRA": "BR", "QAT": "QA", "GNQ": "GQ"
};

// Brent and WTI base prices
const BENCHMARK = {
  brent: { price: 83.75, base: 83.75 },
  wti:   { price: 79.85, base: 79.85 }
};
