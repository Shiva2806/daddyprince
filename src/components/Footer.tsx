import React from 'react';
import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, ArrowRight } from "lucide-react";
import logo from "@/assets/daddy-prince-logo.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-[#F5F0E6] border-t border-[#C9A24D]/20 font-sans">
      
      {/* 1. NEWSLETTER STRIP (The "Inner Circle" Vibe) */}
      <div className="border-b border-[#C9A24D]/10">
        <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl text-[#C9A24D] mb-2">Join the Collector's List</h3>
            <p className="text-gray-400 text-sm tracking-wide">Receive early access to new artifacts and private exhibitions.</p>
          </div>
          <div className="w-full md:w-auto flex items-center border-b border-[#F5F0E6]/20 focus-within:border-[#C9A24D] transition-colors">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent border-none outline-none text-[#F5F0E6] placeholder-gray-600 py-3 w-full md:w-80"
            />
            <button className="text-[#C9A24D] hover:text-[#F5F0E6] transition-colors p-2 uppercase text-xs font-bold tracking-widest">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* COL 1: BRAND IDENTITY (Spans 4 columns) */}
          <div className="lg:col-span-4 space-y-8">
            <img src={logo} alt="Daddy Prince" className="h-16 w-auto opacity-90" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Preserving the essence of timeless treasures since 1984. 
              We curate heritage Indian arts, Tanjore masterpieces, and antique brass for the discerning global collector.
            </p>
            <div className="flex gap-6 pt-4">
              <SocialLink href="#" icon={<Instagram size={18} />} />
              <SocialLink href="#" icon={<Facebook size={18} />} />
              <SocialLink href="mailto:dspgyan2806@gmail.com" icon={<Mail size={18} />} />
            </div>
          </div>

          {/* COL 2: COLLECTIONS (Spans 2 columns) */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-[#C9A24D] text-xs font-bold uppercase tracking-[0.2em] mb-8">Collections</h4>
            <ul className="space-y-4">
              <FooterLink to="/collections/paintings">Paintings</FooterLink>
              <FooterLink to="/collections/wall-decor">Wall Decor</FooterLink>
              <FooterLink to="/collections/regional-arts">Regional Arts</FooterLink>
              <FooterLink to="/collections/brass">Brass & Idols</FooterLink>
              <FooterLink to="/collections/vintage">Vintage</FooterLink>
            </ul>
          </div>

          {/* COL 3: THE HOUSE (Spans 2 columns) */}
          <div className="lg:col-span-2">
            <h4 className="text-[#C9A24D] text-xs font-bold uppercase tracking-[0.2em] mb-8">The House</h4>
            <ul className="space-y-4">
              <FooterLink to="/about">Our Legacy</FooterLink>
              <FooterLink to="/contact">Contact Atelier</FooterLink>
              <FooterLink to="/shipping">Shipping & Returns</FooterLink>
              <FooterLink to="/faq">Care Guide</FooterLink>
            </ul>
          </div>

          {/* COL 4: VISIT US (Spans 3 columns) */}
          <div className="lg:col-span-3">
             <h4 className="text-[#C9A24D] text-xs font-bold uppercase tracking-[0.2em] mb-8">Visit Gallery</h4>
             <address className="not-italic text-gray-400 text-sm leading-loose">
               Daddy Prince Arts<br />
               Heritage Art Gallery<br />
               Hyderabad, Telangana 500033<br />
               India
             </address>
             <p className="text-[#C9A24D] text-xs mt-6 uppercase tracking-widest font-bold">
               Est. 1984 by Shri Satyam Talasila
             </p>
          </div>
        </div>
      </div>

      {/* 3. SUB-FOOTER (Copyright & Legal) */}
      <div className="border-t border-[#C9A24D]/10 bg-[#020202]">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest">
          <p>© {currentYear} Daddy Prince. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-[#C9A24D] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#C9A24D] transition-colors">Terms of Service</Link>
            <Link to="/shipping" className="hover:text-[#C9A24D] transition-colors">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- HELPER COMPONENTS FOR CLEANER CODE ---

function FooterLink({ to, children }: { to: string, children: React.ReactNode }) {
  return (
    <li>
      <Link 
        to={to} 
        className="text-gray-400 hover:text-[#C9A24D] hover:pl-2 transition-all duration-300 text-xs uppercase tracking-widest flex items-center gap-2 group"
      >
        <span className="w-0 h-[1px] bg-[#C9A24D] transition-all duration-300 group-hover:w-3"></span>
        {children}
      </Link>
    </li>
  );
}

function SocialLink({ href, icon }: { href: string, icon: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:border-[#C9A24D] hover:text-[#C9A24D] hover:bg-[#C9A24D]/10 transition-all duration-300"
    >
      {icon}
    </a>
  );
}