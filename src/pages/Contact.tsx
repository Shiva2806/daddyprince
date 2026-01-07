import React, { useState } from 'react';
import heroBg from "@/assets/hero-bg.jpg"; // Using the heritage texture

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, integrate with Formspree or EmailJS here
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#E8E4D9] text-[#1A1A1A]">
      
      {/* 1. HERO BANNER (Textured & Blended) */}
      <div className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 bg-black">
           <div 
              className="absolute inset-0 bg-cover bg-center opacity-50" 
              style={{ backgroundImage: `url(${heroBg})` }} 
           />
           {/* Dark Overlay */}
           <div className="absolute inset-0 bg-black/60" />
           {/* Gradient Fade to Beige */}
           <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#E8E4D9]" />
        </div>
        
        {/* Content Layer */}
        <div className="relative z-10 text-center px-6 mt-10">
           <h1 className="font-serif text-4xl md:text-6xl text-[#C9A24D] mb-4 drop-shadow-2xl animate-slide-up">
            Contact the Curator
          </h1>
          <p className="text-[#F5F0E6] font-sans text-lg tracking-wide max-w-2xl mx-auto opacity-90 animate-fade-in">
            Bulk Orders, Corporate Gifts & Custom Frames
          </p>
        </div>
      </div>

      {/* 2. CONTACT CARD (Pulled Up for Overlap Effect) */}
      <section className="relative z-20 px-6 pb-24 -mt-20">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 bg-white shadow-2xl border-t-4 border-[#C9A24D]">
            
            {/* Left: Info Panel (Light Grey Background) */}
            <div className="bg-[#F9F7F2] p-10 md:p-14 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-center">
              <div className="space-y-10">
                <div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">Visit the Gallery</h3>
                  <p className="text-gray-600 font-sans leading-relaxed">
                    <strong>Prince Arts & Frames</strong><br />
                    Banjara Hills, Road No. 12<br />
                    Hyderabad, India
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">Direct Enquiries</h3>
                  <div className="space-y-2">
                    <p className="text-gray-600 font-sans flex items-center gap-3">
                      <span className="w-16 text-xs font-bold uppercase tracking-widest text-[#C9A24D]">Email</span>
                      <span className="text-black">support@daddyprince.com</span>
                    </p>
                    <p className="text-gray-600 font-sans flex items-center gap-3">
                      <span className="w-16 text-xs font-bold uppercase tracking-widest text-[#C9A24D]">Phone</span>
                      <span className="text-black">+91 98765 43210</span>
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <p className="font-serif italic text-lg text-gray-400">
                    "We are open Mon-Sat, 10 AM to 8 PM"
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Form Panel (White Background) */}
            <div className="p-10 md:p-14 bg-white">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 bg-[#C9A24D]/10 rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl">✨</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mb-2">Request Received</h3>
                  <p className="text-gray-500 max-w-xs mx-auto">
                    Thank you. Our curation team will review your request and contact you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-sm text-[#C9A24D] font-bold uppercase tracking-widest hover:text-black transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs text-[#8c7335] uppercase tracking-widest mb-2 font-bold">Your Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-[#F9F9F9] border border-gray-200 p-4 text-[#1A1A1A] focus:border-[#C9A24D] outline-none transition-all placeholder:text-gray-300"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs text-[#8c7335] uppercase tracking-widest mb-2 font-bold">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      className="w-full bg-[#F9F9F9] border border-gray-200 p-4 text-[#1A1A1A] focus:border-[#C9A24D] outline-none transition-all placeholder:text-gray-300"
                      placeholder="name@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#8c7335] uppercase tracking-widest mb-2 font-bold">How can we help?</label>
                    <textarea 
                      rows={4}
                      required
                      className="w-full bg-[#F9F9F9] border border-gray-200 p-4 text-[#1A1A1A] focus:border-[#C9A24D] outline-none transition-all placeholder:text-gray-300"
                      placeholder="Tell us about your requirements (Bulk Order, Corporate Gift, etc.)"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#1A1A1A] text-[#C9A24D] font-bold uppercase tracking-widest py-4 hover:bg-[#C9A24D] hover:text-[#1A1A1A] transition-all shadow-lg"
                  >
                    Send Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}