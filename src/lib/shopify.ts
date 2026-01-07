// src/lib/shopify.ts
import Client from 'shopify-buy';

// 1. Load Credentials from Environment Variables (Secure)
const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

// Safety Check: Warn if keys are missing
if (!domain || !storefrontAccessToken) {
  console.error("❌ MISSING SHOPIFY KEYS! Check your .env file.");
}

// 2. Initialize the Shopify Client
// This "pipe" allows your website to talk to your new Shopify database.
const client = Client.buildClient({
  domain: domain,
  storefrontAccessToken: storefrontAccessToken,
  apiVersion: '2024-01' // Uses the latest stable API version
});

// Export the client so other files (like your hooks) can use it
export const shopifyClient = client;

// 3. Connection Test Function
// This runs in the background to confirm the pipe is open.
export const testConnection = async () => {
  try {
    console.log(`🔌 Attempting to connect to ${domain}...`);
    
    // Fetch all products to test the key
    const products = await client.product.fetchAll();
    
    if (products.length > 0) {
      console.log("✅ SUCCESS! Connected to Shopify.");
      console.log(`📦 Found ${products.length} products loaded from Shopify.`);
    } else {
      console.log("⚠️ Connected successfully, but NO products found.");
      console.log("👉 Go to Shopify Admin > Products and set status to 'Active'.");
    }
    return products;
  } catch (error) {
    console.error("❌ CONNECTION FAILED. Check your API Token in .env", error);
    throw error;
  }
};