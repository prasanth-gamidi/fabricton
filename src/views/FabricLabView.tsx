import React, { useState } from 'react';
import { FABRIC_SWATCHES } from '../data/mockData';
import { FabricSwatch, ViewScreen } from '../types';
import { Layers, Sparkles, Check, ArrowRight, Sliders, Info, ShieldCheck, Download } from 'lucide-react';

interface FabricLabViewProps {
  onAddSingleSwatch: (swatch: FabricSwatch) => void;
  onOpenSampleKit: () => void;
  onNavigate: (view: ViewScreen) => void;
}

export const FabricLabView: React.FC<FabricLabViewProps> = ({
  onAddSingleSwatch,
  onOpenSampleKit,
  onNavigate
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'natural' | 'thermal' | 'lightweight'>('all');
  const [selectedForDetail, setSelectedForDetail] = useState<FabricSwatch | null>(null);

  const filteredSwatches = FABRIC_SWATCHES.filter((swatch) => {
    if (activeFilter === 'natural') return swatch.composition.includes('Cotton') || swatch.composition.includes('Linen');
    if (activeFilter === 'thermal') return swatch.composition.includes('Wool') || swatch.composition.includes('Cashmere');
    if (activeFilter === 'lightweight') return swatch.gsm < 200;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* 1. Header matching Screenshot 2 */}
      <div className="border-b border-[#EBE6DE] pb-10">
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#8C6D37]">
          Tactile Material Archive
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#1A1A1A] font-normal tracking-tight mt-2">
          The Lab.
        </h1>
        <p className="mt-4 text-sm sm:text-base md:text-lg text-[#6E675D] max-w-3xl leading-relaxed font-light">
          A meticulous exploration of our core materials. Analyze the structural integrity, breathability, and hand-feel of our curated textiles before committing to your bespoke creation.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-8">
          {[
            { id: 'all', label: 'All Textiles (6)' },
            { id: 'natural', label: 'Plant & Cellulosic (Cotton, Linen)' },
            { id: 'thermal', label: 'Thermal Fibers (Merino, Cashmere, Tweed)' },
            { id: 'lightweight', label: 'Lightweight Weaves (<200 GSM)' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-xs'
                  : 'bg-[#F2ECE1] text-[#5A544C] hover:bg-[#E7E0D3]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Fabric Swatch Cards Grid matching Screenshot 2 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredSwatches.map((swatch) => (
          <div
            key={swatch.id}
            className="bg-white rounded-2xl border border-[#E8E3DA] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Macro Weave Image & Spec Chips */}
              <div className="relative aspect-4/3 overflow-hidden bg-[#F0ECE4]">
                <img
                  src={swatch.image}
                  alt={swatch.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-105"
                  referrerPolicy="no-referrer"
                />
                {/* ID & GSM Badges matching design */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-[#1A1A1A]/90 backdrop-blur-xs text-[#FAF9F6] font-mono text-[11px] font-semibold tracking-wider px-2.5 py-1 rounded-md">
                    ID: {swatch.code}
                  </span>
                  <span className="bg-[#FAF9F6]/90 backdrop-blur-xs text-[#1A1A1A] font-mono text-[11px] font-bold tracking-wider px-2.5 py-1 rounded-md border border-[#E0DACF]">
                    {swatch.gsm} GSM
                  </span>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 space-y-3">
                <h3 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {swatch.name}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#6E675D] leading-relaxed">
                  {swatch.description}
                </p>

                {/* Composition & Origin Specs */}
                <div className="pt-3 border-t border-[#F5F2EB] space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#7A746B]">
                    <span className="font-mono uppercase text-[10px] tracking-wider">Composition</span>
                    <span className="font-medium text-[#1A1A1A]">{swatch.composition}</span>
                  </div>
                  <div className="flex justify-between text-[#7A746B]">
                    <span className="font-mono uppercase text-[10px] tracking-wider">Milled In</span>
                    <span className="font-medium text-[#1A1A1A]">{swatch.origin.split('(')[0]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Button matching mustard/gold button */}
            <div className="p-6 pt-0">
              <button
                onClick={() => onAddSingleSwatch(swatch)}
                className="w-full bg-[#C9A96E] hover:bg-[#B59356] text-[#141311] py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.98]"
              >
                <span>Request Sample</span>
                <span className="font-mono font-bold text-[11px] opacity-80">($5.00)</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 3. DATA & DIAGNOSTICS Matrix matching Screenshot 2 */}
      <section className="bg-white rounded-3xl border border-[#E8E3DA] p-6 sm:p-10 shadow-sm space-y-8">
        <div className="border-b border-[#EBE6DE] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#8C6D37] uppercase tracking-[0.2em]">Diagnostic Matrix</span>
            <h2 className="font-serif text-3xl font-semibold text-[#1A1A1A] mt-1">
              Data & Diagnostics
            </h2>
            <p className="text-xs sm:text-sm text-[#736C61] mt-1">
              Comparative analysis of core metrics to inform your selection process.
            </p>
          </div>
          <div className="text-xs font-mono text-[#8C8275] bg-[#F7F4EE] px-3 py-1.5 rounded-lg border border-[#E8E3DA]">
            Certified ISO 13934 Lab Benchmarks
          </div>
        </div>

        {/* Diagnostics Table with Bars */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="font-mono text-[11px] uppercase tracking-wider text-[#736C61] border-b border-[#EBE6DE] pb-3">
                <th className="pb-3 pr-4 font-semibold w-1/4">MATERIAL SPEC</th>
                <th className="pb-3 px-4 font-semibold w-1/4">SOFTNESS INDEX</th>
                <th className="pb-3 px-4 font-semibold w-1/4">BREATHABILITY RATING</th>
                <th className="pb-3 pl-4 font-semibold w-1/4">TENSILE STRETCH</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2ECE1] font-mono">
              {[
                { name: 'Egyptian Cotton (EC-120)', soft: 90, breath: 88, stretch: 35 },
                { name: 'Heavyweight Linen Blend (LB-240)', soft: 60, breath: 95, stretch: 20 },
                { name: 'Super 150s Merino (MW-SUPER150)', soft: 85, breath: 82, stretch: 45 },
                { name: 'Aurelia Silk Charmeuse (SLK-102)', soft: 98, breath: 78, stretch: 30 },
                { name: 'Highland Heritage Tweed (TX-8492)', soft: 52, breath: 65, stretch: 70 },
                { name: 'Mongolian Cashmere (CSH-320)', soft: 100, breath: 84, stretch: 40 }
              ].map((row) => (
                <tr key={row.name} className="hover:bg-[#FAF8F5] transition-colors">
                  <td className="py-4 pr-4 font-serif text-sm font-semibold text-[#1A1A1A]">
                    {row.name}
                  </td>
                  {/* Softness */}
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-[#736C61]">
                        <span>Level</span>
                        <span>{row.soft}%</span>
                      </div>
                      <div className="w-full bg-[#EAE5DC] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#C9A96E] h-full rounded-full transition-all duration-700"
                          style={{ width: `${row.soft}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  {/* Breathability */}
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-[#736C61]">
                        <span>Airflow</span>
                        <span>{row.breath}%</span>
                      </div>
                      <div className="w-full bg-[#EAE5DC] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#4E6B50] h-full rounded-full transition-all duration-700"
                          style={{ width: `${row.breath}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  {/* Tensile Stretch */}
                  <td className="py-4 pl-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-[#736C61]">
                        <span>Elasticity</span>
                        <span>{row.stretch}%</span>
                      </div>
                      <div className="w-full bg-[#EAE5DC] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#2B2B2E] h-full rounded-full transition-all duration-700"
                          style={{ width: `${row.stretch}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. CURATE YOUR LAB KIT Callout matching Screenshot 2 */}
      <section className="relative rounded-3xl overflow-hidden shadow-xl border border-[#D5CEC2]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1800&q=80"
            alt="Curate Your Lab Kit Background"
            className="w-full h-full object-cover filter brightness-[0.35] contrast-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141311]/90 via-[#141311]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl p-8 sm:p-12 lg:p-16 text-[#FAF9F6] space-y-6">
          <span className="text-[#C9A96E] font-mono text-xs uppercase tracking-[0.25em] font-semibold">
            Bespoke Tactile Kit
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-[#FAF9F6]">
            Curate Your Lab Kit
          </h2>

          <p className="text-sm sm:text-base text-[#D5CEC2] leading-relaxed font-light">
            Select multiple textiles to conduct your own tactile analysis. Experience the drape, examine the weave, and feel the distinction in your own space.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={onOpenSampleKit}
              id="lab-order-multiple-samples-btn"
              className="px-8 py-3.5 bg-[#141311] hover:bg-[#262420] text-[#FAF9F6] border border-[#443F36] rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-all shadow-md cursor-pointer flex items-center gap-2 group"
            >
              <span>Order Multiple Samples</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
