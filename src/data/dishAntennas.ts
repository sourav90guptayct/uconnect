import dishAntenna from "@/assets/dish-antenna-connectlh.png.asset.json";

export interface DishAntenna {
  model: string;
  path: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
  datasheet: string;
  title: string;
  metaDescription: string;
  frequency: string;
  gain: string;
  protection: string;
  specs: string[];
  electrical: [string, string][];
  mechanical: [string, string][];
  environmental: [string, string][];
  qrCode: {
    svg: string;
    png: string;
  };
  installationVideo?: string;
  packingList?: string[];
}

const sharedEnvironmental: [string, string][] = [
  ["Temperature range", "−35°C to +65°C"],
  ["Wind survival", "200 km/h"],
  ["Humidity", "95%, non-condensing"],
  ["Ingress protection", "IP65"],
];

const mountingRows = (weight: string): [string, string][] => [
  ["Reflector", "Aluminium alloy, powder coated"],
  ["Gross weight", weight],
  ["Mounting bracket", "Galvanised steel"],
  ["Mounting hardware", "Stainless steel"],
  ["Mounting", "Pole, 90–120 mm diameter"],
  ["Adjustment", "H-plane ±180° / V-plane ±15°"],
];

const electricalRows = (
  gain: string,
  beamwidth: string,
  frontToBack: string,
  crossPol: string,
): [string, string][] => [
  ["Frequency", "4900–5900 MHz"],
  ["Gain", gain],
  ["VSWR (maximum)", "1.5:1"],
  ["H-plane beamwidth", beamwidth],
  ["E-plane beamwidth", beamwidth],
  ["Polarisation", "Linear vertical & horizontal"],
  ["Port-to-port isolation", "> 30 dB"],
  ["Maximum power input", "50 W"],
  ["Impedance", "50 Ω"],
  ["Front-to-back ratio", frontToBack],
  ["Cross-polarisation", crossPol],
  ["Connectors", "2 × N-type female"],
];

// All three dish antennas share one box QR code for now, pointing at the
// ConnectLH™ dish antenna listing. Model-specific codes can be restored later.
export const dishAntennaQrTargetUrl = "https://uconnecttech.com/products?category=antennas";

const sharedQrCode = {
  svg: "/qr/connectlh-dish-antenna.svg",
  png: "/qr/connectlh-dish-antenna.png",
};

