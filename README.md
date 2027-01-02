# Aura Element Store

A responsive Next.js storefront for Aura Element with a Supabase product admin and Razorpay checkout integration.

**Status:** local preview. Nothing has been pushed or deployed to production. Supabase and Razorpay stay in setup mode until their environment variables are added.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For a production check:

```bash
npm run lint
npm run build
npm start
```

## Add a product without code

Once Supabase is connected, open `/admin` and sign in.

1. Click **Add product**.
2. Enter the name, tagline, MRP, selling price, size and concentration.
3. Write the short and full descriptions.
4. Add top, heart and base notes.
5. Upload the main, secondary and gallery images.
6. Choose the scent mood, stock status and bundle eligibility.
7. Click **Save product**.

The product appears in the collection and gets its own SEO-friendly product URL, metadata, structured data, related products and sitemap entry. Product pages refresh from Supabase within about a minute.

Use **Import current website products** on the admin dashboard to copy the original four fragrances into Supabase for editing.

## Edit the homepage hero

Run `supabase/hero-settings.sql` once in the Supabase SQL Editor. It creates the `site_settings` table and its security policies.

Then open `/admin` and click **Homepage hero** to edit:

- Eyebrow and headline text
- The italic highlighted words
- Hero description
- Offer label, title and subtitle
- Hero image, including upload from your device

Save the form and the homepage will refresh from Supabase within about a minute. New products saved in the admin also appear automatically in the homepage **Pick your signature** carousel.

### Without Supabase

The storefront continues to use the original catalog in `src/data/products.ts`. Copy a product object, give it a unique `id` and `slug`, and update its details. This is the developer fallback, not the recommended long-term admin workflow.

Store-wide bundle and delivery settings live in `src/data/store.ts`.

## Connect Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the complete `supabase/schema.sql` file.
3. Open **Authentication → Users** and create the store admin user with an email and password.
4. Run this in the SQL Editor, replacing the email:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'you@example.com';
   ```

5. Open **Project Settings → API** and copy the project URL and anon public key.
6. Add these environment variables locally and in the hosting provider:

   ```text
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
   ```

   The service-role key is server-only. Never expose it in browser code, screenshots or chat. It is used to save verified orders after payment.

7. Restart the app, open `/admin`, sign in and import/edit products.

The schema creates the product table, admin-only write policies, public read policies, the `product-images` storage bucket and the orders table. Public visitors can read products but cannot modify them.

## Connect Razorpay

1. In the Razorpay Dashboard, enable **Test Mode**.
2. Generate a test key ID and key secret.
3. Add these environment variables:

   ```text
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_ID
   RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_ID
   RAZORPAY_KEY_SECRET=YOUR_RAZORPAY_KEY_SECRET
   ```

4. Restart the app and place a test order from `/checkout`.
5. After Razorpay KYC approval, replace the test keys with live keys in the production environment.

The checkout creates a Razorpay order on the server, recalculates prices from the product catalog, verifies the payment signature, checks the paid amount and stores the order in Supabase when the service-role key is configured. Card and UPI details are handled by Razorpay, not by this website.

If Razorpay is not configured, checkout shows a setup message instead of pretending to take payment.

## Environment variables

See `.env.example` for the complete list. Never commit `.env`, `.env.local` or real secret keys.

## Included

- Responsive storefront and product pages
- Persistent cart with automatic bundle pricing
- Supabase admin login, product CRUD and image uploads
- Editable homepage hero text and image
- Scrollable homepage product carousel
- Razorpay order creation, signature verification and amount checks
- Supabase order storage after verified payment
- SEO metadata, canonical URLs, structured data, sitemap and robots
- Shipping, returns, privacy and terms drafts

## Before going live

- Add the Supabase and Razorpay production environment variables.
- Run `supabase/schema.sql` and create the first admin user.
- Import and review all products, images, prices and stock.
- Complete Razorpay KYC and switch from test to live keys.
- Confirm shipping, returns, privacy and terms with the store owner.
- Confirm the contact details and order-notification process.
- Set `NEXT_PUBLIC_SITE_URL` if the production domain differs from `https://www.auraelement.in`.
- Submit `sitemap.xml` in Google Search Console after launch.
- Run `npm run lint` and `npm run build`.

## Project structure

```text
src/app/                  Storefront, admin, API routes, sitemap and robots
src/components/admin/     Admin login, product list, editor and image uploads
src/components/           Cart, checkout and storefront components
src/data/products.ts      Fallback product catalog
src/data/store.ts         Bundle and delivery settings
src/lib/products.ts       Supabase/fallback product data layer
src/lib/order.ts          Server-side order pricing and validation
src/lib/razorpay.ts       Razorpay API and signature verification
supabase/schema.sql       Database, security policies and image storage
```