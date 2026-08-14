import React, { useState } from 'react';
import { SampleTrackingItem, ViewScreen } from '../types';
import { INITIAL_SAMPLE_TRACKING } from '../data/mockData';
import { Layers, Truck, Shirt, ShoppingBag, CheckCircle, Clock, Star, ArrowRight, Sparkles, MessageSquare } from 'lucide-react';

interface SampleTrackingViewProps {
  onNavigate: (view: ViewScreen) => void;
  onSelectProduct: (productId: string) => void;
  onOpenSampleKit: () => void;
}

export const SampleTrackingView: React.FC<SampleTrackingViewProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenSampleKit
}) => {
  const [samples, setSamples] = useState<SampleTrackingItem[]>(INITIAL_SAMPLE_TRACKING);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState<string>('');

  const activeDeliveries = samples.filter((s) => s.status !== 'delivered');
  const deliveredSamples = samples.filter((s) => s.status === 'delivered');

  const handleSaveNote = (id: string) => {
    setSamples(
      samples.map((s) => (s.id === id ? { ...s, userNotes: noteText } : s))
    );
    setEditingNoteId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
      {/* 1. Header matching Screenshot 6 */}
      <div className="border-b border-[#EBE6DE] pb-8">
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#8C6D37]">
          Tactile Archive & Logs
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] font-normal tracking-tight mt-1">
          My Fabric Samples
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6E675D] max-w-2xl leading-relaxed">
          Track your sample orders, explore fabric specifications, and envision your next bespoke creation.
        </p>
      </div>

      {/* 2. "Your Fabric Journey" Stepper matching Screenshot 6 */}
      <section className="bg-white rounded-2xl border border-[#E8E3DA] p-6 sm:p-8 shadow-xs">
        <h2 className="font-mono text-xs text-[#8C8275] uppercase tracking-[0.2em] mb-6">
          Your Fabric Journey
        </h2>

        <div className="max-w-3xl mx-auto relative flex items-center justify-between">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-[#E5DFD4] -translate-y-1/2 z-0" />
          <div className="absolute top-1/2 left-0 w-1/2 h-[2px] bg-[#8C6D37] -translate-y-1/2 z-0" />

          {/* Node 1: Sample Ordered */}
          <div className="relative z-10 flex flex-col items-center gap-2 bg-white px-3">
            <div className="w-12 h-12 rounded-full bg-[#1A1A1A] text-[#FAF9F6] flex items-center justify-center shadow-md">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="font-serif text-sm font-semibold text-[#1A1A1A]">
              1. Sample Ordered
            </span>
          </div>

          {/* Node 2: Delivered */}
          <div className="relative z-10 flex flex-col items-center gap-2 bg-white px-3">
            <div className="w-12 h-12 rounded-full bg-[#8C6D37] text-white flex items-center justify-center shadow-md">
              <Truck className="w-5 h-5" />
            </div>
            <span className="font-serif text-sm font-semibold text-[#1A1A1A]">
              2. Delivered
            </span>
          </div>

          {/* Node 3: Product Purchased */}
          <div className="relative z-10 flex flex-col items-center gap-2 bg-white px-3">
            <div className="w-12 h-12 rounded-full bg-[#FAF7F2] text-[#8C8275] border-2 border-[#D5CEC2] flex items-center justify-center">
              <Shirt className="w-5 h-5" />
            </div>
            <span className="font-serif text-sm font-semibold text-[#736C61]">
              3. Product Purchased
            </span>
          </div>
        </div>
      </section>

      {/* 3. ACTIVE DELIVERIES matching Screenshot 6 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
            Active Deliveries ({activeDeliveries.length})
          </h2>
          <span className="text-xs font-mono text-[#8C6D37]">Dispatched via Priority Courier</span>
        </div>

        {activeDeliveries.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-[#E8E3DA] p-6 sm:p-8 shadow-xs space-y-6"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#F2ECE1]">
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.swatchName}
                  className="w-16 h-16 rounded-xl object-cover border border-[#E0DACF] bg-[#F5F2EB]"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#8C8275] uppercase">ID: {item.swatchCode}</span>
                    <span className="bg-[#EBF3E8] text-[#3B6634] font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-[#CDE3C6]">
                      {item.status.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1A1A] mt-0.5">
                    {item.swatchName}
                  </h3>
                </div>
              </div>

              <div className="text-right sm:text-right">
                <span className="text-xs font-mono text-[#8C8275] block">Est. Arrival</span>
                <span className="font-serif text-base font-bold text-[#1A1A1A]">{item.estimatedArrival}</span>
              </div>
            </div>

            {/* Spec Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="font-mono uppercase text-[10px] text-[#8C8275] block">Color Spec</span>
                <strong className="text-[#1A1A1A]">{item.color}</strong>
              </div>
              <div>
                <span className="font-mono uppercase text-[10px] text-[#8C8275] block">Fabric Weight</span>
                <strong className="text-[#1A1A1A]">{item.gsm} GSM</strong>
              </div>
              <div>
                <span className="font-mono uppercase text-[10px] text-[#8C8275] block">Composition</span>
                <strong className="text-[#1A1A1A]">{item.composition}</strong>
              </div>
              <div>
                <span className="font-mono uppercase text-[10px] text-[#8C8275] block">Tracking No.</span>
                <strong className="font-mono text-[#8C6D37]">{item.trackingNumber}</strong>
              </div>
            </div>

            {/* Delivery Timeline Track matching Screenshot 6 */}
            <div className="pt-4 border-t border-[#F2ECE1]">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C8275] block mb-4">
                Delivery Timeline
              </span>
              <div className="flex items-center justify-between max-w-2xl relative">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#EAE5DC] -translate-y-1/2 z-0" />
                <div className="absolute top-1/2 left-0 w-2/3 h-1 bg-[#C9A96E] -translate-y-1/2 z-0" />

                <div className="relative z-10 flex flex-col items-center gap-1 bg-white px-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#1A1A1A]" />
                  <span className="text-[10px] font-mono text-[#1A1A1A] font-bold">Requested</span>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-1 bg-white px-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#1A1A1A]" />
                  <span className="text-[10px] font-mono text-[#1A1A1A] font-bold">Preparing</span>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-1 bg-white px-2">
                  <div className="w-4 h-4 rounded-full bg-[#C9A96E] ring-4 ring-[#C9A96E]/20" />
                  <span className="text-[10px] font-mono text-[#C9A96E] font-bold">Shipped</span>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-1 bg-white px-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#D5CEC2]" />
                  <span className="text-[10px] font-mono text-[#8C8275]">Delivered</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 4. DELIVERED & EVALUATED matching Screenshot 6 */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EBE6DE] pb-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
              Delivered & Evaluated
            </h2>
            <p className="text-xs text-[#736C61]">
              Swatches currently in your tactile atelier archive.
            </p>
          </div>
          <button
            onClick={onOpenSampleKit}
            className="text-xs font-mono uppercase tracking-wider text-[#8C6D37] hover:underline font-semibold cursor-pointer"
          >
            + Request More Swatches
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {deliveredSamples.map((swatch) => (
            <div
              key={swatch.id}
              className="bg-white rounded-2xl border border-[#E8E3DA] p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <img
                    src={swatch.image}
                    alt={swatch.swatchName}
                    className="w-20 h-20 rounded-xl object-cover border border-[#E0DACF] bg-[#F5F2EB] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <span className="font-mono text-xs text-[#8C8275] uppercase">ID: {swatch.swatchCode}</span>
                    <h3 className="font-serif text-xl font-semibold text-[#1A1A1A]">
                      {swatch.swatchName}
                    </h3>
                    <p className="text-xs text-[#8C8275] mt-0.5">
                      You received this sample on {swatch.deliveredDate || 'Oct 12'}.
                    </p>
                  </div>
                </div>

                {/* Tags matching Screenshot 6 */}
                <div className="flex flex-wrap gap-2">
                  {swatch.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#F5F2EB] text-[#4A453E] border border-[#EAE3D7] font-mono text-[10px] px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* User Tactile Evaluation Log */}
                {swatch.userNotes && (
                  <div className="bg-[#FAF8F4] p-3.5 rounded-xl border border-[#EFECE5] text-xs space-y-1">
                    <div className="flex items-center justify-between text-[#8C6D37]">
                      <span className="font-mono text-[10px] uppercase font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Your Tactile Assessment
                      </span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3 h-3 fill-[#8C6D37] text-[#8C6D37]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[#555047] italic">"{swatch.userNotes}"</p>
                  </div>
                )}
              </div>

              {/* Shop Products in this Fabric Button matching Screenshot 6 */}
              <div className="pt-4 border-t border-[#F2ECE1]">
                <button
                  onClick={() => {
                    if (swatch.swatchCode.includes('SLK')) {
                      onSelectProduct('prod-minimalist-silk-cami');
                    } else if (swatch.swatchCode.includes('CTN')) {
                      onSelectProduct('prod-oxford-essential');
                    } else {
                      onNavigate('marketplace');
                    }
                  }}
                  className="w-full bg-[#FAF9F6] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#FAF9F6] border border-[#D5CEC2] hover:border-[#1A1A1A] py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-[0.14em] transition-all flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Shop Products in this Fabric</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
