export interface ProductImageView {
  url: string;
  label: string;
  sub: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  price6oz: number; // Tier 1 / Base price in INR
  price12oz: number; // Tier 2 / Pro price in INR
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  views?: ProductImageView[];
  accentColor: string;
  notes: string;
  category: string;
  roastLevel: string; // Hardware tier / classification
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  rating: number;
  reviews: number;
  inStock: boolean;
  variants: string[];
}

export const products: Product[] = [
  {
    id: 1,
    slug: "ear-ultra",
    name: "APOCALYPSE EAR (ULTRA)",
    shortName: "EAR (ULTRA)",
    tagline: "GLYPH WIRELESS AUDIO // ANC",
    price6oz: 11999.0,
    price12oz: 14999.0,
    price: 11999.0,
    originalPrice: 16999.0,
    image: "/hardware/audio-headphone-front.png",
    images: [
      "/hardware/audio-headphone-front.png",
      "/hardware/audio-headphone-side.png",
    ],
    views: [
      { url: "/hardware/audio-headphone-front.png", label: "FRONT VIEW", sub: "Graphene Dynamic Drivers" },
      { url: "/hardware/audio-headphone-side.png", label: "SIDE PROFILE", sub: "Machined Exoskeleton" },
    ],
    accentColor: "#06B6D4", // Cyan
    notes: "45DB ANC • 38HR BATTERY • LDAC HI-RES",
    category: "AUDIO",
    roastLevel: "Ultra-Low Latency Audio",
    description:
      "Engineered in our Pune cleanroom with a transparent acoustic chamber and tactical glowing glyph status indicators. Custom 11.6mm graphene dynamic drivers with mil-spec active noise cancellation up to 45dB. Zero acoustic distortion.",
    features: [
      "Transparent Polycarbonate Shell",
      "Glyph Light Pulse Matrix",
      "Triple Microphones with AI Noise Cancel",
      "IP54 Sweat & Dust Resistant Enclosure",
    ],
    specs: [
      { label: "Driver Size", value: "11.6mm Custom Graphene" },
      { label: "Frequency Response", value: "10Hz - 40,000Hz" },
      { label: "Battery Life", value: "38 Hours with Case" },
      { label: "Codec Support", value: "LDAC, AAC, SBC, LHDC 5.0" },
    ],
    rating: 4.95,
    reviews: 582,
    inStock: true,
    variants: ["Matte Black Stealth", "Transparent Glyph", "Cyberpunk Orange"],
  },
  {
    id: 2,
    slug: "mech-65-he",
    name: "APOCALYPSE MECH 65 (HE)",
    shortName: "MECH 65 HE",
    tagline: "MAGNETIC HALL EFFECT MATRIX",
    price6oz: 15999.0,
    price12oz: 19999.0,
    price: 15999.0,
    originalPrice: 22499.0,
    image: "/hardware/keyboard-top.png",
    images: [
      "/hardware/keyboard-top.png",
      "/hardware/keyboard-isometric.png",
    ],
    views: [
      { url: "/hardware/keyboard-top.png", label: "VIEW 01 // TOP", sub: "Hall Effect Magnetic Matrix" },
      { url: "/hardware/keyboard-isometric.png", label: "VIEW 02 // ANGLE", sub: "CNC Aluminum Unibody" },
    ],
    accentColor: "#EF4444", // Red
    notes: "0.1MM RAPID TRIGGER • 8000HZ • CNC CHASSIS",
    category: "KEYBOARDS",
    roastLevel: "Hall Effect Magnetic",
    description:
      "Built in Pune for esports champions and precision programmers. Ultra-responsive Hall Effect magnetic switches with dynamic rapid trigger adjustable down to 0.1mm. Gasket mounted in a unibody CNC aluminum exoskeleton.",
    features: [
      "Magnetic Hall Effect Switches",
      "8000Hz Ultra Polling Rate",
      "Hot-Swappable Switch Sockets",
      "CNC 6063 Aluminum Unibody Bumper",
    ],
    specs: [
      { label: "Actuation Range", value: "0.1mm to 4.0mm (40 Steps)" },
      { label: "Polling Rate", value: "8000Hz / 0.125ms Latency" },
      { label: "Plate Mount", value: "PORON Gasket Acoustic System" },
      { label: "Keycaps", value: "Double-Shot PBT Cherry Profile" },
    ],
    rating: 4.98,
    reviews: 740,
    inStock: true,
    variants: ["Linear Magnetic HE", "Tactile Magnetic HE", "Clicky Tactile HE"],
  },
  {
    id: 3,
    slug: "mouse-8k",
    name: "APOCALYPSE MOUSE (8K)",
    shortName: "CYBER MOUSE 8K",
    tagline: "MAGNESIUM SKELETON // 49G",
    price6oz: 8999.0,
    price12oz: 11999.0,
    price: 8999.0,
    originalPrice: 13499.0,
    image: "/hardware/mouse-top.png",
    images: [
      "/hardware/mouse-top.png",
      "/hardware/mouse-side.png",
    ],
    views: [
      { url: "/hardware/mouse-top.png", label: "TOP VIEW", sub: "49g Magnesium Honeycomb" },
      { url: "/hardware/mouse-side.png", label: "SIDE PROFILE", sub: "Optical Micro-Switches" },
    ],
    accentColor: "#8B5CF6", // Purple
    notes: "49G SKELETON • PAW3395 • 26000 DPI",
    category: "PERIPHERALS",
    roastLevel: "Ultra-Light Magnesium",
    description:
      "Open-architecture magnesium alloy exoskeleton weighing just 49 grams. PixArt PAW3395 optical sensor with 26,000 DPI, 650 IPS tracking, and an 8000Hz wireless polling dongle for instantaneous cursor tracking.",
    features: [
      "49g Magnesium Alloy Exoskeleton",
      "PixArt PAW3395 26K Optical Sensor",
      "8000Hz Hyper-Polling Receiver",
      "100M Click Optical Micro-Switches",
    ],
    specs: [
      { label: "Weight", value: "49g (+/- 1g)" },
      { label: "Sensor", value: "PixArt PAW3395 (26,000 DPI)" },
      { label: "Battery Life", value: "90 Hours Continuous @ 1000Hz" },
      { label: "Skates", value: "100% Virgin Grade PTFE Glides" },
    ],
    rating: 4.92,
    reviews: 412,
    inStock: true,
    variants: ["Ghost Transparent", "Stealth Carbon", "Hazard Orange"],
  },
  {
    id: 4,
    slug: "power-140w",
    name: "APOCALYPSE POWER (140W)",
    shortName: "GAN 140W MATRIX",
    tagline: "TACTICAL FAST CHARGE MATRIX",
    price6oz: 5999.0,
    price12oz: 7999.0,
    price: 5999.0,
    originalPrice: 8999.0,
    image: "/hardware/power-screen.png",
    images: [
      "/hardware/power-screen.png",
      "/hardware/power-ports.png",
    ],
    views: [
      { url: "/hardware/power-screen.png", label: "VIEW 01 // OLED DISPLAY", sub: "Live Wattage & Thermal Telemetry" },
      { url: "/hardware/power-ports.png", label: "VIEW 02 // FAST PORTS", sub: "3x USB-C + 1x USB-A PD 3.1" },
    ],
    accentColor: "#EAB308", // Yellow
    notes: "140W GAN III • 3X USB-C • OLED STAT SCREEN",
    category: "POWER",
    roastLevel: "GaN III High Density",
    description:
      "A translucent high-density power brick packed with Gallium Nitride III semiconductors. Features an integrated live OLED micro-display showing per-port voltage, amperage, wattage, and thermal monitoring in real-time.",
    features: [
      "140W Power Delivery 3.1",
      "Live OLED Power Status Telemetry",
      "3x USB-C + 1x USB-A Simultaneous Fast Charge",
      "Aerospace Thermal Dissipation Heatsink",
    ],
    specs: [
      { label: "Max Output", value: "140W Single Port PD 3.1" },
      { label: "Technology", value: "Navitas GaNFast III" },
      { label: "Safety Protections", value: "Over-voltage, OCP, OTP, Short Circuit" },
      { label: "Display", value: "0.96-inch Monochrome OLED" },
    ],
    rating: 4.89,
    reviews: 326,
    inStock: true,
    variants: ["Smoke Transparent", "Frost White", "Matte Obsidian"],
  },
  {
    id: 5,
    slug: "monitor-oled",
    name: "APOCALYPSE MONITOR (OLED)",
    shortName: "DISPLAY 27 OLED",
    tagline: "240HZ 0.03MS QUANTUM PANEL",
    price6oz: 64999.0,
    price12oz: 79999.0,
    price: 64999.0,
    originalPrice: 89999.0,
    image: "/tech-monitor-front.png",
    images: [
      "/tech-monitor-front.png",
      "/tech-monitor-back.png",
    ],
    views: [
      { url: "/tech-monitor-front.png", label: "FRONT VIEW", sub: "240Hz 4K QD-OLED Panel" },
      { url: "/tech-monitor-back.png", label: "REAR VIEW", sub: "Glyph Exoskeleton & Ports" },
    ],
    accentColor: "#10B981", // Green
    notes: "4K 240HZ • 0.03MS • 99% DCI-P3",
    category: "DISPLAYS",
    roastLevel: "Quantum Dot OLED",
    description:
      "True 10-bit Quantum Dot OLED panel with instantaneous 0.03ms pixel response time and 240Hz refresh rate. Backed by custom passive graphene cooling and a rear glyph ambient lighting matrix.",
    features: [
      "QD-OLED 4K Ultra-HD Resolution",
      "240Hz Pure Motion Gaming",
      "0.03ms (GtG) Pixel Response Time",
      "Glyph Ambient Screen Sync Backlight",
    ],
    specs: [
      { label: "Screen Size", value: '27" / 32" QD-OLED' },
      { label: "Contrast Ratio", value: "1,500,000:1 (Infinite Black)" },
      { label: "HDR Peak Brightness", value: "1000 Nits (HDR10+ / Dolby Vision)" },
      { label: "Ports", value: "2x DP 2.1, 2x HDMI 2.1, 1x USB-C 90W PD" },
    ],
    rating: 4.96,
    reviews: 289,
    inStock: true,
    variants: ["27-Inch 240Hz", "32-Inch 240Hz 4K", "Reinforced Heavy Stand"],
  },
  {
    id: 6,
    slug: "dac-pro",
    name: "APOCALYPSE DAC (PRO)",
    shortName: "DAC / AMP MATRIX",
    tagline: "BALANCED HI-FI TUBE EMULATOR",
    price6oz: 17999.0,
    price12oz: 22999.0,
    price: 17999.0,
    originalPrice: 25999.0,
    image: "/tech-dac-pro.png",
    accentColor: "#EC4899", // Pink
    notes: "ESS SABRE 9038 • 32-BIT 768KHZ • 4.4MM BAL",
    category: "AUDIO",
    roastLevel: "Audiophile Grade DSP",
    description:
      "CNC milled from a solid billet of 6061 aircraft aluminum in Pune. Dual ESS Sabre ES9038PRO flagship DAC chips with a transparent top window revealing illuminated triode vacuum tubes with analog warmth simulation.",
    features: [
      "Dual ESS Sabre ES9038PRO Flagship DACs",
      "True Balanced 4.4mm Pentaconn Output",
      "Tactile 64-Step Resistance Volume Wheel",
      "Native DSD512 & 32-bit/768kHz PCM Playback",
    ],
    specs: [
      { label: "SNR / Dynamic Range", value: "132dB / 0.0001% THD+N" },
      { label: "Output Power", value: "4000mW @ 32 Ohms Balanced" },
      { label: "Inputs", value: "USB-C XMOS XU316, Optical, Coaxial, Bluetooth 5.3" },
      { label: "Outputs", value: "4.4mm Balanced, 6.35mm Single-Ended, XLR Pre" },
    ],
    rating: 4.94,
    reviews: 198,
    inStock: true,
    variants: ["CNC Anodized Black", "Machined Raw Silver", "Industrial Orange"],
  },
  {
    id: 7,
    slug: "cam-4k",
    name: "APOCALYPSE CAM (4K)",
    shortName: "STUDIO CAM 4K",
    tagline: "AI BROADCAST OPTICS // 60FPS",
    price6oz: 9999.0,
    price12oz: 13499.0,
    price: 9999.0,
    originalPrice: 14999.0,
    image: "/hardware/cam-front.png",
    images: [
      "/hardware/cam-front.png",
      "/hardware/cam-isometric.png",
    ],
    views: [
      { url: "/hardware/cam-front.png", label: "VIEW 01 // FRONT", sub: "Sony STARVIS 2 4K Glass" },
      { url: "/hardware/cam-isometric.png", label: "VIEW 02 // ANGLE", sub: "Articulated Clamp Mount" },
    ],
    accentColor: "#E06D2D", // Orange
    notes: "SONY STARVIS 2 • 4K 60FPS • AI TRACKING",
    category: "PERIPHERALS",
    roastLevel: "Broadcast Grade Optics",
    description:
      "1/1.8-inch Sony Starvis 2 ultra-low-light image sensor delivering crisp 4K 60FPS video with zero digital grain. Includes a physical mechanical sliding privacy shutter for guaranteed hardware-level privacy.",
    features: [
      "Sony STARVIS 2 4K Sensor",
      "Real-Time AI Facial Subject Tracking",
      "Mechanical Physical Privacy Shutter",
      "Dual Stereo Beamforming Microphones",
    ],
    specs: [
      { label: "Resolution", value: "4K (3840x2160) @ 60FPS" },
      { label: "Lens Aperture", value: "f/1.8 Large Aperture Prime Glass" },
      { label: "Field of View", value: "90° / 78° / 65° Selectable FOV" },
      { label: "Mounting", value: "1/4\" Tripod Thread + Magnetic Monitor Claw" },
    ],
    rating: 4.87,
    reviews: 215,
    inStock: true,
    variants: ["Matte Tactical Black", "Transparent Lens Core"],
  },
  {
    id: 8,
    slug: "deskpad-ballistic",
    name: "APOCALYPSE DESK PAD (BALLISTIC)",
    shortName: "BALLISTIC DESK PAD",
    tagline: "BALLISTIC CORDURA // 900X400",
    price6oz: 3499.0,
    price12oz: 4999.0,
    price: 3499.0,
    originalPrice: 5499.0,
    image: "/hardware/deskpad-top.png",
    images: [
      "/hardware/deskpad-top.png",
      "/hardware/deskpad-base.png",
    ],
    views: [
      { url: "/hardware/deskpad-top.png", label: "VIEW 01 // TOP", sub: "Cordura 500D Precision Weave" },
      { url: "/hardware/deskpad-base.png", label: "VIEW 02 // BASE", sub: "4mm Vulcanized Grip Base" },
    ],
    accentColor: "#38BDF8", // Light Blue
    notes: "CORDURA 500D • HYDROPHOBIC • STITCHED EDGE",
    category: "PERIPHERALS",
    roastLevel: "Mil-Spec Ballistic Fabric",
    description:
      "Heavyweight Cordura 500D ballistic weave surface that repels liquids, scratches, and friction. Reinforced micro-stitched subterranean edges and heavy anti-slip textured natural rubber base.",
    features: [
      "Genuine Cordura 500D Ballistic Weave",
      "Hydrophobic Nanotech Liquid Shield",
      "Subterranean Anti-Fray Stitched Border",
      "4mm Dense Natural Rubber Shock Base",
    ],
    specs: [
      { label: "Dimensions", value: "900mm x 400mm x 4mm" },
      { label: "Material", value: "Cordura 500D + Natural Vulcanized Rubber" },
      { label: "Surface Type", value: "Hybrid Precision Speed / Control" },
      { label: "Cleaning", value: "Machine Washable / Wipe Clean" },
    ],
    rating: 4.91,
    reviews: 630,
    inStock: true,
    variants: ["Apocalypse Circuit Blueprint", "Stealth Monolith Black", "Hazard Stripes"],
  },
];

