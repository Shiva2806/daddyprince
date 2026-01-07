import React from 'react';
import heroBg from "@/assets/hero-bg.jpg"; 

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#E8E4D9] text-[#1A1A1A]">
      
      {/* 1. HERO BANNER (Height Reduced to 45vh to remove empty space) */}
      <div className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 bg-black">
           <div 
              className="absolute inset-0 bg-cover bg-center opacity-50" 
              style={{ backgroundImage: `url(${heroBg})` }} 
           />
           <div className="absolute inset-0 bg-black/50" />
           <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#E8E4D9]" />
        </div>
        
        {/* Content Layer (Padding adjusted) */}
        <div className="relative z-10 text-center px-6 mt-10">
          <p className="text-[#C9A24D] tracking-[0.3em] uppercase text-xs md:text-sm mb-4 animate-fade-in">
            Since 1984
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-[#F5F0E6] mb-6 drop-shadow-2xl animate-slide-up">
            Our Legacy
          </h1>
          <div className="w-24 h-1 bg-[#C9A24D] mx-auto opacity-80" />
        </div>
      </div>

      {/* 2. THE STORY (Pulled up higher with -mt-20) */}
      <section className="relative z-20 px-6 pb-24 -mt-20">
        <div className="container mx-auto max-w-3xl">
          
          {/* The "Letter" Card */}
          <div className="bg-white p-8 md:p-16 shadow-2xl border-t-4 border-[#C9A24D]">
            <div className="space-y-8 font-sans text-lg text-gray-700 leading-relaxed text-justify">
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-[#1A1A1A] first-letter:mr-3 first-letter:float-left">
                Dear Friends and Art Enthusiasts,
              </p>
              <p>
                I am <strong>Subha Lakshmi</strong>, the founder of "Prince Arts & Frames." 
                It is with great pride and joy that I share the story and vision of our company, a legacy established 
                by my father-in-law, <strong>Shri. Satyam Talasila</strong>, 
                affectionately known as <em>Prince Satyam</em>, in <strong>1984</strong>.
              </p>
              
              {/* Quote Box */}
              <div className="my-12 py-8 px-8 bg-[#F9F7F2] border-l-4 border-[#1A1A1A] relative">
                <span className="absolute top-4 left-4 text-4xl text-[#C9A24D]/20 font-serif">"</span>
                <blockquote className="font-serif text-2xl text-[#1A1A1A] italic relative z-10">
                  We don't just sell art; we curate memories.
                </blockquote>
                <cite className="font-sans text-xs text-[#C9A24D] uppercase tracking-widest block mt-4 font-bold">
                  — Subha Lakshmi
                </cite>
              </div>

              <h3 className="text-2xl font-serif text-[#1A1A1A] mt-12 mb-4 border-b border-gray-200 pb-2">Our Vision</h3>
              <p>
                <strong>Preservation of Art and Memories:</strong> We envision a world where every piece of art 
                and every cherished memory find its perfect place within the confines of a beautifully crafted frame.
              </p>
              <p>
                <strong>Excellence in Craftsmanship:</strong> We are dedicated to mastering ancient crafts, 
                ensuring that every print and artifact we create is a masterpiece in itself.
              </p>
            </div>

            {/* Timeline */}
            <div className="mt-16 pt-12 border-t border-gray-100">
              <h2 className="font-serif text-3xl text-[#1A1A1A] mb-10 text-center">
                Four Decades of Heritage
              </h2>
              <div className="space-y-0 relative">
                {/* Vertical Line */}
                <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gray-200" />
                
                {[
                  { year: "1984", event: "Founded by Shri Satyam Talasila (Prince Satyam)" },
                  { year: "1995", event: "Established excellence in Screen Printing & Framing" },
                  { year: "2010", event: "Subha Lakshmi expands the vision to 'Prince Arts & Frames'" },
                  { year: "2024", event: "A curated destination for Paintings, Brass, and Regional Arts" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-8 items-start relative pb-10 last:pb-0 group">
                    {/* Dot */}
                    <div className="relative z-10 w-14 h-14 flex-shrink-0 bg-white border-2 border-[#C9A24D] rounded-full flex items-center justify-center font-bold text-xs text-[#1A1A1A] shadow-sm group-hover:bg-[#C9A24D] group-hover:text-white transition-colors">
                      {item.year}
                    </div>
                    {/* Text */}
                    <div className="pt-3">
                      <p className="font-sans text-gray-600 group-hover:text-black transition-colors">
                        {item.event}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}