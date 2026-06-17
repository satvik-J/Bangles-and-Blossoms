# Bangles & Blossoms

A premium e-commerce website for a handcrafted bangle business — product catalogue, cart, checkout with Razorpay (and Cash on Delivery), plus an admin panel to manage products and view orders.

## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Prisma** + **SQLite**
- **Razorpay** payments
- **Framer Motion** animations

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create your environment file:
   ```bash
   cp .env.example .env.local
   ```
   Then fill in your admin credentials and Razorpay keys.

3. Set up the database and seed sample products:
   ```bash
   npm run db:push
   node prisma/seed.mjs
   ```

4. Run the dev server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Admin Panel

Visit `/admin` and log in with the credentials from your `.env.local`
(`ADMIN_USERNAME` / `ADMIN_PASSWORD`).

- **Orders** — view and update the status of customer orders
- **Products** — add, edit, and remove products (with image upload)

## Adding Product Images

In the admin **Products** page, use **Upload from Computer** to add a photo
(saved to `public/products/`), or paste an image URL.

## Notes

- The SQLite database (`bangles.db`) is git-ignored; recreate it with the
  `db:push` + seed steps above.
- For production, swap SQLite for a hosted database (e.g. Neon, PlanetScale)
  and deploy on Vercel.