// Sources: the corresponding official PDFs in public/datasheets.
export const dishAntennas: DishAntenna[] = [
  {
    model: "29CLH4959",
    path: "/products/29clh4959",
    name: "29CLH4959 — 29dBi 2×2 MIMO Dish Antenna",
    subtitle: "29 dBi 2×2 MIMO dish antenna",
    image: dishAntenna.url,
    description: "ConnectLH™ 29 dBi dual-polarisation dish antenna for 4.9–5.9 GHz point-to-point wireless networks, with linear vertical and horizontal polarisation and two N-type female connectors.",
    datasheet: "/datasheets/29CLH4959-datasheet.pdf",
    title: "ConnectLH™ 29CLH4959 | 29 dBi MIMO Dish Antenna | uConnect",
    metaDescription: "Explore the ConnectLH™ 29CLH4959 29 dBi 2×2 MIMO dish antenna for 4.9–5.9 GHz. View specifications, download the datasheet and enquire with uConnect sales.",
    frequency: "4.9–5.9 GHz",
    gain: "29 ±1 dBi",
    protection: "IP65",
    specs: [
      "Gain: 29 ±1 dBi | Beamwidth: 6° ±0.5",
      "VSWR ≤ 1.5:1 | Port Isolation > 30 dB",
      "Front-to-Back > 30 dB | Cross Pol > 30 dB",
      "IP65 rated | Wind survival 200 km/h",
      "Weight: 5 ±0.5 kg | Pole mount 90–120 mm",
      "Connector: 2× N(F) | Aluminum reflector, powder coated",
    ],
    electrical: electricalRows("29 ±1 dBi", "6° ±0.5°", "> 30 dB", "> 30 dB"),
    mechanical: [["Dish diameter", "650 ±10 mm (2 ft)"], ...mountingRows("5 ±0.5 kg")],
    environmental: sharedEnvironmental,
    qrCode: sharedQrCode,
  },
  {
    model: "32CLH4959",
    path: "/products/32clh4959",
    name: "32CLH4959 — 32dBi 2×2 MIMO Dish Antenna",
    subtitle: "32 dBi 2×2 MIMO dish antenna",
    image: dishAntenna.url,
    description: "ConnectLH™ 32 dBi dual-polarisation dish antenna for 4.9–5.9 GHz point-to-point wireless backhaul, with a 3 ft reflector and two N-type female connectors.",
    datasheet: "/datasheets/32CLH4959-datasheet.pdf",
    title: "ConnectLH™ 32CLH4959 | 32 dBi MIMO Dish Antenna | uConnect",
    metaDescription: "Explore the ConnectLH™ 32CLH4959 32 dBi 2×2 MIMO dish antenna for 4.9–5.9 GHz. View specifications, download the datasheet and enquire with uConnect sales.",
    frequency: "4.9–5.9 GHz",
    gain: "32 ±1 dBi",
    protection: "IP65",
    specs: [
      "Gain: 32 ±1 dBi | Beamwidth: 4° ±0.5",
      "VSWR ≤ 1.5:1 | Port Isolation > 30 dB",
      "Front-to-Back > 34 dB | Cross Pol > 30 dB",
      "IP65 rated | Wind survival 200 km/h",
      "Weight: 10 ±1 kg | Pole mount 90–120 mm",
      "Connector: 2× N(F) | Aluminum alloy reflector, powder coated",
    ],
    electrical: electricalRows("32 ±1 dBi", "4° ±0.5°", "> 34 dB", "> 30 dB"),
    mechanical: [["Dish diameter", "950 ±10 mm (3 ft)"], ...mountingRows("10 ±1 kg")],
    environmental: sharedEnvironmental,
    qrCode: sharedQrCode,
  },
  {
    model: "34CLH4959",
    path: "/products/34clh4959",
    name: "34CLH4959 — 34dBi 2×2 MIMO Dish Antenna",
    subtitle: "34 dBi 2×2 MIMO dish antenna",
    image: dishAntenna.url,
    description: "ConnectLH™ 34 dBi dual-polarisation dish antenna for 4.9–5.9 GHz long-haul point-to-point wireless links, with a 4 ft reflector and two N-type female connectors.",
    datasheet: "/datasheets/34CLH4959-datasheet.pdf",
    title: "ConnectLH™ 34CLH4959 | 34 dBi MIMO Dish Antenna | uConnect",
    metaDescription: "Explore the ConnectLH™ 34CLH4959 34 dBi 2×2 MIMO dish antenna for 4.9–5.9 GHz. View specifications, download the datasheet and enquire with uConnect sales.",
    frequency: "4.9–5.9 GHz",
    gain: "34 ±1 dBi",
    protection: "IP65",
    specs: [
      "Gain: 34 ±1 dBi | Beamwidth: 3° ±0.25",
      "VSWR ≤ 1.5:1 | Port Isolation > 30 dB",
      "Front-to-Back > 36 dB | Cross Pol > 28 dB",
      "IP65 rated | Wind survival 200 km/h",
      "Weight: 12 ±1 kg | Pole mount 90–120 mm",
      "Connector: 2× N(F) | Aluminum alloy reflector, powder coated",
    ],
    electrical: electricalRows("34 ±1 dBi", "3° ±0.25°", "> 36 dB", "> 28 dB"),
    mechanical: [["Dish diameter", "1200 ±10 mm (4 ft)"], ...mountingRows("12 ±1 kg")],
    environmental: sharedEnvironmental,
    qrCode: sharedQrCode,
  },
];

export const dishAntennaEnquiry = (product: Pick<DishAntenna, "model" | "subtitle">, subjectPrefix = "Sales enquiry") =>
  `mailto:reachus@youconnecttech.com?subject=${encodeURIComponent(`${subjectPrefix} — ConnectLH ${product.model} antenna`)}&body=${encodeURIComponent(`Hello uConnect team,\n\nPlease assist with the ConnectLH ${product.model} ${product.subtitle}.\n\nQuantity: \nCountry / Region: \nProject or support requirements: \nRequired delivery date: \n\nThank you.`)}`;

export const dishAntennaPageUrl = (product: Pick<DishAntenna, "path">) => `https://uconnecttech.com${product.path}`;
