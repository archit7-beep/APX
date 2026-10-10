export interface ProductReview {
  id: number;
  productId: number;
  rating: number;
  title: string;
  comment: string;
  author: string;
  location: string;
  date: string;
  verified: boolean;
  tierUsed: string;
}

export const productReviewsData: Record<number, ProductReview[]> = {
  // 1. APOCALYPSE EAR (ULTRA)
  1: [
    {
      id: 101,
      productId: 1,
      rating: 5,
      title: "Silent ANC & Zero Distortion with LDAC",
      comment:
        "The 45dB active noise cancellation completely cuts out office AC hum and flight cabin noise without that pressurised ear-suck feeling. LDAC streaming from my DAC setup produces razor-sharp highs and deep, articulate sub-bass. The transparent casing with glowing glyph pulses turns heads everywhere in Pune.",
      author: "Aakash Kulkarni",
      location: "Pune, MH",
      date: "FEB 14, 2026",
      verified: true,
      tierUsed: "Transparent Glyph (Pro)",
    },
    {
      id: 102,
      productId: 1,
      rating: 5,
      title: "Audio latency is nonexistent in competitive gaming",
      comment:
        "Switched from bulky over-ear cans to the Ear Ultra for Valorant scrims. The 11.6mm graphene driver separation lets me pinpoint enemy footsteps and defuse sounds through walls. Battery easily lasts 7 hours on a single charge with ANC on.",
      author: "Varun Shenoy",
      location: "Bengaluru, KA",
      date: "JAN 28, 2026",
      verified: true,
      tierUsed: "Matte Black Stealth",
    },
    {
      id: 103,
      productId: 1,
      rating: 5,
      title: "Mic quality during calls is pure studio grade",
      comment:
        "Triple AI beamforming mics isolate my voice even while riding in auto-rickshaws through Pune traffic. Build quality feels mil-spec tough and the magnetic snapping case has an addictive tactile click.",
      author: "Pooja Deshmukh",
      location: "Mumbai, MH",
      date: "JAN 12, 2026",
      verified: true,
      tierUsed: "Transparent Glyph",
    },
    {
      id: 104,
      productId: 1,
      rating: 5,
      title: "No other audio hardware comes close in this price bracket",
      comment:
        "The exposed transparent hardware aesthetic combined with real audiophile acoustics makes these an easy 10/10. The companion web telemetry tool allows custom EQ curves stored directly on the onboard EEPROM.",
      author: "Tanmay Joshi",
      location: "Pune, MH",
      date: "DEC 30, 2025",
      verified: true,
      tierUsed: "Cyberpunk Orange (Pro)",
    },
  ],

  // 2. APOCALYPSE MECH 65 (HE)
  2: [
    {
      id: 201,
      productId: 2,
      rating: 5,
      title: "0.1mm Rapid Trigger is an unfair competitive advantage",
      comment:
        "Adjusting rapid trigger down to 0.1mm lets me counter-strafe instantly in CS2. The magnetic Hall Effect switches have zero physical contact wear, so every keystroke registers with zero debounce delay. The unibody CNC aluminum chassis has zero flex and sounds like deep marble thocks.",
      author: "Aditya 'Apex' Patil",
      location: "Pune, MH",
      date: "FEB 18, 2026",
      verified: true,
      tierUsed: "Linear Magnetic HE (Pro)",
    },
    {
      id: 202,
      productId: 2,
      rating: 5,
      title: "8000Hz Polling with instantaneous web configurator",
      comment:
        "No bloatware software needed — everything is configured directly via Chromium web telemetry. Setting individual per-key actuation depths (0.2mm for WASD, 1.5mm for Ultimate key) prevented accidental misclicks completely.",
      author: "Nikhil Shinde",
      location: "Hyderabad, TS",
      date: "FEB 02, 2026",
      verified: true,
      tierUsed: "Tactile Magnetic HE",
    },
    {
      id: 203,
      productId: 2,
      rating: 5,
      title: "Heavyweight gasket mount typing feel",
      comment:
        "I code 10 hours a day in Hinjawadi IT park. The multi-layer PORON gasket dampening eliminates finger fatigue and the double-shot PBT keycaps resist all finger oils. Outstanding engineering.",
      author: "Sneha Ranade",
      location: "Pune, MH",
      date: "JAN 19, 2026",
      verified: true,
      tierUsed: "Clicky Tactile HE (Pro)",
    },
    {
      id: 204,
      productId: 2,
      rating: 5,
      title: "Absolute masterpiece of keyboard engineering",
      comment:
        "Hot-swappable magnetic PCB with red status LEDs and exposed orange anodized backplate. It is by far the highest quality keyboard assembled in India.",
      author: "Karan Johar",
      location: "Delhi, DL",
      date: "DEC 24, 2025",
      verified: true,
      tierUsed: "Linear Magnetic HE",
    },
  ],

  // 3. APOCALYPSE MOUSE (8K)
  3: [
    {
      id: 301,
      productId: 3,
      rating: 5,
      title: "49 Gram Magnesium Skeleton feels like air in the hand",
      comment:
        "The open honeycomb magnesium alloy exoskeleton gives total structural rigidity without a single creak. Pairing 49 grams with the 8000Hz hyper-polling dongle makes micro-adjustments in Apex Legends buttery smooth.",
      author: "Siddharth Rao",
      location: "Pune, MH",
      date: "FEB 20, 2026",
      verified: true,
      tierUsed: "Ghost Transparent (Pro)",
    },
    {
      id: 302,
      productId: 3,
      rating: 5,
      title: "PAW3395 tracking on glass and Cordura is 1:1 flawless",
      comment:
        "Zero sensor spinouts, 26,000 DPI with instantaneous optical switches that will never double click. The virgin grade PTFE skates glide effortlessly across the Apocalypse Ballistic desk pad.",
      author: "Arjun Mehta",
      location: "Mumbai, MH",
      date: "JAN 31, 2026",
      verified: true,
      tierUsed: "Stealth Carbon",
    },
    {
      id: 303,
      productId: 3,
      rating: 5,
      title: "90 Hour battery life even with fast tracking",
      comment:
        "Charged it once when it arrived in Pune and didn't plug it in for two weeks of daily gaming and CAD drafting. USB-C paracord charging cable is ultra flexible.",
      author: "Vikram Gokhale",
      location: "Pune, MH",
      date: "JAN 15, 2026",
      verified: true,
      tierUsed: "Hazard Orange (Pro)",
    },
  ],

  // 4. APOCALYPSE POWER (140W)
  4: [
    {
      id: 401,
      productId: 4,
      rating: 5,
      title: "Real-time OLED display showing live wattage is brilliant",
      comment:
        "I can monitor the exact wattage, voltage, and amperage drawn by my MacBook Pro 16, iPad, and phone simultaneously. The transparent GaN III casing stays remarkably cool even when pushing a continuous 140W PD 3.1 load.",
      author: "Rohan Nair",
      location: "Pune, MH",
      date: "FEB 16, 2026",
      verified: true,
      tierUsed: "Smoke Transparent",
    },
    {
      id: 402,
      productId: 4,
      rating: 5,
      title: "Replaced 4 charging bricks in my travel bag",
      comment:
        "Three USB-C ports plus one USB-A in a form factor smaller than a deck of cards. Navitas GaNFast III semiconductors provide aerospace thermal stability during voltage spikes.",
      author: "Deepak Agrawal",
      location: "Bengaluru, KA",
      date: "JAN 22, 2026",
      verified: true,
      tierUsed: "Frost White (Pro)",
    },
    {
      id: 403,
      productId: 4,
      rating: 5,
      title: "Indestructible reinforced shell with active safety cutoffs",
      comment:
        "Over-voltage and short-circuit protection tested in my electrical lab in Pune. Clean DC output with near-zero ripple voltage. Essential gear for hardware devs.",
      author: "Manish Kothari",
      location: "Pune, MH",
      date: "JAN 05, 2026",
      verified: true,
      tierUsed: "Matte Obsidian",
    },
  ],

  // 5. APOCALYPSE MONITOR (OLED)
  5: [
    {
      id: 501,
      productId: 5,
      rating: 5,
      title: "0.03ms pixel response time ruins all LCD monitors forever",
      comment:
        "The instantaneous QD-OLED pixel transition and 240Hz refresh rate make fast motion completely free of ghosting. Infinite contrast ratio with pure blacks. The rear glyph ambient backlight synchronises dynamically with onscreen explosions.",
      author: "Gaurav Malhotra",
      location: "Pune, MH",
      date: "FEB 12, 2026",
      verified: true,
      tierUsed: "32-Inch 240Hz 4K (Pro)",
    },
    {
      id: 502,
      productId: 5,
      rating: 5,
      title: "Color grading accuracy hits 99% DCI-P3 straight out of box",
      comment:
        "As a colorist in Mumbai, factory hardware calibration delta E < 1.0 is essential. Passive graphene cooling means zero fan noise while editing 4K HDR master files.",
      author: "Ananya Sen",
      location: "Mumbai, MH",
      date: "JAN 25, 2026",
      verified: true,
      tierUsed: "27-Inch 240Hz",
    },
    {
      id: 503,
      productId: 5,
      rating: 5,
      title: "Heavy reinforced stand with single-cable 90W USB-C PD",
      comment:
        "Plugged my laptop into the monitor via one cable: 4K 240Hz video, data hub, and 90W fast charging all running simultaneously through DisplayPort 2.1.",
      author: "Prateek Deshpande",
      location: "Pune, MH",
      date: "JAN 08, 2026",
      verified: true,
      tierUsed: "Reinforced Heavy Stand (Pro)",
    },
  ],

  // 6. APOCALYPSE DAC (PRO)
  6: [
    {
      id: 601,
      productId: 6,
      rating: 5,
      title: "Dual ESS Sabre 9038PRO with genuine analog tube warmth",
      comment:
        "The illuminated triode tube window on the top CNC plate is stunning. The balanced 4.4mm Pentaconn output drives my 300-ohm Sennheiser HD800S effortlessly with zero noise floor (132dB SNR). DSD512 decoding is crystal clear.",
      author: "Cyrus Mistry",
      location: "Pune, MH",
      date: "FEB 19, 2026",
      verified: true,
      tierUsed: "Machined Raw Silver (Pro)",
    },
    {
      id: 602,
      productId: 6,
      rating: 5,
      title: "Stepped resistance volume knob is pure tactile bliss",
      comment:
        "64-step relay volume control gives exact channel matching at whisper-quiet volumes. Built like a solid tank from a single block of Pune-milled 6061 aluminum.",
      author: "Harish Iyer",
      location: "Chennai, TN",
      date: "JAN 27, 2026",
      verified: true,
      tierUsed: "CNC Anodized Black",
    },
    {
      id: 603,
      productId: 6,
      rating: 5,
      title: "XMOS XU316 USB receiver with zero jitter",
      comment:
        "Low jitter femtosecond clocks give an ultra-wide soundstage. Hearing micro-details in high-res orchestral tracks I never knew existed.",
      author: "Sameer Phadke",
      location: "Pune, MH",
      date: "JAN 11, 2026",
      verified: true,
      tierUsed: "Industrial Orange (Pro)",
    },
  ],

  // 7. APOCALYPSE CAM (4K)
  7: [
    {
      id: 701,
      productId: 7,
      rating: 5,
      title: "Sony STARVIS 2 sensor in low light destroys standard webcams",
      comment:
        "Even with just ambient room lighting in my Pune apartment, the image is noise-free, sharp, and perfectly color-balanced at 4K 60FPS. The mechanical physical privacy slider gives 100% peace of mind.",
      author: "Neha Sharma",
      location: "Pune, MH",
      date: "FEB 17, 2026",
      verified: true,
      tierUsed: "Transparent Lens Core (Pro)",
    },
    {
      id: 702,
      productId: 7,
      rating: 5,
      title: "Hardware AI framing follows seamlessly",
      comment:
        "Onboard neural NPU handles subject tracking with zero CPU lag on my workstation. Dual beamforming mics sound as clean as a standalone podcast mic.",
      author: "Abhishek Verma",
      location: "Noida, UP",
      date: "JAN 29, 2026",
      verified: true,
      tierUsed: "Matte Tactical Black",
    },
    {
      id: 703,
      productId: 7,
      rating: 5,
      title: "Heavy magnetic clamp fits thick curved monitors",
      comment:
        "Machined clamp locks solidly onto my curved display without scratching. Also includes a 1/4 inch brass tripod mount for studio desk arms.",
      author: "Sunil Kadam",
      location: "Pune, MH",
      date: "JAN 14, 2026",
      verified: true,
      tierUsed: "Transparent Lens Core",
    },
  ],

  // 8. APOCALYPSE DESK PAD (BALLISTIC)
  8: [
    {
      id: 801,
      productId: 8,
      rating: 5,
      title: "Cordura 500D ballistic weave completely repels coffee & water",
      comment:
        "Spilled hot tea directly on the pad and it beaded up instantly — wiped off with zero stain or moisture penetration. The subterranean micro-stitching sits flush with the surface so it never irritates wrists during long aim sessions.",
      author: "Omkar Jadhav",
      location: "Pune, MH",
      date: "FEB 15, 2026",
      verified: true,
      tierUsed: "Apocalypse Circuit Blueprint (Pro)",
    },
    {
      id: 802,
      productId: 8,
      rating: 5,
      title: "Dense 4mm natural rubber base never slips",
      comment:
        "Heavy natural vulcanised rubber locks onto my wooden desk like glue. Perfect balance of low dynamic friction for fast mouse flicks and stopping power for precise clicks.",
      author: "Rahul Tendulkar",
      location: "Pune, MH",
      date: "JAN 26, 2026",
      verified: true,
      tierUsed: "Stealth Monolith Black",
    },
    {
      id: 803,
      productId: 8,
      rating: 5,
      title: "Massive 900x400mm dimensions fit keyboard, mouse & DAC",
      comment:
        "The printed PCB blueprint graphics look incredibly cyberpunk and have not faded at all after 3 months of daily use.",
      author: "Pranav Dixit",
      location: "Nagpur, MH",
      date: "JAN 04, 2026",
      verified: true,
      tierUsed: "Hazard Stripes (Pro)",
    },
  ],
};
