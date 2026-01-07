import { useEffect, useState } from "react";

// We hardcode these temporarily to ensure NO import errors block us.
const SHOPIFY_DOMAIN = "bw0nsd-id.myshopify.com";
const SHOPIFY_TOKEN = "b84a8fc67ca55fa2b9bb95948c11c71d";

export const useProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDirectly = async () => {
      try {
        console.log("⚡ Connecting to Shopify via RAW HTTP...");

        const query = `
          {
            products(first: 50) {
              edges {
                node {
                  id
                  title
                  handle
                  productType
                  tags
                  description
                  descriptionHtml
                  images(first: 5) {
                    edges {
                      node {
                        src
                      }
                    }
                  }
                  variants(first: 1) {
                    edges {
                      node {
                        id  # <--- WE ADDED THIS! (Crucial for Cart)
                        price {
                          amount
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        `;

        const response = await fetch(`https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Shopify-Storefront-Access-Token": SHOPIFY_TOKEN,
          },
          body: JSON.stringify({ query }),
        });

        const json = await response.json();
        
        if (json.errors) {
            console.error("Shopify API Error:", json.errors);
            return;
        }

        const nodes = json.data?.products?.edges || [];

        const cleanProducts = nodes.map((edge: any) => {
          const p = edge.node;
          return {
            id: p.id,
            title: p.title,
            handle: p.handle,
            productType: p.productType,
            description: p.description,
            descriptionHtml: p.descriptionHtml,
            tags: p.tags, 
            images: p.images.edges.map((img: any) => ({ src: img.node.src })),
            variants: p.variants.edges.map((v: any) => ({
              id: v.node.id, // <--- NOW WE MAP IT
              price: { amount: v.node.price.amount }
            }))
          };
        });

        console.log("✅ PROCESSED DATA:", cleanProducts);
        setProducts(cleanProducts);

      } catch (err) {
        console.error("❌ Network Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDirectly();
  }, []);

  return { products, loading };
};