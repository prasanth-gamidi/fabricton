import React from 'react';
import { ViewScreen } from '../types';
import { ShieldCheck, Compass, Sparkles, Layers, ArrowRight } from 'lucide-react';

interface OurStoryViewProps {
  onNavigate: (view: ViewScreen) => void;
  onOpenSampleKit: () => void;
}

export const OurStoryView: React.FC<OurStoryViewProps> = ({
  onNavigate,
  onOpenSampleKit
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#8C6D37]">
          Philosophy & Provenance
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#1A1A1A] font-normal tracking-tight">
          Crafted for the Discerning.
        </h1>
        <p className="text-base sm:text-lg text-[#6E675D] leading-relaxed font-light">
          Atelier Ethos was founded on an uncompromising principle: true luxury is tactile. In a digital world of superficial images, we restore touch to the heart of garment creation.
        </p>
      </div>

      {/* Editorial Image Banner */}
      <div className="relative rounded-3xl overflow-hidden aspect-21/9 bg-[#1A1A1A] shadow-xl border border-[#D5CEC2]">
        <img
          src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1800&q=80"
          alt="Biella Mill Loom"
          className="w-full h-full object-cover filter brightness-75 contrast-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/80 via-transparent to-transparent flex items-end p-8">
          <div className="text-white text-xs max-w-md">
            <span className="font-mono text-[#D8BC80] uppercase tracking-wider block">Biella, Northern Italy</span>
            <p className="font-serif text-lg text-[#FAF9F6] mt-1">
              Water filtered through glacial Alpine runoff yields pure, unblemished wool fiber softness.
            </p>
          </div>
        </div>
      </div>

      {/* 3 Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-7 rounded-2xl border border-[#E8E3DA] space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#8C6D37] border border-[#EAE3D7] flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#1A1A1A]">
            Tactile Transparency
          </h3>
          <p className="text-xs text-[#736C61] leading-relaxed">
            We reject the industry practice of deceptive synthetic blends. Every textile in our collection is lab-tested and sent to your doorstep as a swatch before commission.
          </p>
        </div>

        <div className="bg-white p-7 rounded-2xl border border-[#E8E3DA] space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#8C6D37] border border-[#EAE3D7] flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#1A1A1A]">
            Sovereign Mills
          </h3>
          <p className="text-xs text-[#736C61] leading-relaxed">
            We partner directly with heritage generational weavers in Biella, Flanders, the Outer Hebrides, and the Mongolian steppe to preserve artisanal weaving techniques.
          </p>
        </div>

        <div className="bg-white p-7 rounded-2xl border border-[#E8E3DA] space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#8C6D37] border border-[#EAE3D7] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#1A1A1A]">
            Bespoke Longevity
          </h3>
          <p className="text-xs text-[#736C61] leading-relaxed">
            Structured canvassing, horn buttons, and reinforced French seams guarantee our garments mature with graceful patina rather than degrading over time.
          </p>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#141311] text-[#FAF9F6] p-8 sm:p-12 rounded-3xl border border-[#2B2824] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-[#C9A96E] font-mono text-xs uppercase tracking-widest">
            Begin Your Journey
          </span>
          <h3 className="font-serif text-3xl font-normal">
            Experience the tactile difference in your hands.
          </h3>
        </div>

        <button
          onClick={onOpenSampleKit}
          className="bg-[#C9A96E] hover:bg-[#B39359] text-[#141311] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shrink-0 cursor-pointer flex items-center gap-2"
        >
          <span>Curate Sample Kit ($15)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