export const categories = [
  "ALL",
  "AUDIO",
  "KEYBOARDS",
  "PERIPHERALS",
  "POWER",
  "DISPLAYS",
];

export const testimonials = [
  {
    id: 1,
    quote: "Replaced my entire audio setup with the Apocalypse Ear Ultra and DAC. The transparent industrial design looks like it fell out of 2049, and the 0.1ms latency is unbeatable.",
    author: "FRANK A. // LEAD HARDWARE ENGINEER",
    verified: true,
  },
  {
    id: 2,
    quote: "I visited their Pune makerspace in Hinjawadi and tested the Mech 65 HE in person. The magnetic rapid trigger completely changed my competitive tracking in FPS titles.",
    author: "KAYLEE S.R. // ESPORTS PRO",
    verified: true,
  },
  {
    id: 3,
    quote: "The exposed transparent glyph aesthetics paired with rugged mil-spec unibody build quality is something nobody else in the tech industry is doing right now.",
    author: "DEVON K. // CREATIVE DIRECTOR",
    verified: true,
  },
  {
    id: 4,
    quote: "Small-batch precision assembled in Pune, India. No corporate bloatware, zero planned obsolescence, right-to-repair friendly. The end of bad tech.",
    author: "BARBARA M. // SYSTEMS ARCHITECT",
    verified: true,
  },
];

export const marqueeItems = [
  "SMALL-BATCH HARDWARE",
  "MIL-SPEC GRADE 810H",
  "TRANSPARENT GLYPH ARCHITECTURE",
  "CRAFTED IN PUNE, INDIA",
  "ZERO PLANNED OBSOLESCENCE",
  "THE END OF BAD TECH",
  "FREE SHIPPING ACROSS INDIA ₹1,999+",
  "★★★★★ 4.9 RATED",
  "HOT-SWAP ARCHITECTURE",
  "RIGHT TO REPAIR",
];
