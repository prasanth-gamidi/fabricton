import React, { useState } from 'react';
import { X, Ruler, Sparkles } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  if (!isOpen) return null;

  const measurements = [
    { size: 'XS', chestIn: '34 - 36', chestCm: '86 - 91', waistIn: '28 - 30', waistCm: '71 - 76', sleeveIn: '32.5', sleeveCm: '82.5', collarIn: '14.5', collarCm: '37' },
    { size: 'S', chestIn: '36 - 38', chestCm: '91 - 96', waistIn: '30 - 32', waistCm: '76 - 81', sleeveIn: '33.5', sleeveCm: '85', collarIn: '15.0', collarCm: '38' },
    { size: 'M', chestIn: '38 - 40', chestCm: '96 - 101', waistIn: '32 - 34', waistCm: '81 - 86', sleeveIn: '34.5', sleeveCm: '87.5', collarIn: '15.5', collarCm: '39.5' },
    { size: 'L', chestIn: '40 - 42', chestCm: '101 - 107', waistIn: '34 - 36', waistCm: '86 - 91', sleeveIn: '35.5', sleeveCm: '90', collarIn: '16.5', collarCm: '42' },
    { size: 'XL', chestIn: '42 - 44', chestCm: '107 - 112', waistIn: '36 - 38', waistCm: '91 - 96', sleeveIn: '36.5', sleeveCm: '92.5', collarIn: '17.5', collarCm: '44.5' },
    { size: 'XXL', chestIn: '44 - 46', chestCm: '112 - 117', waistIn: '38 - 40', waistCm: '96 - 101', sleeveIn: '37.0', sleeveCm: '94', collarIn: '18.0', collarCm: '46' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#141311]/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF9F6] rounded-2xl max-w-2xl w-full border border-[#E5E0D8] shadow-2xl overflow-hidden animate-fadeIn">
        <div className="px-6 py-5 border-b border-[#EBE6DE] flex items-center justify-between bg-[#F5F2EB]">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-[#8C6D37]" />
            <h3 className="font-serif text-xl font-semibold text-[#1A1A1A]">Atelier Sartorial Sizing Guide</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#787167] hover:text-[#1A1A1A] rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#6B655D]">
              All garments are cut to structured European tailoring standards.
            </p>
            {/* Unit Toggle */}
            <div className="flex items-center bg-[#ECE6DB] p-1 rounded-lg text-xs font-mono">
              <button
                onClick={() => setUnit('inches')}
                className={`px-3 py-1 rounded-md transition-all ${
                  unit === 'inches' ? 'bg-[#1A1A1A] text-white shadow-xs' : 'text-[#5E574E]'
                }`}
              >
                Inches
              </button>
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 rounded-md transition-all ${
                  unit === 'cm' ? 'bg-[#1A1A1A] text-white shadow-xs' : 'text-[#5E574E]'
                }`}
              >
                Centimeters
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-[#E8E3DA] rounded-xl bg-white">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#F6F3EC] text-[#5E574E] font-mono uppercase text-[10px] tracking-wider border-b border-[#E8E3DA]">
                <tr>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Chest</th>
                  <th className="py-3 px-4">Waist</th>
                  <th className="py-3 px-4">Sleeve Length</th>
                  <th className="py-3 px-4">Collar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE6] font-mono">
                {measurements.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FAF8F5]">
                    <td className="py-3 px-4 font-bold text-[#1A1A1A]">{row.size}</td>
                    <td className="py-3 px-4 text-[#4A453E]">{unit === 'inches' ? `${row.chestIn}"` : `${row.chestCm} cm`}</td>
                    <td className="py-3 px-4 text-[#4A453E]">{unit === 'inches' ? `${row.waistIn}"` : `${row.waistCm} cm`}</td>
                    <td className="py-3 px-4 text-[#4A453E]">{unit === 'inches' ? `${row.sleeveIn}"` : `${row.sleeveCm} cm`}</td>
                    <td className="py-3 px-4 text-[#4A453E]">{unit === 'inches' ? `${row.collarIn}"` : `${row.collarCm} cm`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#F2ECE1] p-4 rounded-xl text-xs space-y-1 text-[#5E574E]">
            <div className="flex items-center gap-1.5 font-semibold text-[#1A1A1A]">
              <Sparkles className="w-3.5 h-3.5 text-[#8C6D37]" />
              <span>Need custom sleeve length or bespoke body measurements?</span>
            </div>
            <p>
              When purchasing any Atelier Ethos garment, you may note your precise collar-to-cuff and shoulder specs during checkout for complimentary custom tailoring.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
