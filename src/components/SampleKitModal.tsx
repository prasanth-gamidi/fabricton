import React, { useState } from 'react';
import { FABRIC_SWATCHES } from '../data/mockData';
import { FabricSwatch } from '../types';
import { X, Check, Layers, Sparkles, Plus, ArrowRight } from 'lucide-react';

interface SampleKitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSamplesToCart: (swatches: FabricSwatch[]) => void;
}

export const SampleKitModal: React.FC<SampleKitModalProps> = ({
  isOpen,
  onClose,
  onAddSamplesToCart
}) => {
  const [selectedSwatchIds, setSelectedSwatchIds] = useState<string[]>([
    'swatch-1',
    'swatch-3',
    'swatch-5'
  ]);

  if (!isOpen) return null;

  const toggleSwatch = (id: string) => {
    if (selectedSwatchIds.includes(id)) {
      setSelectedSwatchIds(selectedSwatchIds.filter((item) => item !== id));
    } else {
      if (selectedSwatchIds.length < 5) {
        setSelectedSwatchIds([...selectedSwatchIds, id]);
      }
    }
  };

  const selectedSwatches = FABRIC_SWATCHES.filter((s) => selectedSwatchIds.includes(s.id));
  const kitPrice = 15; // Set kit price $15 for 3-5 swatches

  const handleAddToCart = () => {
    onAddSamplesToCart(selectedSwatches);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#141311]/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF9F6] rounded-2xl max-w-3xl w-full border border-[#E5E0D8] shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EBE6DE] flex items-center justify-between bg-[#F5F2EB]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-[#C9A96E] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8275]">
                Curate Your Tactile Experience
              </span>
              <h2 className="font-serif text-2xl text-[#1A1A1A] font-semibold">
                Bespoke Fabric Sample Kit
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#787167] hover:text-[#1A1A1A] rounded-full hover:bg-[#EAE5DC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="bg-[#F0ECE4] border border-[#E0DACF] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#8C6D37]" />
                <strong className="text-[#1A1A1A] text-sm">Select 3 to 5 curated swatches</strong>
              </div>
              <p className="text-[#6B655D]">
                Delivered in a tactile embossed archive envelope with lab cards & metric diagnostic guides.
              </p>
            </div>
            <div className="bg-[#1A1A1A] text-[#FAF9F6] px-3.5 py-1.5 rounded-lg font-mono text-xs shrink-0">
              {selectedSwatchIds.length} / 5 Selected
            </div>
          </div>

          {/* Swatch Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 max-h-96 overflow-y-auto p-1">
            {FABRIC_SWATCHES.map((swatch) => {
              const isSelected = selectedSwatchIds.includes(swatch.id);
              return (
                <div
                  key={swatch.id}
                  onClick={() => toggleSwatch(swatch.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#F9F6F0] border-[#8C6D37] ring-2 ring-[#8C6D37]/30 shadow-xs'
                      : 'bg-white border-[#EBE6DE] hover:border-[#D5CEC2] opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={swatch.image}
                      alt={swatch.name}
                      className="w-14 h-14 rounded-lg object-cover border border-[#E0DACF] shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-[#8C8275] uppercase">{swatch.code}</span>
                        {isSelected ? (
                          <span className="w-4 h-4 rounded-full bg-[#8C6D37] text-white flex items-center justify-center text-[10px]">
                            <Check className="w-3 h-3" />
                          </span>
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-[#CCC4B6] flex items-center justify-center text-[#CCC4B6]">
                            <Plus className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <h4 className="font-serif text-sm font-semibold text-[#1A1A1A] truncate">{swatch.name}</h4>
                      <p className="text-[11px] font-mono text-[#8C6D37]">{swatch.gsm} GSM</p>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-[#F2ECE1] flex items-center justify-between text-[10px] text-[#736D64]">
                    <span>{swatch.composition.split(',')[0]}</span>
                    <span className="font-medium text-[#1A1A1A]">Softness {swatch.softnessScore}%</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Value proposition & Checkout Action */}
          <div className="pt-4 border-t border-[#EBE6DE] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#5A544C]">
                Sample Kit Flat Rate: <strong className="text-base text-[#1A1A1A] font-serif font-bold">${kitPrice}.00</strong>
              </p>
              <p className="text-[11px] text-[#8C8275]">
                100% credited back on your first garment order.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-[#D5CEC2] text-xs uppercase tracking-wider font-medium text-[#5A544C] hover:bg-[#EFECE6] transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={selectedSwatchIds.length === 0}
                onClick={handleAddToCart}
                className="flex-1 sm:flex-none bg-[#C9A96E] hover:bg-[#B59356] disabled:opacity-50 text-[#141311] px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Add {selectedSwatchIds.length} Swatches to Bag (${kitPrice})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
