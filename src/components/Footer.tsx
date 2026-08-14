import React, { useState } from 'react';
import { ViewScreen } from '../types';
import { ArrowRight, Check, ShieldCheck, Truck, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: ViewScreen) => void;
  onOpenSampleKit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSampleKit }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-[#141311] text-[#EDE8DF] border-t border-[#292622] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter / The Archive section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#292622]">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[#C9A96E] text-xs font-mono tracking-[0.25em] uppercase">The Archive</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6] font-normal leading-snug">
              Receive exclusive access to lab notes and limited runs.
            </h3>
            <p className="text-[#A39C90] text-sm leading-relaxed max-w-md">
              We publish quarterly treatises on micro-mill innovations, fiber yield harvests, and bespoke tailoring releases.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            {subscribed ? (
              <div className="bg-[#24211D] border border-[#3E3830] rounded-xl p-4 flex items-center gap-3 text-sm text-[#E2DAC9]">
                <Check className="w-5 h-5 text-[#C9A96E]" />
                <span>You are now entered into The Archive. We have dispatched our welcome fabric dispatch to your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#201D1A] border border-[#3A352D] focus:border-[#C9A96E] text-sm text-[#FAF9F6] placeholder-[#787167] px-4 py-3.5 rounded-lg focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#C9A96E] hover:bg-[#B39359] text-[#141311] font-medium text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer group"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>
            )}
            <p className="text-[11px] text-[#736C61] mt-3">
              Zero spam. Unsubscribe with a single click at any time.
            </p>
          </div>
        </div>

        {/* Middle Navigation & Information */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-[#292622] text-sm">
          <div>
            <h4 className="font-mono text-xs text-[#C9A96E] tracking-[0.2em] uppercase mb-4">Tactile Lab</h4>
            <ul className="space-y-2.5 text-[#A39C90]">
              <li>
                <button onClick={() => onNavigate('fabric-lab')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Explore The Lab
                </button>
              </li>
              <li>
                <button onClick={onOpenSampleKit} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Order Sample Kit ($15)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sample-tracking')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Sample Tracking
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('fabric-lab')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Comparative Diagnostics
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-[#C9A96E] tracking-[0.2em] uppercase mb-4">Garments</h4>
            <ul className="space-y-2.5 text-[#A39C90]">
              <li>
                <button onClick={() => onNavigate('marketplace')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  All Collections
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('marketplace')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Outerwear & Coats
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('marketplace')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Giza 87 Shirting
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('marketplace')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Bespoke Suiting
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-[#C9A96E] tracking-[0.2em] uppercase mb-4">Philosophy</h4>
            <ul className="space-y-2.5 text-[#A39C90]">
              <li>
                <button onClick={() => onNavigate('our-story')} className="hover:text-[#FAF9F6] transition-colors cursor-pointer">
                  Our Story & Ethos
                </button>
              </li>
              <li>
                <a href="#sustainability" onClick={(e) => { e.preventDefault(); onNavigate('our-story'); }} className="hover:text-[#FAF9F6] transition-colors">
                  Sustainability Report
                </a>
              </li>
              <li>
                <a href="#biella" onClick={(e) => { e.preventDefault(); onNavigate('our-story'); }} className="hover:text-[#FAF9F6] transition-colors">
                  Biella & Flanders Mills
                </a>
              </li>
              <li>
                <a href="#bulk" onClick={(e) => { e.preventDefault(); alert('Bulk & Tailoring atelier inquiries: contact@atelier-ethos.luxury'); }} className="hover:text-[#FAF9F6] transition-colors">
                  Bulk & Atelier Inquiries
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-[#C9A96E] tracking-[0.2em] uppercase mb-4">Client Care</h4>
            <ul className="space-y-2.5 text-[#A39C90]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A96E]" />
                <span className="text-[#C5BEB3]">Guaranteed Fit & Texture</span>
              </li>
              <li className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#C9A96E]" />
                <span className="text-[#C5BEB3]">Complimentary Sample Returns</span>
              </li>
              <li>
                <span className="text-xs text-[#736C61]">Concierge: concierge@atelier-ethos.luxury</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar matching screenshot footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#787167]">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg text-[#FAF9F6] font-semibold">Atelier Ethos</span>
            <span>— © 2024 Atelier Ethos. Crafted for the Discerning.</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => onNavigate('our-story')} className="hover:text-[#EDE8DF] transition-colors">
              Sustainability Report
            </button>
            <button onClick={() => onNavigate('sample-tracking')} className="hover:text-[#EDE8DF] transition-colors">
              Sample Tracking
            </button>
            <button onClick={() => alert('Bulk inquiries email: bespoke@atelier-ethos.luxury')} className="hover:text-[#EDE8DF] transition-colors">
              Bulk Inquiries
            </button>
            <button onClick={() => alert('Privacy Policy: All customer and bespoke measurement data is strictly encrypted and never shared.')} className="hover:text-[#EDE8DF] transition-colors">
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
