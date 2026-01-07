import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '@/hooks/use-products';

const SUB_CATEGORIES: Record<string, string[]> = {
  "paintings": ["Traditional", "Abstracts", "Caricatures", "Portraits"],
  "wall-decor": ["Masks", "Jharokhas", "Hangings", "Thorans", "Show Pieces"],
  "regional-arts": ["Kalamkari", "Kondapalli", "Lippan", "Warli", "Patachitra", "Cherial"],
  "brass": ["Idols", "Artifacts", "Hangings"],
  "vintage": ["Antiques", "Furniture", "Stools"],
  "gifts": ["Corporate", "Return Gifts", "Occasional"]
};

export default function CollectionPage() {
  const { category } = useParams<{ category: string }>();
  const { products, loading } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categoryTitle = category
    ?.split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ") || "Collection";

  const currentSubCats = category ? (SUB_CATEGORIES[category] || []) : [];

  useEffect(() => {
    if (products.length > 0 && category) {
      const searchCategory = category.toLowerCase().replace(/-/g, ' ');
      const searchFilter = activeFilter === "All" ? "" : activeFilter.toLowerCase();
      
      const filtered = products.filter(product => {
        const type = (product.productType || "").toLowerCase();
        
        // Handle tags safely (whether text or objects)
        const tags = (product.tags || []).map((t: any) => 
          typeof t === 'string' ? t.toLowerCase() : String(t).toLowerCase()
        );

        const matchesCategory = type.includes(searchCategory) || tags.some(t => t.includes(searchCategory));
        const matchesFilter = activeFilter === "All" || tags.some(t => t.includes(searchFilter)) || type.includes(searchFilter);
        
        return matchesCategory && matchesFilter;
      });
      setFilteredProducts(filtered);
    }
  }, [products, category, activeFilter]);

  return (
    <div className="min-h-screen bg-[#E8E4D9]">
      
      {/* 1. DARK BANNER */}
      <div className="bg-[#1A1A1A] pt-28 pb-12 md:pt-32 md:pb-16 px-6 text-center border-b border-[#C9A24D]/20">
        <p className="text-[#C9A24D] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Heritage Collection</p>
        <h1 className="font-serif text-4xl md:text-6xl text-[#F5F0E6] mb-6 md:mb-8">
          {categoryTitle}
        </h1>
        
        {/* Filter Buttons */}
        {currentSubCats.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mt-4 md:mt-8">
            <button
              onClick={() => setActiveFilter("All")}
              className={`px-4 py-2 md:px-6 md:py-2 rounded-full border transition-all uppercase text-[9px] md:text-[10px] tracking-[0.2em] ${
                activeFilter === "All"
                  ? "bg-[#C9A24D] text-[#1A1A1A] border-[#C9A24D] font-bold shadow-[0_0_15px_rgba(201,162,77,0.3)]"
                  : "bg-transparent text-gray-500 border-gray-800 hover:border-[#C9A24D] hover:text-[#C9A24D]"
              }`}
            >
              All
            </button>
            {currentSubCats.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveFilter(sub)}
                className={`px-4 py-2 md:px-6 md:py-2 rounded-full border transition-all uppercase text-[9px] md:text-[10px] tracking-[0.2em] ${
                  activeFilter === sub
                    ? "bg-[#C9A24D] text-[#1A1A1A] border-[#C9A24D] font-bold shadow-[0_0_15px_rgba(201,162,77,0.3)]"
                    : "bg-transparent text-gray-500 border-gray-800 hover:border-[#C9A24D] hover:text-[#C9A24D]"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. PRODUCT GRID (2 Columns on Mobile, 3 on Tablet, 4 on Desktop) */}
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-16">
        {loading && (
          <div className="text-center py-20 text-[#8c7335] animate-pulse font-serif text-xl">
            Searching the Vault...
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20 border border-dashed border-[#1A1A1A]/10 rounded bg-white/50">
            <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">No Artifacts Found</h3>
            <p className="text-sm text-gray-500 font-sans">
              We couldn't find items for this category yet.
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8">
          {filteredProducts.map((product) => {
            const imageUrl = product.images?.[0]?.src || "https://via.placeholder.com/400x500?text=No+Image";
            const price = product.variants?.[0]?.price?.amount || "0";
            const handle = product.handle || product.id.split('/').pop();

            return (
              <Link key={product.id} to={`/product/${handle}`} className="group cursor-pointer block">
                <div className="bg-white shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-lg overflow-hidden">
                   {/* Image Container */}
                   <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                      <img
                        src={imageUrl}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Desktop Hover Button (Hidden on Mobile) */}
                      <div className="hidden md:flex absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 justify-center">
                        <span className="bg-[#1A1A1A] text-[#C9A24D] px-6 py-3 uppercase text-[10px] font-bold tracking-[0.2em] shadow-xl">
                          View Artifact
                        </span>
                      </div>
                   </div>

                   {/* Info Container */}
                   <div className="p-3 md:p-5 text-center border-t border-[#1A1A1A]/5">
                      <h3 className="text-sm md:text-lg font-serif text-[#1A1A1A] mb-1 group-hover:text-[#8c7335] transition-colors line-clamp-1">
                        {product.title}
                      </h3>
                      <p className="text-gray-500 text-[10px] md:text-xs tracking-[0.1em] md:tracking-[0.2em] uppercase font-bold">
                          INR {parseFloat(price).toLocaleString('en-IN')}
                      </p>
                   </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}