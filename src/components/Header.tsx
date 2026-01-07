import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import logo from "@/assets/daddy-prince-logo.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();
  const location = useLocation();

  const ACCOUNT_URL = "https://bw0nsd-id.myshopify.com/account";

  // Handle Scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // UNIFIED NAVIGATION LINKS (Added "Legacy")
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Paintings", path: "/collections/paintings" },
    { name: "Wall Decor", path: "/collections/wall-decor" },
    { name: "Regional", path: "/collections/regional-arts" },
    { name: "Brass", path: "/collections/brass" },
    { name: "Vintage", path: "/collections/vintage" },
    { name: "Legacy", path: "/about" }, // Added here
  ];

  return (
    <>
      {/* --- DESKTOP HEADER (Classic Atelier Layout) --- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] border-b ${
          isScrolled
            ? "bg-[#050505]/95 backdrop-blur-md border-[#C9A24D]/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent border-white/5 py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          {/* 1. BRAND LOGO (Left Anchor) */}
          <Link to="/" className="flex-shrink-0 z-50 group">
            <img 
              src={logo} 
              alt="Daddy Prince" 
              className={`w-auto transition-all duration-500 object-contain ${
                isScrolled ? "h-10 opacity-100" : "h-12 opacity-90 group-hover:opacity-100"
              }`} 
            />
          </Link>

          {/* 2. CENTER NAVIGATION (Hidden on Mobile) */}
          <nav className="hidden xl:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <PremiumLink key={link.name} to={link.path} label={link.name} />
            ))}
          </nav>

          {/* 3. RIGHT ACTIONS (Icons + Sale) */}
          <div className="flex items-center gap-6">
            
            {/* Sale Button (Desktop) */}
            <NavLink
              to="/collections/sale"
              className="hidden xl:block px-4 py-1.5 border border-[#C9A24D] text-[#C9A24D] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#C9A24D] hover:text-black transition-all duration-300"
            >
              Sale
            </NavLink>

            <div className="hidden xl:block w-px h-4 bg-white/20" />

            {/* Account Icon */}
            <a 
              href={ACCOUNT_URL}
              className="hidden xl:block text-[#F5F0E6] hover:text-[#C9A24D] transition-colors"
              title="My Account"
            >
              <User className="w-5 h-5 stroke-[1.5px]" />
            </a>

            {/* Cart Icon */}
            <button
              onClick={toggleCart}
              className="group flex items-center text-[#F5F0E6] hover:text-[#C9A24D] transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5px]" />
              <span className={`absolute -top-1.5 -right-1.5 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#C9A24D] text-[8px] font-bold text-black transition-transform duration-300 ${totalItems > 0 ? "scale-100" : "scale-0"}`}>
                {totalItems}
              </span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden text-[#F5F0E6] hover:text-[#C9A24D] transition-colors"
            >
              <Menu className="w-6 h-6 stroke-[1.5px]" />
            </button>
          </div>
        </div>
      </header>

      {/* --- MOBILE LUXURY DRAWER --- */}
      {/* Dimmer */}
      <div 
        className={`fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-[300px] bg-[#0F0F0F] z-[100] border-l border-[#C9A24D]/20 shadow-[0_0_50px_rgba(0,0,0,0.8)] transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col p-8">
          {/* Drawer Header */}
          <div className="flex justify-between items-center mb-12">
            <span className="text-[#C9A24D] text-[10px] uppercase tracking-[0.3em] font-bold">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-[#F5F0E6] hover:text-[#C9A24D] transition-transform hover:rotate-90 duration-300">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links Grid */}
          <nav className="flex flex-col space-y-6 overflow-y-auto custom-scrollbar">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path}
                className={({isActive}) => 
                  `text-xl font-serif tracking-wide transition-all duration-300 flex items-center justify-between group ${
                    isActive ? "text-[#C9A24D] italic pl-2" : "text-[#F5F0E6] hover:text-[#C9A24D] hover:pl-2"
                  }`
                }
              >
                <span>{link.name}</span>
                <span className="opacity-0 group-hover:opacity-100 text-[10px] text-[#C9A24D] transition-opacity">→</span>
              </NavLink>
            ))}
            
            <div className="w-full h-px bg-white/10 my-4" />

            <a 
              href={ACCOUNT_URL}
              className="text-sm uppercase tracking-widest text-gray-400 hover:text-[#C9A24D] transition-colors flex items-center gap-3"
            >
              <User size={16} /> My Account
            </a>
            
            <Link to="/contact" className="text-sm uppercase tracking-widest text-gray-400 hover:text-[#C9A24D] transition-colors flex items-center gap-3">
              Contact Atelier
            </Link>

            <Link to="/collections/sale" className="text-sm uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors mt-2">
              View Sale
            </Link>
          </nav>

          {/* Drawer Footer */}
          <div className="mt-auto pt-8 border-t border-white/5 text-center">
             <img src={logo} alt="DP" className="h-6 mx-auto opacity-40 mb-4 grayscale" />
             <p className="text-[9px] text-gray-600 uppercase tracking-widest">Est. 1984 • Hyderabad</p>
          </div>
        </div>
      </div>
    </>
  );
}

// --- HELPER COMPONENT FOR DESKTOP LINKS ---
function PremiumLink({ to, label }: { to: string, label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 py-2 group
         ${isActive ? "text-[#C9A24D]" : "text-[#F5F0E6] hover:text-[#C9A24D]"}
        `
      }
    >
      {label}
      {/* The "Center-Out" Underline Effect */}
      <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-[#C9A24D] transition-all duration-300 -translate-x-1/2 group-hover:w-full" />
    </NavLink>
  );
}