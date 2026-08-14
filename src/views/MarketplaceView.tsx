import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/mockData';
import { Product, ViewScreen } from '../types';
import { Filter, Star, ChevronDown, Sparkles, Layers, SlidersHorizontal, ArrowLeft, ArrowRight } from 'lucide-react';

interface MarketplaceViewProps {
  onSelectProduct: (productId: string) => void;
  onNavigate: (view: ViewScreen) => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  onSelectProduct,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [sampleOnly, setSampleOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('New Arrivals');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const categories = ['All Categories', 'Outerwear', 'Shirting', 'Knitwear', 'Suiting', 'Accessories'];
  const fabricTypes = ['Merino Wool', 'Egyptian Cotton', 'Cashmere Blend', 'Technical Silk', 'Heavyweight Linen'];

  const toggleFabric = (fabric: string) => {
    if (selectedFabrics.includes(fabric)) {
      setSelectedFabrics(selectedFabrics.filter((f) => f !== fabric));
    } else {
      setSelectedFabrics([...selectedFabrics, fabric]);
    }
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'All Categories' && p.category !== selectedCategory) {
        return false;
      }
      // Fabric filter
      if (selectedFabrics.length > 0 && !selectedFabrics.includes(p.fabricType)) {
        return false;
      }
      // Price filter
      if (p.price > maxPrice) {
        return false;
      }
      // Sample filter
      if (sampleOnly && !p.sampleAvailable) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      if (sortBy === 'Customer Rating') return b.rating - a.rating;
      return 0; // Default new arrivals
    });
  }, [selectedCategory, selectedFabrics, maxPrice, sampleOnly, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* 1. Header with Title, Count, & Sort matching Screenshot 3 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#EBE6DE]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#8C6D37]">
            Curated Wardrobe
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] font-normal tracking-tight mt-1">
            Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-[#7A746B] mt-1">
            Showing {filteredProducts.length} refined selections
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="md:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-xs font-medium text-[#1A1A1A]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 bg-white border border-[#E5E0D8] rounded-xl px-3.5 py-2 text-xs">
            <span className="text-[#8C8275] font-mono uppercase text-[10px]">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-medium text-[#1A1A1A] focus:outline-none cursor-pointer pr-1"
            >
              <option value="New Arrivals">New Arrivals</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
              <option value="Customer Rating">Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. Main Layout: Sidebar Filters + Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Filters matching Screenshot 3 */}
        <aside
          className={`md:col-span-3 space-y-8 bg-white p-6 rounded-2xl border border-[#E8E3DA] shadow-xs ${
            mobileFiltersOpen ? 'block' : 'hidden md:block'
          }`}
        >
          {/* Category Section */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs text-[#1A1A1A] font-semibold uppercase tracking-wider pb-2 border-b border-[#F2ECE1]">
              CATEGORY
            </h3>
            <div className="space-y-2 text-xs">
              {categories.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-2.5 text-[#5A544C] hover:text-[#1A1A1A] cursor-pointer"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    className="accent-[#1A1A1A] w-4 h-4 rounded"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Fabric Type Section */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs text-[#1A1A1A] font-semibold uppercase tracking-wider pb-2 border-b border-[#F2ECE1]">
              FABRIC TYPE
            </h3>
            <div className="space-y-2 text-xs">
              {fabricTypes.map((fabric) => (
                <label
                  key={fabric}
                  className="flex items-center gap-2.5 text-[#5A544C] hover:text-[#1A1A1A] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedFabrics.includes(fabric)}
                    onChange={() => toggleFabric(fabric)}
                    className="accent-[#8C6D37] w-4 h-4 rounded"
                  />
                  <span>{fabric}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#F2ECE1]">
              <h3 className="font-mono text-xs text-[#1A1A1A] font-semibold uppercase tracking-wider">
                PRICE RANGE
              </h3>
              <span className="font-mono text-xs text-[#8C6D37] font-semibold">
                Up to ${maxPrice}
              </span>
            </div>
            <input
              type="range"
              min="150"
              max="1200"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#1A1A1A] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#8C8275]">
              <span>$150</span>
              <span>$600</span>
              <span>$1,200+</span>
            </div>
          </div>

          {/* Sample Available Filter */}
          <div className="pt-2 border-t border-[#F2ECE1]">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-mono uppercase text-[#1A1A1A] font-medium">
                Sample Available Only
              </span>
              <input
                type="checkbox"
                checked={sampleOnly}
                onChange={(e) => setSampleOnly(e.target.checked)}
                className="accent-[#8C6D37] w-4 h-4 rounded"
              />
            </label>
          </div>

          {/* Reset Filters */}
          <button
            onClick={() => {
              setSelectedCategory('All Categories');
              setSelectedFabrics([]);
              setMaxPrice(1200);
              setSampleOnly(false);
            }}
            className="w-full py-2 bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#7A746B] text-[11px] font-mono uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </aside>

        {/* Right Product Grid */}
        <main className="md:col-span-9 space-y-8">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E8E3DA] p-12 text-center space-y-3">
              <h3 className="font-serif text-2xl text-[#1A1A1A]">No matches found</h3>
              <p className="text-xs text-[#7A746B]">
                Try adjusting your price range or clearing fabric filters to view more garments.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All Categories');
                  setSelectedFabrics([]);
                  setMaxPrice(1200);
                  setSampleOnly(false);
                }}
                className="mt-4 px-5 py-2 bg-[#1A1A1A] text-white text-xs font-mono uppercase rounded-lg"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product.id)}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#E8E3DA] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  {/* Photo with Badge */}
                  <div className="relative aspect-3/4 overflow-hidden bg-[#F3EFE9]">
                    <img
                      src={product.images.primary}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />

                    {/* SAMPLE AVAILABLE Badge matching Screenshot 3 */}
                    {product.sampleAvailable && (
                      <span className="absolute top-3 left-3 bg-[#FAF9F6]/95 backdrop-blur-xs text-[#1A1A1A] font-mono text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md border border-[#E0DACF] shadow-xs">
                        SAMPLE AVAILABLE
                      </span>
                    )}

                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="bg-[#1A1A1A] text-[#FAF9F6] text-[11px] font-mono px-3 py-1.5 rounded-full shadow-md">
                        View Details →
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#8C8275] mb-1">
                        <span className="font-mono">{product.fabricType}</span>
                        <div className="flex items-center gap-1 text-[#8C6D37]">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="font-mono font-medium">{product.rating}</span>
                          <span className="text-[10px] text-[#A39C90]">({product.reviewsCount})</span>
                        </div>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-[#1A1A1A] group-hover:text-[#8C6D37] transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#736C61] mt-0.5">{product.subtitle}</p>
                    </div>

                    <div className="pt-3 border-t border-[#F5F2EB] flex items-center justify-between">
                      <span className="text-xs font-mono uppercase text-[#8C8275]">
                        {product.colors.length} {product.colors.length === 1 ? 'Color' : 'Colors'}
                      </span>
                      <span className="font-serif text-lg font-bold text-[#1A1A1A]">
                        ${product.price}.00
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination matching Screenshot 3: < (1) 2 3 ... > */}
          <div className="pt-8 border-t border-[#EBE6DE] flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-[#E5E0D8] text-[#5A544C] disabled:opacity-40 hover:bg-[#F2ECE1] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-lg font-mono text-xs font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white border border-[#E5E0D8] text-[#5A544C] hover:bg-[#F2ECE1]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
              disabled={currentPage === 3}
              className="p-2 rounded-lg border border-[#E5E0D8] text-[#5A544C] disabled:opacity-40 hover:bg-[#F2ECE1] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
