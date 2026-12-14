<div align="center">
  <img src="./public/apocalypse-tech-badge.png" alt="Apocalypse Tech Labs" width="136" />

  <h1>APOCALYPSE TECH LABS</h1>

  <p>
    <strong>Small-batch hardware storefront, interactive selector quiz, and full-stack checkout architecture.</strong>
  </p>

  <p>
    <a href="#preview">Preview</a> •
    <a href="#what-actually-works">What Works</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#api-surface">API Surface</a> •
    <a href="#demo-shortcuts">Demo Shortcuts</a>
  </p>

  <p>
    <code>Next.js 16.4</code> · <code>React 19</code> · <code>Tailwind CSS v4</code> · <code>Framer Motion</code> · <code>Zustand</code> · <code>Razorpay</code> · <code>WooCommerce REST</code>
  </p>
</div>

---

> [!NOTE]
> **Functional Demo / Sample Project** — This is not a live commercial store selling physical hardware. It is a fully working, end-to-end interactive concept & portfolio build where authentication, persistent cart, hardware diagnostics, Razorpay checkout, order receipts, and WooCommerce order syncing all execute for real against a lightweight JSON store (`data/db.json`) and test/sandbox integrations.

---

<a id="preview"></a>
## Visual Preview

The interface pairs warm bone surfaces (`#F4F1ED`) and charcoal ink (`#111111`) with tactile black offset borders, `Bebas Neue` display headings, `DM Mono` telemetry readouts, and signature tactical orange (`#E06D2D`) accents.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./public/readme/hero-preview.jpg" alt="Apocalypse Tech Hero & Interactive Hardware Pouches" />
      <p align="center"><sub><strong>Storefront Hero</strong> — Floating hardware carousel, bespoke packaging pouches &amp; smooth Lenis scroll.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./public/readme/shop-preview.jpg" alt="Apocalypse Tech Hardware Arsenal Grid" />
      <p align="center"><sub><strong>Hardware Arsenal</strong> — Category filtering, Base/Pro tier switches &amp; instant cart drawer triggers.</sub></p>
    </td>
  </tr>
</table>

---

<a id="what-actually-works"></a>
## What Actually Works Under the Hood

Rather than static mock screens, every core commerce loop is wired end-to-end:

- **Hardware Arsenal (`/shop` & `/shop/[id]`)** — 8 custom hardware SKUs across *Audio, Keyboards, Peripherals, Power,* and *Displays*, each with multi-angle transparent renders, Base/Pro tier pricing toggles, variant selection, and semantic URL slugs (`/shop/ear-ultra`, `/shop/mech-65-he`, `/shop/mouse-8k`, etc.).
- **4-Phase Hardware Diagnostic Quiz (`/quiz`)** — Evaluates operative role, desk environment, acoustic/tactile preference, and budget tier to compute a matched primary unit, companion gear, and 1-click 3-piece loadout deployment straight into the cart.
- **Auth-Gated Cart Drawer & Promo Engine** — Persistent `Zustand` cart with quantity controls, inline sign-in/registration, free-shipping progress across India (`₹1,999+`), and dynamic promo key validation.
- **Razorpay Order & Escrow Flow** — Server-side order initialization (`/api/payment/razorpay/create-order`), HMAC-SHA256 signature verification (`/api/payment/razorpay/verify`), immediate handling when the user cancels or fails payment, and automatic redirect to a printable confirmation receipt (`/order-confirmed`).
- **Operative Portal (`/account`)** — `bcryptjs` password hashing + `HTTP-only` JWT cookies (`jsonwebtoken`), live order history, BlueDart air waybill tracking cards, serial number assignment, shipping coordinate updates, and telemetry loyalty points.
- **WooCommerce Bridge (`/api/woocommerce/*`)** — Optional two-way order management layer that pushes verified Razorpay orders to a WordPress/WooCommerce store (with plain-permalink & query-param auth fallbacks) and listens for status webhooks back.

---

<a id="architecture"></a>
## System Architecture

<div align="center">
  <img src="./public/readme/architecture.svg" alt="Apocalypse Tech Labs System Architecture (D2)" width="680" />
  <br />
  <sub>Rendered with <strong>D2</strong> — source in <a href="./public/readme/architecture.d2"><code>architecture.d2</code></a></sub>
</div>

### Tech Stack

| Layer | Choice | Role |
| :--- | :--- | :--- |
| **Framework** | `Next.js 16.4` (App Router + Turbopack) | SSR, static pages & API route handlers |
| **UI & Motion** | `React 19`, `Tailwind CSS v4`, `Framer Motion`, `Lenis` | Responsive layout, 3D tilt & smooth scrolling |
| **State** | `Zustand` | Persistent cart & client auth session state |
| **Security** | `bcryptjs`, `jsonwebtoken` | Credential hashing & signed 30-day session cookies |
| **Payments** | `Razorpay` Node SDK + Checkout JS | INR order generation & cryptographic verification |
| **Persistence** | Local JSON store (`data/db.json`) | Zero-setup storage for demo users & orders |
| **Order Sync** | Custom WooCommerce REST v3 client | External order tracking & webhook status updates |

---

<a id="api-surface"></a>
## API Surface

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Register new operative account (`+250` telemetry pts) |
| `/api/auth/login` | `POST` | Authenticate credentials & set `apx_auth_token` cookie |
| `/api/auth/me` | `GET` `PUT` | Fetch session profile or update shipping coordinates |
| `/api/auth/logout` | `POST` | Clear active session cookie |
| `/api/orders` | `GET` `POST` | Read user order history or log order records |
| `/api/orders/[id]` | `GET` | Retrieve single order manifest & tracking timeline |
| `/api/payment/razorpay/create-order` | `POST` | Authenticated Razorpay order initialization |
| `/api/payment/razorpay/verify` | `POST` | Verify payment signature, assign serials, trigger WC sync |
| `/api/woocommerce/sync` | `GET` `POST` | Store connectivity check & manual single/batch order sync |
| `/api/woocommerce/webhook` | `POST` | Receive HMAC-signed order updates from WooCommerce |

---

<a id="demo-shortcuts"></a>
## Demo Shortcuts

| Shortcut | Where | What It Does |
| :--- | :--- | :--- |
| **`⚡ DEMO` Button** | Cart Drawer (Auth Gate) | Instantly signs into the demo operative profile and unlocks Razorpay checkout in 1 click |
| **`aarav@apocalypse.in` / `apocalypse123`** | `/account` Sign-In | Direct login credentials for the pre-seeded operative account |
| **Promo Code `SIXSEVEN`** | Cart Drawer | Overrides any cart subtotal to `₹3` for quick end-to-end Razorpay gateway testing |
re