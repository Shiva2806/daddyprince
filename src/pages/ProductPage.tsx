import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '@/hooks/use-products';
import { useCart } from '@/context/CartContext';
import { Minus, Plus, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (products.length > 0 && id) {
      const found = products.find(p => p.handle === id || String(p.id).includes(id));
      if (found) {
        setProduct(found);
        setCurrentImageIndex(0);
      }
    }
  }, [products, id]);

  if (loading) return <div className="min-h-screen pt-32 text-center font-serif text-[#8c7335]">Loading Artifact...</div>;
  if (!product) return <div className="min-h-screen pt-32 text-center font-serif">Artifact Not Found.</div>;

  const price = product.variants?.[0]?.price?.amount || "0";
  const activeImage = product.images[currentImageIndex]?.src;

  // --- CAROUSEL LOGIC (Desktop Only) ---
  const nextImage = () => {
    if (!product.images.length) return;
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    if (!product.images.length) return;
    setCurrentImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  // --- ADD TO CART ---
  const handleAddToCart = () => {
    const firstVariant = product.variants?.[0];
    if (!firstVariant || !firstVariant.id) return;
    const cleanId = String(firstVariant.id).split('/').pop();

    addToCart({
      id: cleanId || "unknown", 
      title: product.title,
      price: parseFloat(price),
      image: product.images[0]?.src, // Always use first image as main thumb
      quantity: quantity
    });
  };

  return (
    <div className="min-h-screen bg-[#E8E4D9] pb-24 lg:pb-16">
      
      {/* 1. MOBILE HEADER (Info First) */}
      <div className="lg:hidden pt-24 px-4 mb-4">
         <p className="text-[#C9A24D] text-[10px] tracking-[0.2em] uppercase mb-2 font-bold">DaddyPrince Heritage</p>
         <h1 className="font-serif text-3xl text-[#1A1A1A] mb-2 leading-tight">{product.title}</h1>
         <p className="text-xl font-sans text-[#1A1A1A] font-light">
            INR {parseFloat(price).toLocaleString('en-IN')}
         </p>
      </div>

      {/* 2. MAIN LAYOUT GRID */}
      <div className="container mx-auto px-0 lg:px-4 lg:max-w-6xl lg:grid lg:grid-cols-2 lg:gap-12 lg:items-start lg:pt-32">
        
        {/* --- LEFT: IMAGES --- */}
        <div className="space-y-4">
          
          {/* A. MOBILE VIEW: 2-COLUMN GRID (Requested Feature) */}
          <div className="grid grid-cols-2 gap-1 lg:hidden">
             {product.images.map((img: any, index: number) => (
                <div key={index} className="aspect-[3/4] bg-white w-full">
                   <img 
                     src={img.src} 
                     alt={`${product.title} ${index}`} 
                     className="w-full h-full object-cover"
                   />
                </div>
             ))}
          </div>

          {/* B. DESKTOP VIEW: SINGLE LARGE FRAME WITH CAROUSEL */}
          <div className="hidden lg:block relative aspect-[3/4] bg-white shadow-lg overflow-hidden group border border-white/40">
             <img 
               src={activeImage || "https://via.placeholder.com/600x800"} 
               alt={product.title}
               className="w-full h-full object-contain transition-transform duration-500"
             />
             
             {/* Desktop Arrows */}
             {product.images.length > 1 && (
               <>
                 <button 
                   onClick={prevImage}
                   className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white text-[#1A1A1A] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300"
                 >
                   <ChevronLeft size={20} />
                 </button>
                 <button 
                   onClick={nextImage}
                   className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white text-[#1A1A1A] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300"
                 >
                   <ChevronRight size={20} />
                 </button>
               </>
             )}
          </div>

          {/* Desktop Thumbnails */}
          <div className="hidden lg:flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img: any, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-16 h-20 flex-shrink-0 border transition-all ${
                    currentImageIndex === index 
                      ? "border-[#C9A24D] ring-1 ring-[#C9A24D]" 
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img.src} alt={`Thumbnail ${index}`} className="w-full h-full object-cover" />
                </button>
              ))}
          </div>
        </div>

        {/* --- RIGHT: INFO (Desktop Sticky, Mobile Inline) --- */}
        <div className="px-4 lg:px-0 lg:sticky lg:top-32 flex flex-col justify-center">
          
          {/* Desktop Title (Hidden on Mobile) */}
          <div className="hidden lg:block">
            <p className="text-[#C9A24D] text-[10px] tracking-[0.3em] uppercase mb-4 font-bold">DaddyPrince Heritage</p>
            <h1 className="font-serif text-5xl text-[#1A1A1A] mb-4 leading-tight">{product.title}</h1>
            <p className="text-2xl font-sans text-[#1A1A1A] mb-8 font-light">
                INR {parseFloat(price).toLocaleString('en-IN')}
            </p>
          </div>

          {/* DESCRIPTION (Visible on both) */}
          <div className="mt-6 lg:mt-0 mb-8 text-gray-600 font-sans leading-relaxed text-sm lg:text-base">
             <p className="mb-4 font-serif text-lg text-[#1A1A1A]">The Story</p>
             <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml || product.description }} />
          </div>

          <div className="border-t border-[#1A1A1A]/10 py-6">
             <p className="mb-2 font-serif text-lg text-[#1A1A1A]">Shipping & Care</p>
             <ul className="list-disc pl-4 space-y-1 text-sm text-gray-600">
                <li>Dispatch: 24-48 hours</li>
                <li>Delivery: 3-5 business days</li>
                <li>Packaging: Archival-grade crate packing</li>
             </ul>
          </div>

          {/* --- DESKTOP ACTION BAR (Hidden on Mobile) --- */}
          <div className="hidden lg:flex flex-row items-stretch gap-4 mt-8">
            <div className="flex items-center justify-between border border-[#1A1A1A] bg-white px-4 h-12 w-32">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-[#1A1A1A] hover:text-[#C9A24D]"><Minus size={16} /></button>
              <span className="font-sans font-bold text-lg text-black">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="text-[#1A1A1A] hover:text-[#C9A24D]"><Plus size={16} /></button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-[#1A1A1A] text-[#C9A24D] h-12 uppercase text-xs tracking-[0.2em] font-bold hover:bg-[#C9A24D] hover:text-[#1A1A1A] transition-all shadow-lg"
            >
              Add to Collection
            </button>
          </div>

        </div>
      </div>

      {/* --- MOBILE STICKY FOOTER (Fixed Action Bar) --- */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 lg:hidden shadow-[0_-5px_20px_rgba(0,0,0,0.1)]">
         <div className="flex gap-4">
            {/* Quantity */}
            <div className="flex items-center justify-between border border-gray-300 rounded bg-gray-50 px-3 h-12 w-28">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-black p-1"><Minus size={16} /></button>
              <span className="font-sans font-bold text-lg text-black">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="text-black p-1"><Plus size={16} /></button>
            </div>
            
            {/* Add Button */}
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-[#1A1A1A] text-[#C9A24D] h-12 rounded uppercase text-[10px] tracking-[0.2em] font-bold shadow-lg active:scale-95 transition-transform"
            >
              Add to Cart
            </button>
         </div>
      </div>

    </div>
  );
}