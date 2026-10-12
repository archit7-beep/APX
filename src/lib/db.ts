import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

export interface UserAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "user" | "admin";
  phone: string;
  shippingAddress: UserAddress;
  memberSince: string;
  loyaltyTier: "RECRUIT" | "OPERATIVE" | "ELITE ARCHITECT";
  points: number;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  variant: string;
  image?: string;
  serialNumber: string;
}

export interface OrderTimelineStep {
  step: string;
  date: string;
  completed: boolean;
  description: string;
}

export interface Order {
  id: string;
  userId: string;
  createdAt: string;
  status: "PROCESSING" | "ASSEMBLY & SMT QA" | "DISPATCHED" | "IN TRANSIT" | "DELIVERED";
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  dispatchLocation: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  shippingAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
  };
  paymentMethod: string;
  paymentStatus: "PAID" | "PENDING";
  timeline: OrderTimelineStep[];
  customerEmail?: string;
  wooCommerceOrderId?: number;
  wooCommerceStatus?: string;
  wooCommerceSyncedAt?: string;
}

interface DatabaseSchema {
  users: User[];
  orders: Order[];
}

const DB_FILE = path.join(process.cwd(), "data", "db.json");

// Ensure data directory exists
function ensureDataDir() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Initial seed data with demo account and orders
function getInitialData(): DatabaseSchema {
  const defaultSalt = bcrypt.genSaltSync(10);
  const demoPasswordHash = bcrypt.hashSync("apocalypse123", defaultSalt);
  const architPasswordHash = bcrypt.hashSync("archit2026", defaultSalt);

  const demoUser: User = {
    id: "usr_demo_01",
    name: "Aarav Deshmukh",
    email: "aarav@apocalypse.in",
    passwordHash: demoPasswordHash,
    role: "user",
    phone: "+91 98234 11099",
    shippingAddress: {
      street: "Plot 42, Hinjawadi Phase 2, IT Park Road",
      city: "Pune",
      state: "Maharashtra",
      postalCode: "411057",
      country: "India",
    },
    memberSince: "NOV 2025",
    loyaltyTier: "OPERATIVE",
    points: 1450,
  };

  const architUser: User = {
    id: "usr_archit_01",
    name: "Archit Sali",
    email: "archit@apocalypse.in",
    passwordHash: architPasswordHash,
    role: "admin",
    phone: "+91 99220 88310",
    shippingAddress: {
      street: "14 Lane 5, Koregaon Park Acoustic Lab",
      city: "Pune",
      state: "Maharashtra",
      postalCode: "411001",
      country: "India",
    },
    memberSince: "JAN 2024",
    loyaltyTier: "ELITE ARCHITECT",
    points: 9800,
  };

  const demoOrders: Order[] = [
    {
      id: "APX-88219-IN",
      userId: "usr_demo_01",
      createdAt: "2026-03-28T10:30:00Z",
      status: "IN TRANSIT",
      trackingNumber: "BLUEDART-9921473921",
      carrier: "BlueDart Express (Tactical Air)",
      estimatedDelivery: "TOMORROW BY 18:00 IST",
      dispatchLocation: "Hinjawadi Cleanroom Lab 01, Pune, MH",
      items: [
        {
          id: 1,
          name: "APOCALYPSE EAR (ULTRA)",
          price: 11999,
          quantity: 1,
          variant: "Transparent Glyph",
          serialNumber: "SN-EAR-2026-0941A",
        },
        {
          id: 2,
          name: "MECH 65 (HE) KEYBOARD",
          price: 15999,
          quantity: 1,
          variant: "Hall Effect Magnetic",
          serialNumber: "SN-M65-2026-8812K",
        },
      ],
      subtotal: 27998,
      shippingFee: 0,
      discount: 1000,
      total: 26998,
      shippingAddress: {
        name: "Aarav Deshmukh",
        phone: "+91 98234 11099",
        street: "Plot 42, Hinjawadi Phase 2, IT Park Road",
        city: "Pune",
        state: "Maharashtra",
        postalCode: "411057",
      },
      paymentMethod: "UPI / Razorpay (Instant)",
      paymentStatus: "PAID",
      timeline: [
        {
          step: "TELEMETRY DISPATCH ORDER RECEIVED",
          date: "MAR 28, 10:30 AM",
          completed: true,
          description: "Order payload validated and sent to Hinjawadi Cleanroom Lab.",
        },
        {
          step: "CLEANROOM SMT ASSEMBLY & QA",
          date: "MAR 28, 02:15 PM",
          completed: true,
          description: "Acoustic frequency response and magnetic switch debouncing verified.",
        },
        {
          step: "TACTICAL PACKAGING & BLUE DART AIRWAY",
          date: "MAR 29, 09:00 AM",
          completed: true,
          description: "Sealed in ESD anti-static military pouch. Dispatched via Air Freight.",
        },
        {
          step: "FINAL DELIVERY TO RECIPIENT",
          date: "EST. MAR 31, 06:00 PM",
          completed: false,
          description: "Out for courier dispatch to Hinjawadi address.",
        },
      ],
    },
    {
      id: "APX-64012-IN",
      userId: "usr_demo_01",
      createdAt: "2026-02-14T14:20:00Z",
      status: "DELIVERED",
      trackingNumber: "DELHIVERY-7740192831",
      carrier: "Delhivery Tactical Surface",
      estimatedDelivery: "DELIVERED ON FEB 17, 2026",
      dispatchLocation: "Koregaon Park Acoustic Bench, Pune, MH",
      items: [
        {
          id: 3,
          name: "ZERO-G ULTRALIGHT MOUSE",
          price: 8999,
          quantity: 1,
          variant: "Matte Black Stealth (49g)",
          serialNumber: "SN-ZG-2026-3391",
        },
      ],
      subtotal: 8999,
      shippingFee: 0,
      discount: 0,
      total: 8999,
      shippingAddress: {
        name: "Aarav Deshmukh",
        phone: "+91 98234 11099",
        street: "Plot 42, Hinjawadi Phase 2, IT Park Road",
        city: "Pune",
        state: "Maharashtra",
        postalCode: "411057",
      },
      paymentMethod: "Credit Card (Encrypted)",
      paymentStatus: "PAID",
      timeline: [
        {
          step: "ORDER PLACED",
          date: "FEB 14, 02:20 PM",
          completed: true,
          description: "Order confirmed.",
        },
        {
          step: "SENSOR CALIBRATION",
          date: "FEB 15, 11:00 AM",
          completed: true,
          description: "PAW3395 30K optical sensor calibrated to 0.001mm tracking precision.",
        },
        {
          step: "DISPATCHED",
          date: "FEB 15, 05:40 PM",
          completed: true,
          description: "Dispatched from Pune Hub.",
        },
        {
          step: "DELIVERED",
          date: "FEB 17, 01:15 PM",
          completed: true,
          description: "Delivered & signed by Aarav Deshmukh.",
        },
      ],
    },
  ];

  return {
    users: [demoUser, architUser],
    orders: demoOrders,
  };
}

export function readDb(): DatabaseSchema {
  ensureDataDir();
  if (!fs.existsSync(DB_FILE)) {
    const initial = getInitialData();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw) as DatabaseSchema;
  } catch (err) {
    console.error("Error reading database file, resetting to initial:", err);
    const initial = getInitialData();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

export function writeDb(data: DatabaseSchema): void {
  ensureDataDir();
  const tempFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tempFile, DB_FILE);
}
