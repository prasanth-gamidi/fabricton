import React from 'react';
import { ViewScreen, Product } from '../types';
import { PRODUCTS } from '../data/mockData';
import { Layers, Truck, HandMetal, Shirt, Sparkles, ArrowRight, ShieldCheck, Star } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: ViewScreen) => void;
  onSelectProduct: (productId: string) => void;
  onOpenSampleKit: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenSampleKit
}) => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  const processSteps = [
    {
      step: '01',
      title: 'Choose Fabric',
      description: 'Browse our curated selection of premium weaves.',
      icon: Layers
    },
    {
      step: '02',
      title: 'Receive Sample',
      description: 'Lab-tested swatches delivered to your door.',
      icon: Truck
    },
    {
      step: '03',
      title: 'Feel & Compare',
      description: 'Experience the drape and texture firsthand.',
      icon: Sparkles
    },
    {
      step: '04',
      title: 'Order Outfit',
      description: 'Commission your garment with absolute confidence.',
      icon: Shirt
    }
  ];

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* 1. HERO SECTION matching Screenshot 1 */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#1A1816]">
        {/* Background Editorial Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=2000&q=85"
            alt="Atelier Ethos Editorial Tailoring"
            className="w-full h-full object-cover object-top opacity-65 scale-105 filter brightness-90 contrast-105"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141311] via-[#141311]/40 to-transparent" />
          <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#141311]/30 to-[#141311]/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#FAF9F6] py-20">
          <span className="inline-block text-[#D8BC80] font-mono text-[11px] sm:text-xs tracking-[0.3em] uppercase mb-4 px-3.5 py-1 rounded-full border border-[#D8BC80]/30 bg-[#141311]/40 backdrop-blur-sm">
            Tactile First Haute Tailoring
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-7xl font-normal tracking-tight text-[#FAF9F6] leading-[1.08] max-w-4xl mx-auto">
            Premium Clothes.{' '}
            <span className="italic font-light text-[#E8D8B8] block sm:inline">
              Feel the Quality Before You Buy.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base md:text-lg text-[#D5CEC2] max-w-2xl mx-auto font-light leading-relaxed">
            Experience true bespoke luxury through our tactile curation system. Inspect lab-tested weaves, evaluate drape at home, and commission garments with absolute conviction.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Shop Collection Button (black/dark pill) */}
            <button
              onClick={() => onNavigate('marketplace')}
              id="hero-shop-collection-btn"
              className="w-full sm:w-auto px-8 py-4 bg-[#141311] hover:bg-[#282622] text-[#FAF9F6] border border-[#3E3A33] rounded-full text-xs sm:text-sm font-medium uppercase tracking-[0.16em] transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer"
            >
              Shop Collection
            </button>

            {/* Order Fabric Samples Button (gold/ochre button) */}
            <button
              onClick={onOpenSampleKit}
              id="hero-order-samples-btn"
              className="w-full sm:w-auto px-8 py-4 bg-[#C9A96E] hover:bg-[#B39359] text-[#141311] font-semibold rounded-full text-xs sm:text-sm uppercase tracking-[0.16em] transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center gap-2 group"
            >
              <span>Order Fabric Samples</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE ATELIER PROCESS matching Screenshot 1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-semibold tracking-tight">
            The Atelier Process
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#736C61]">
            Experience true luxury through our tactile curation system.
          </p>
        </div>

        {/* 4 Steps Grid matching Screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-7 border border-[#EBE6DE] shadow-xs hover:shadow-md transition-all group flex flex-col justify-between relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF7F2] text-[#8C6D37] border border-[#EAE3D7] flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-[#D8BC80] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs text-[#8C8275] tracking-widest uppercase">
                    Step {item.step}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1A1A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#736C61] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F5F2EB] flex items-center text-[11px] font-mono text-[#8C6D37] group-hover:translate-x-1 transition-transform">
                  <span>Learn more →</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. THE FABRIC LAB CALLOUT BANNER matching Screenshot 1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#D5CEC2]">
          {/* Macro woven tweed texture background */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1800&q=80"
              alt="Macro Fabric Texture"
              className="w-full h-full object-cover filter brightness-[0.4] contrast-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141311]/90 via-[#141311]/70 to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl p-8 sm:p-12 lg:p-16 text-[#FAF9F6] space-y-6">
            <span className="text-[#C9A96E] font-mono text-xs uppercase tracking-[0.25em] font-semibold">
              THE FABRIC LAB
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-[#FAF9F6]">
              Try Samples at Home
            </h2>

            <p className="text-sm sm:text-base text-[#D5CEC2] leading-relaxed font-light">
              We believe quality should be felt, not just seen. Order a curated selection of our finest fabric swatches before committing to a full garment.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('fabric-lab')}
                id="banner-explore-lab-btn"
                className="px-7 py-3.5 bg-[#FAF9F6] hover:bg-[#EBE6DE] text-[#141311] rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-all shadow-md cursor-pointer flex items-center gap-2 group"
              >
                <span>Explore the Lab</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CURATED COLLECTIONS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#EBE6DE]">
          <div>
            <span className="font-mono text-xs text-[#8C6D37] uppercase tracking-[0.2em]">Curated Pieces</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-semibold mt-1">
              Refined Selections
            </h2>
          </div>
          <button
            onClick={() => onNavigate('marketplace')}
            className="mt-4 sm:mt-0 text-xs font-mono uppercase tracking-wider text-[#1A1A1A] hover:text-[#8C6D37] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>View all 142 selections</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product.id)}
              className="group bg-white rounded-2xl overflow-hidden border border-[#EBE6DE] shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-3/4 overflow-hidden bg-[#F3EFE9]">
                <img
                  src={product.images.primary}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {product.sampleAvailable && (
                  <span className="absolute top-3 left-3 bg-[#FAF9F6]/95 backdrop-blur-xs text-[#1A1A1A] font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border border-[#E0DACF] shadow-xs">
                    SAMPLE AVAILABLE
                  </span>
                )}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-[#1A1A1A] text-[#FAF9F6] text-[11px] font-mono px-3 py-1.5 rounded-full shadow-md">
                    Inspect Weave →
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#8C8275] mb-1">
                    <span className="font-mono">{product.fabricCode}</span>
                    <div className="flex items-center gap-1 text-[#8C6D37]">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-mono font-medium">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1A1A1A] group-hover:text-[#8C6D37] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#736C61] mt-0.5">{product.subtitle}</p>
                </div>

                <div className="pt-3 border-t border-[#F5F2EB] flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-[#8C8275]">
                    {product.colors.length} Colors
                  </span>
                  <span className="font-serif text-lg font-bold text-[#1A1A1A]">
                    ${product.price}.00
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
