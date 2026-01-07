import React from 'react';
import { Link } from 'react-router-dom';

export default function Policies() {
  return (
    <main className="min-h-screen bg-[#E8E4D9] text-[#1A1A1A] pt-20">
      <div className="bg-[#1A1A1A] py-16 text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-[#C9A24D]">Store Policies</h1>
      </div>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl space-y-8">
          {/* Policy Cards */}
          <div className="bg-white p-8 shadow-md border-l-4 border-[#1A1A1A]">
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-4 flex items-center gap-3">
              <span className="text-[#8c7335]">01.</span> Shipping Policy
            </h2>
            <div className="font-sans text-gray-700 leading-relaxed space-y-4">
              <p><strong>Processing:</strong> Orders are processed within 2-3 business days.</p>
              <p><strong>Packaging:</strong> Secure triple-layer packaging for fragile idols and paintings.</p>
            </div>
          </div>

          <div className="bg-white p-8 shadow-md border-l-4 border-[#1A1A1A]">
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-4 flex items-center gap-3">
              <span className="text-[#8c7335]">02.</span> Returns & Exchanges
            </h2>
            <div className="font-sans text-gray-700 leading-relaxed space-y-4">
              <p className="text-[#8c7335] italic font-bold">Note: Slight imperfections are hallmarks of handmade authenticity.</p>
              <p><strong>Damage:</strong> Please record an unboxing video. If damaged, we replace it immediately.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/contact" className="text-[#1A1A1A] border-b border-[#1A1A1A] hover:text-[#8c7335] hover:border-[#8c7335]">
              Have more questions? Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}