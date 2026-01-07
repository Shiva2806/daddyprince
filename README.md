# Daddy Prince | Heritage Indian Arts Since 1984

A luxury headless e-commerce experience built for **Daddy Prince**, a curator of Indian heritage arts, paintings, and brass idols.

This project uses a modern **Headless Shopify** architecture, decoupling the frontend (React/Vite) from the backend (Shopify) to deliver a high-performance, museum-grade digital experience.

---

## ⚡ Tech Stack

**Frontend Core:**
- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn UI
- **Icons:** Lucide React

**Key Libraries:**
- **Shopify Buy SDK:** Headless product fetching and checkout management.
- **Lenis:** Luxury momentum scrolling for a smooth, premium feel.
- **Tanstack Query:** Efficient data fetching and caching.
- **React Router DOM:** Client-side routing with auto-scroll management.

---

## 🛠️ Setup & Installation

### 1. Clone the repository
```bash
git clone <YOUR_GIT_URL>
cd daddy-prince
2. Install Dependencies
Bash

npm install
3. Environment Configuration (Crucial)
You must create a .env file in the root directory to connect to the Shopify store.

Create a file named .env and add:

Code snippet

VITE_SHOPIFY_STORE_DOMAIN="bw0nsd-id.myshopify.com"
VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN="YOUR_ACCESS_TOKEN_HERE"
(Note: Replace YOUR_ACCESS_TOKEN_HERE with your actual public Storefront API token).

4. Run Development Server
Bash

npm run dev
💎 Key Features
Museum-Grade UI: A "Dark Heritage" design system using Gold (#C9A24D) and Charcoal (#1A1A1A) aesthetics.

Mobile-First Luxury:

Optimized 2-column product grids on mobile (Zara-style).

Sticky "Add to Cart" action bar for mobile users.

Touch-friendly image carousels.

Smart Navigation: "Classic Atelier" header layout with auto-hiding logic on scroll.

Advanced Filtering: Filter collections by sub-categories (e.g., Paintings > Abstracts, Traditional).

Persistent Cart: Cart state is saved to localStorage so users don't lose items on refresh.

Momentum Scrolling: Integrated Lenis for smooth, weighted scrolling physics.

🚀 Deployment (Vercel)
This project is optimized for deployment on Vercel.

Push your code to GitHub.

Import the project in Vercel.

IMPORTANT: Add your Environment Variables in the Vercel Dashboard during setup:

VITE_SHOPIFY_STORE_DOMAIN

VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN

Click Deploy.

📝 Notes for Developers
Images: Product images are fetched directly from Shopify's CDN.

Checkout: This is a Headless build. The "Checkout" button redirects the user to Shopify's secure checkout page to complete payment.

Shopify Password: If the checkout link redirects to a "Coming Soon" page, ensure the Shopify store password is disabled in Online Store > Preferences.

Est. 1984 • Handcrafted in India