import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/use-products";
import { ChevronRight, ChevronLeft } from 'lucide-react';
import heroBg from "@/assets/hero-bg.jpg";

export default function HomePage() {
  const { products, loading } = useProducts();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // --- AUTO-SCROLL STATES ---
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // --- HERO LOGIC ---
  let heroProducts = products.filter(p => p.tags && p.tags.includes("Hero"));
  if (heroProducts.length === 0) {
      heroProducts = products.filter(p => p.images.length > 0).slice(0, 4);
  } else {
      // Ensure we have at least 2 products for the dual display
      heroProducts = heroProducts.slice(0, 4);
  }

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroProducts.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroProducts.length) % heroProducts.length);

  useEffect(() => {
    if (heroProducts.length === 0) return;
    const interval = setInterval(nextSlide, 5000); 
    return () => clearInterval(interval);
  }, [heroProducts]);
  // ------------------

  // --- NEW ARRIVALS LOGIC ---
  const baseNewArrivals = [...products].reverse().slice(0, 8);
  const newArrivals = [...baseNewArrivals, ...baseNewArrivals]; 

  // Auto-scroll logic (Desktop only)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Only run auto-scroll on larger screens where the horizontal layout exists
    if (window.innerWidth < 768) return;

    const interval = setInterval(() => {
      if (!isPaused) {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
           container.scrollLeft = 0;
        } else {
           container.scrollLeft += 1;
        }
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isPaused]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
  };
  
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 50) {
        container.scrollLeft = 0; 
      } else {
        container.scrollBy({ left: 320, behavior: 'smooth' });
      }
    }
  };

  const categories = [
    { title: "Paintings", link: "/collections/paintings", img: "https://images.unsplash.com/photo-1582560469781-1965b9af903d?q=80&w=800&auto=format&fit=crop" },
    { title: "Wall Decor", link: "/collections/wall-decor", img: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop" },
    { title: "Regional Arts", link: "/collections/regional-arts", img: "https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?q=80&w=800&auto=format&fit=crop" },
    { title: "Brass & Idols", link: "/collections/brass", img: "https://images.unsplash.com/photo-1634547962226-06484e037b01?q=80&w=800&auto=format&fit=crop" },
    { title: "Vintage", link: "/collections/vintage", img: "https://images.unsplash.com/photo-1569407228235-9a744831a150?q=80&w=800&auto=format&fit=crop" },
    { title: "Gifts", link: "/collections/gifts", img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop" },
  ];

  // Helper to render a Hero Card
  const HeroCard = ({ product, isActive, isSecondary = false }: { product: any, isActive: boolean, isSecondary?: boolean }) => (
    <div className={`transition-all duration-1000 ease-out absolute inset-0 ${isActive ? "opacity-100 scale-100 z-10" : "opacity-0 scale-95 z-0"}`}>
       <Link to={`/product/${product.handle || product.id.split('/').pop()}`} className="group block relative w-full h-full">
          {/* Card Container */}
          <div className={`relative w-full h-full bg-[#1A1A1A] p-1.5 lg:p-2 shadow-2xl border border-white/10 rounded-xl lg:rounded-2xl overflow-hidden ${isSecondary ? 'opacity-90' : ''}`}>
             <div className="w-full h-full overflow-hidden bg-gray-900 relative rounded-lg lg:rounded-xl">
                 <img src={product.images[0]?.src} alt={product.title} className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110 opacity-95 group-hover:opacity-100" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none"></div>
             </div>
             <div className="absolute bottom-4 left-2 right-2 text-center">
                 <h2 className="text-sm lg:text-2xl font-serif text-[#F5F0E6] mb-1 drop-shadow-lg line-clamp-1">{product.title}</h2>
                 <p className="text-white font-sans font-bold text-[10px] lg:text-sm">INR {parseFloat(product.variants[0]?.price?.amount || "0").toLocaleString('en-IN')}</p>
             </div>
          </div>
       </Link>
    </div>
  );

  return (
    <main className="bg-[#1A1A1A] overflow-x-hidden">
      
      {/* 1. HERO SECTION (Mobile: Dual Cards, Desktop: Single Large Card) */}
      <div className="relative min-h-screen w-full flex flex-col lg:flex-row items-center pt-24 lg:pt-0 pb-12 lg:pb-0">
        
        {/* Background */}
        <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }} />
             <div className="absolute inset-0 bg-black/60 lg:bg-gradient-to-r lg:from-black/75 lg:via-black/40 lg:to-black/60"></div>
             <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#1A1A1A]"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full">
            
            {/* TEXT */}
            <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-center lg:text-left pt-4 lg:pt-0 animate-fade-in-up">
                 <div className="inline-flex items-center gap-2 px-3 py-1 border-l-2 border-[#C9A24D] bg-black/30 backdrop-blur-sm mx-auto lg:mx-0">
                    <span className="text-[#C9A24D] text-[10px] lg:text-xs uppercase tracking-[0.3em] font-bold pl-2">Est. 1984</span>
                 </div>
                 <h1 className="font-serif text-4xl md:text-6xl lg:text-8xl text-[#F5F0E6] leading-[1.1] lg:leading-[1.0] drop-shadow-2xl">
                   Timeless <br /> <span className="text-[#C9A24D] italic">Treasures</span>
                 </h1>
                 <p className="text-gray-200 font-sans text-sm lg:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 tracking-wide border-t border-white/20 pt-6 drop-shadow-md">
                   A curated vault of Indian heritage. From Tanjore masterpieces to antique brass, we preserve the essence of a golden era.
                 </p>
                 <div className="flex gap-4 justify-center lg:justify-start pt-4">
                   <Link to="/collections/all" className="bg-[#C9A24D] text-[#050505] px-8 py-4 uppercase text-[10px] lg:text-xs font-bold tracking-[0.2em] hover:bg-[#F5F0E6] transition-all shadow-[0_0_20px_rgba(201,162,77,0.3)] rounded-sm">
                     Shop Now
                   </Link>
                 </div>
            </div>

            {/* HERO PRODUCT DISPLAY */}
            <div className="lg:col-span-5 w-full mt-6 lg:mt-0">
               
               {/* A. MOBILE VIEW: TWO CARDS SIDE-BY-SIDE */}
               <div className="lg:hidden flex gap-3 h-[280px] w-full px-2">
                  {!loading && heroProducts.length > 0 && (
                      <>
                        {/* Slot 1: Primary Rotator */}
                        <div className="relative flex-1 h-full">
                            {heroProducts.map((product, index) => (
                                <HeroCard key={`m1-${product.id}`} product={product} isActive={index === currentSlide} />
                            ))}
                        </div>
                        {/* Slot 2: Secondary Rotator (Shows next item) */}
                        <div className="relative flex-1 h-full translate-y-4"> {/* Slight offset for style */}
                            {heroProducts.map((product, index) => (
                                <HeroCard 
                                    key={`m2-${product.id}`} 
                                    product={product} 
                                    isActive={index === (currentSlide + 1) % heroProducts.length} 
                                    isSecondary={true}
                                />
                            ))}
                        </div>
                      </>
                  )}
               </div>

               {/* B. DESKTOP VIEW: SINGLE LARGE CARD (Original) */}
               <div className="hidden lg:flex relative h-[600px] w-full items-center justify-center">
                  {!loading && heroProducts.map((product, index) => (
                     <div key={`d-${product.id}`} className={`absolute transition-all duration-1000 ease-out ${index === currentSlide ? "opacity-100 scale-100 blur-0 z-10" : "opacity-0 scale-110 blur-md z-0"}`}>
                        <div className="w-[380px] h-[500px]">
                            <HeroCard product={product} isActive={true} />
                        </div>
                     </div>
                  ))}
                  <div className="absolute -bottom-12 right-0 flex gap-4">
                      <button onClick={prevSlide} className="text-white/50 hover:text-[#C9A24D] transition-colors"><ChevronLeft size={24} /></button>
                      <button onClick={nextSlide} className="text-white/50 hover:text-[#C9A24D] transition-colors"><ChevronRight size={24} /></button>
                  </div>
               </div>

            </div>
        </div>
      </div>

      {/* 2. CATEGORY PILLARS */}
      <section className="py-16 lg:py-24 px-4 lg:px-6 max-w-7xl mx-auto bg-[#1A1A1A]">
        <div className="text-center mb-10 lg:mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl text-[#C9A24D] mb-4">The Collections</h2>
          <div className="h-0.5 w-16 lg:w-24 bg-[#C9A24D] mx-auto opacity-50" />
          <p className="mt-4 text-gray-400 font-sans tracking-wide text-sm lg:text-base">Explore our curated departments</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-6">
          {categories.map((cat) => (
            <Link key={cat.title} to={cat.link} className="group relative h-40 lg:h-72 overflow-hidden border border-[#333] rounded-lg">
              <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-center">
                <h3 className="font-serif text-base lg:text-2xl text-[#F5F0E6] tracking-wide">{cat.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section 
        className="py-16 lg:py-24 px-0 bg-[#E8E4D9] overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-[1400px] mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 lg:mb-12 px-4 lg:px-6">
            <div className="mb-4 md:mb-0">
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A] mb-2">New Arrivals</h2>
              <p className="text-[#8c7335] uppercase tracking-widest text-[10px] lg:text-sm font-bold">Fresh from the Vault</p>
            </div>
            {/* Desktop Arrows */}
            <div className="hidden md:flex gap-3">
               <button onClick={scrollLeft} className="p-3 border border-[#1A1A1A]/20 rounded-full hover:bg-[#1A1A1A] hover:text-white transition-all active:scale-95"><ChevronLeft size={20} /></button>
               <button onClick={scrollRight} className="p-3 border border-[#1A1A1A]/20 rounded-full hover:bg-[#1A1A1A] hover:text-white transition-all active:scale-95"><ChevronRight size={20} /></button>
            </div>
          </div>
          
          {/* A. MOBILE: VERTICAL GRID (2 Cols) */}
          <div className="md:hidden px-4 grid grid-cols-2 gap-4">
             {/* Show only first 8 items for grid to avoid infinite loop weirdness on vertical scroll */}
             {baseNewArrivals.map((product) => (
                <Link key={product.id} to={`/product/${product.handle || product.id.split('/').pop()}`} className="group block bg-white shadow-lg rounded-xl overflow-hidden">
                  <div className="relative aspect-[4/5] bg-gray-200">
                    <img src={product.images?.[0]?.src} alt={product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3 text-center">
                    <h3 className="text-sm font-serif text-[#1A1A1A] mb-1 line-clamp-1">{product.title}</h3>
                    <p className="text-gray-600 text-[10px] font-bold">INR {parseFloat(product.variants[0]?.price?.amount || "0").toLocaleString('en-IN')}</p>
                  </div>
                </Link>
             ))}
          </div>

          {/* B. DESKTOP: HORIZONTAL AUTO-SCROLL */}
          <div 
            ref={scrollContainerRef}
            className="hidden md:flex gap-6 overflow-x-auto px-6 pb-10 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} 
          >
            {newArrivals.map((product, index) => {
               const imageUrl = product.images?.[0]?.src || "https://via.placeholder.com/400x500?text=No+Image";
               const price = product.variants?.[0]?.price?.amount || "On Request";
               const handle = product.handle || product.id.split('/').pop();
               
               return (
                <div key={`${product.id}-${index}`} className="w-[300px] shrink-0">
                    <Link to={`/product/${handle}`} className="group cursor-pointer block bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 rounded-xl overflow-hidden">
                      <div className="relative aspect-[4/5] overflow-hidden bg-gray-200">
                        <img src={imageUrl} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center">
                          <span className="bg-[#1A1A1A] text-[#C9A24D] px-6 py-3 uppercase text-xs font-bold tracking-widest rounded-full">View Details</span>
                        </div>
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-lg font-serif text-[#1A1A1A] mb-2 group-hover:text-[#8c7335] transition-colors line-clamp-1">{product.title}</h3>
                        <p className="text-gray-600 font-sans tracking-widest text-xs font-bold">INR {parseFloat(price).toLocaleString('en-IN')}</p>
                      </div>
                    </Link>
                </div>
              );
            })}
          </div>
          
          <div className="text-center mt-8 px-6">
             <Link to="/collections/all" className="inline-block border-b border-[#1A1A1A] text-[#1A1A1A] pb-1 uppercase tracking-widest text-[10px] lg:text-xs font-bold hover:text-[#8c7335] hover:border-[#8c7335] transition-all">View All Artifacts →</Link>
          </div>
        </div>
      </section>

      {/* 4. FOUNDER'S NOTE */}
      <FoundersNote />
    </main>
  );
}

function FoundersNote() {
  return (
    <section className="py-16 lg:py-24 bg-[#1A1A1A] text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center border-t border-b border-[#C9A24D]/20 py-12">
          <span className="font-serif text-4xl lg:text-6xl text-[#C9A24D]/20 block mb-4">"</span>
          <blockquote className="font-serif text-xl lg:text-3xl text-[#F5F0E6] leading-relaxed mb-8">We don't just sell art; we curate memories.</blockquote>
          <cite className="font-sans text-xs text-[#C9A24D] not-italic tracking-wide uppercase">— Subha Lakshmi</cite>
        </div>
      </div>
    </section>
  );
}