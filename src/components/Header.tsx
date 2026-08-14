import React, { useState } from 'react';
import { ViewScreen, CartItem } from '../types';
import { ShoppingBag, Search, Compass, Layers, Sparkles, X, ChevronRight } from 'lucide-react';

interface HeaderProps {
  currentView: ViewScreen;
  onNavigate: (view: ViewScreen) => void;
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenSampleKit: () => void;
  activeSamplesCount: number;
  onSelectProduct: (productId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartItems,
  onOpenCart,
  onOpenSampleKit,
  activeSamplesCount,
  onSelectProduct
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navItems: { label: string; view: ViewScreen }[] = [
    { label: 'Collections', view: 'home' },
    { label: 'Fabric Lab', view: 'fabric-lab' },
    { label: 'Marketplace', view: 'marketplace' },
    { label: 'Our Story', view: 'our-story' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#EBE7DF] transition-all">
      {/* Top micro announcement bar */}
      <div className="bg-[#1C1A17] text-[#EDE8DF] text-[11px] uppercase tracking-[0.2em] py-1.5 px-4 text-center font-medium flex items-center justify-center gap-3">
        <span>Complimentary fabric sample kit with any tailored garment inquiry</span>
        <button 
          onClick={onOpenSampleKit}
          className="text-[#C9A96E] hover:underline underline-offset-4 font-semibold tracking-wider transition-colors cursor-pointer"
        >
          Curate 3 Swatches →
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-baseline gap-2.5 text-left group cursor-pointer"
          id="header-logo-btn"
        >
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A1A1A] group-hover:text-[#8C6D37] transition-colors">
            Atelier Ethos
          </span>
          <span className="hidden md:inline-block text-[9px] uppercase font-mono tracking-[0.25em] text-[#8C8275] border-l border-[#D5CEC2] pl-2.5">
            Tactile Luxury
          </span>
        </button>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navItems.map((item) => {
            const isActive = currentView === item.view || (item.view === 'home' && currentView === 'home');
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(item.view)}
                id={`nav-link-${item.view}`}
                className={`relative text-xs sm:text-[13px] tracking-[0.14em] uppercase font-medium transition-colors py-2 cursor-pointer ${
                  isActive ? 'text-[#1A1A1A] font-semibold' : 'text-[#706B63] hover:text-[#1A1A1A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1A1A1A] rounded-full transition-all" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search Toggle */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
            id="header-search-btn"
            className="p-2.5 text-[#59544D] hover:text-[#1A1A1A] hover:bg-[#EFECE6] rounded-full transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Sample Tracking Quick Link */}
          <button
            onClick={() => onNavigate('sample-tracking')}
            aria-label="My Fabric Samples"
            id="header-sample-tracking-btn"
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all border cursor-pointer ${
              currentView === 'sample-tracking'
                ? 'bg-[#1A1A1A] text-[#FAF9F6] border-[#1A1A1A]'
                : 'bg-[#F2EFE9] text-[#4A453E] border-[#E2DDD3] hover:bg-[#E7E2D8]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#8C6D37]" />
            <span className="hidden sm:inline text-[11px] uppercase tracking-wider">Samples</span>
            {activeSamplesCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-[#8C6D37] animate-pulse"></span>
            )}
          </button>

          {/* Cart Bag */}
          <button
            onClick={onOpenCart}
            aria-label="Shopping Bag"
            id="header-cart-btn"
            className="relative p-2.5 text-[#1A1A1A] hover:bg-[#EFECE6] rounded-full transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalCartCount > 0 && (
              <span className="absolute top-1 right-1 bg-[#1A1A1A] text-[#FAF9F6] text-[10px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#FAF9F6]">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Drawer */}
      {searchOpen && (
        <div className="border-t border-[#E8E4DC] bg-[#FAF9F6] px-4 py-4 sm:px-8 shadow-md animate-fadeIn">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <Search className="w-5 h-5 text-[#8C8275]" />
            <input
              type="text"
              placeholder="Search garments, weaves, Egyptian cotton, cashmere, wool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full bg-transparent border-none text-sm sm:text-base text-[#1A1A1A] placeholder-[#9E978C] focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#8C8275] hover:text-[#1A1A1A]"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setSearchOpen(false)}
              className="p-1 text-[#8C8275] hover:text-[#1A1A1A]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Search Suggestions */}
          <div className="max-w-3xl mx-auto mt-3 pt-3 border-t border-[#EFECE6] flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#8C8275] font-mono text-[11px] uppercase tracking-wider">Quick Suggestions:</span>
            {['The Oxford Essential', 'Highland Tweed Trench', 'Super 150s Merino', 'Egyptian Cotton EC-120', 'Silk Charmeuse'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setSearchQuery(item);
                  if (item === 'The Oxford Essential') {
                    onSelectProduct('prod-oxford-essential');
                    setSearchOpen(false);
                  } else if (item.includes('EC-120')) {
                    onNavigate('fabric-lab');
                    setSearchOpen(false);
                  } else {
                    onNavigate('marketplace');
                    setSearchOpen(false);
                  }
                }}
                className="px-2.5 py-1 bg-[#F0ECE4] hover:bg-[#E5DFD4] text-[#3D3933] rounded text-xs transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
