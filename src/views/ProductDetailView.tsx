import React, { useState } from 'react';
import { Product, FabricSwatch, ViewScreen } from '../types';
import { PRODUCTS, FABRIC_SWATCHES } from '../data/mockData';
import { ShoppingBag, Star, Layers, MapPin, Check, ArrowLeft, Ruler, Sparkles, ChevronRight, ShieldCheck } from 'lucide-react';

interface ProductDetailViewProps {
  productId: string;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onAddSwatchToCart: (swatch: FabricSwatch) => void;
  onSelectProduct: (productId: string) => void;
  onNavigate: (view: ViewScreen) => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  productId,
  onAddToCart,
  onAddSwatchToCart,
  onSelectProduct,
  onNavigate,
  onOpenSizeGuide
}) => {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Default');
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[1] || product.sizes[0] || 'M');
  const [activeImageKey, setActiveImageKey] = useState<'primary' | 'macroWeave' | 'craftDetail'>('primary');
  const [addedAnimation, setAddedAnimation] = useState(false);

  // Find associated fabric swatch for Lab Specs
  const matchingSwatch = FABRIC_SWATCHES.find((s) => s.code === product.fabricCode) || FABRIC_SWATCHES[0];

  // Related products crafted from same cloth
  const relatedProducts = PRODUCTS.filter((p) => product.relatedProductIds?.includes(p.id));

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Breadcrumb / Back button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('marketplace')}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#736C61] hover:text-[#1A1A1A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </button>

        <div className="text-xs font-mono text-[#8C8275] flex items-center gap-1.5">
          <span>{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1A1A1A] font-semibold">{product.name}</span>
        </div>
      </div>

      {/* 1. Main Product Gallery & Details matching Screenshot 4 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large View */}
          <div className="relative aspect-4/5 rounded-2xl overflow-hidden bg-[#F3EFE9] border border-[#E8E3DA] shadow-sm">
            <img
              src={product.images[activeImageKey]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
              referrerPolicy="no-referrer"
            />

            {/* Macro Angle Indicator */}
            <div className="absolute top-4 left-4 bg-[#141311]/85 backdrop-blur-xs text-[#FAF9F6] font-mono text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-md">
              {activeImageKey === 'primary' && 'Garment Profile'}
              {activeImageKey === 'macroWeave' && 'Macro 10x Textile Scan'}
              {activeImageKey === 'craftDetail' && 'Hand-Finished Detail'}
            </div>
          </div>

          {/* 3 Thumbnails (Main, Macro Weave, Craft Detail) matching Screenshot 4 */}
          <div className="grid grid-cols-3 gap-3.5">
            {[
              { key: 'primary', label: 'Garment Fit', img: product.images.primary },
              { key: 'macroWeave', label: 'Fabric Weave', img: product.images.macroWeave },
              { key: 'craftDetail', label: 'Sartorial Detail', img: product.images.craftDetail }
            ].map((thumb) => (
              <button
                key={thumb.key}
                onClick={() => setActiveImageKey(thumb.key as any)}
                className={`relative aspect-4/3 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                  activeImageKey === thumb.key
                    ? 'border-[#1A1A1A] ring-2 ring-[#1A1A1A]/30 shadow-xs'
                    : 'border-[#E0DACF] opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={thumb.img}
                  alt={thumb.label}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-1 left-1 bg-[#1A1A1A]/80 text-[#FAF9F6] text-[9px] font-mono px-1.5 py-0.5 rounded">
                  {thumb.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Info Column matching Screenshot 4 */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            {/* Title & Price */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C6D37]">
                  {product.labSpecs.weaveType}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-[#8C6D37]">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-mono font-bold">{product.rating}</span>
                  <span className="text-[#8C8275]">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-semibold leading-tight">
                {product.name}
              </h1>

              <p className="mt-3 text-sm text-[#666056] leading-relaxed">
                {product.description}
              </p>

              <div className="mt-4">
                <span className="font-serif text-3xl font-bold text-[#1A1A1A]">
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Color Swatch Selector */}
            <div className="space-y-2.5 pt-4 border-t border-[#EBE6DE]">
              <div className="flex justify-between text-xs">
                <span className="font-mono uppercase text-[#736C61]">Color:</span>
                <span className="font-semibold text-[#1A1A1A]">{selectedColor}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const isSelected = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#1A1A1A] ring-2 ring-[#1A1A1A]/40 scale-110 shadow-xs'
                          : 'border-[#CCC4B6] hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {isSelected && (
                        <Check
                          className={`w-4 h-4 ${
                            color.name === 'Pristine White' || color.name === 'Optic White'
                              ? 'text-black'
                              : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5 pt-4 border-t border-[#EBE6DE]">
              <div className="flex justify-between text-xs">
                <span className="font-mono uppercase text-[#736C61]">Size:</span>
                <button
                  onClick={onOpenSizeGuide}
                  className="font-mono text-[#8C6D37] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-sm'
                          : 'bg-white border border-[#E5E0D8] text-[#3E3A33] hover:border-[#CCC4B6]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons matching Screenshot 4: Add to Bag + Find in Store */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleAdd}
                id="product-add-to-bag-btn"
                className="w-full bg-[#1A1A1A] hover:bg-[#33312E] text-[#FAF9F6] py-4 px-6 rounded-xl font-medium text-xs sm:text-sm uppercase tracking-[0.16em] flex items-center justify-center gap-2.5 transition-all shadow-md active:scale-[0.99] cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{addedAnimation ? 'Added to Bag ✓' : 'Add to Bag'}</span>
              </button>

              <button
                onClick={() => alert('Atelier Flagships: Madison Ave New York, Via Montenapoleone Milan, Bond Street London.')}
                className="w-full bg-white hover:bg-[#FAF7F2] text-[#1A1A1A] border border-[#D5CEC2] py-3.5 px-6 rounded-xl font-medium text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#8C8275]" />
                <span>Find in Store</span>
              </button>
            </div>
          </div>

          {/* Guarantee pill */}
          <div className="bg-[#F6F3EC] p-3.5 rounded-xl border border-[#E8E2D6] flex items-center gap-3 text-xs text-[#6B655D]">
            <ShieldCheck className="w-5 h-5 text-[#8C6D37] shrink-0" />
            <span>Complimentary custom tailoring on sleeve & collar length upon request.</span>
          </div>
        </div>
      </div>

      {/* 2. ATELIER LAB SPECS Section matching Screenshot 4 */}
      <section className="bg-white rounded-3xl border border-[#E8E3DA] p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Specs Text */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[#C9A96E] font-mono text-xs uppercase tracking-[0.25em] font-semibold">
                ATELIER LAB SPECS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1A1A] mt-1">
                Not Sure About the Fabric?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#6E675D] leading-relaxed max-w-xl">
                We believe in complete transparency. Our {product.subtitle} is engineered for a precise balance of drape, breathability, and durability.
              </p>
            </div>

            {/* Spec Attributes matching Screenshot 4 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#FAF8F4] p-4 rounded-xl border border-[#EFECE5]">
                <span className="font-mono text-[10px] uppercase text-[#8C8275] block">Material Spec</span>
                <strong className="font-serif text-sm text-[#1A1A1A] mt-1 block">
                  {product.labSpecs.material.split('(')[0]}
                </strong>
              </div>

              <div className="bg-[#FAF8F4] p-4 rounded-xl border border-[#EFECE5]">
                <span className="font-mono text-[10px] uppercase text-[#8C8275] block">Fabric Weight</span>
                <strong className="font-serif text-sm text-[#1A1A1A] mt-1 block">
                  {product.labSpecs.weightLabel}
                </strong>
              </div>

              <div className="bg-[#FAF8F4] p-4 rounded-xl border border-[#EFECE5]">
                <span className="font-mono text-[10px] uppercase text-[#8C8275] block">Breathability</span>
                <div className="mt-1 space-y-1">
                  <span className="font-serif text-sm text-[#1A1A1A] font-semibold">
                    {product.labSpecs.breathabilityIndex} ({product.labSpecs.breathabilityScore}%)
                  </span>
                  {/* Visual Segmented Bar */}
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((seg) => (
                      <div
                        key={seg}
                        className={`h-1.5 flex-1 rounded-full ${
                          seg <= 4 ? 'bg-[#4E6B50]' : 'bg-[#D5CEC2]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Order Fabric Sample Button (Gold/Mustard button) matching Screenshot 4 */}
            <div className="pt-2">
              <button
                onClick={() => onAddSwatchToCart(matchingSwatch)}
                id="product-order-fabric-sample-btn"
                className="bg-[#C9A96E] hover:bg-[#B59356] text-[#141311] px-7 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-[0.16em] transition-all flex items-center gap-2.5 shadow-xs cursor-pointer active:scale-[0.98]"
              >
                <Layers className="w-4 h-4" />
                <span>Order a Fabric Sample ($5.00)</span>
              </button>
            </div>
          </div>

          {/* Right Macro 3D textile weave close-up shot matching Screenshot 4 */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden aspect-4/3 bg-[#F0ECE4] border border-[#E5E0D8] shadow-inner group">
              <img
                src={product.images.macroWeave}
                alt="Macro Textile Structure"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter contrast-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/70 via-transparent to-transparent flex items-end p-4">
                <div className="text-white text-xs">
                  <span className="font-mono text-[10px] text-[#D8BC80] block">CODE: {product.fabricCode}</span>
                  <span className="font-serif font-medium text-sm">Biella Mill Micro-Structure Scan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CRAFTED FROM THE SAME CLOTH matching Screenshot 4 */}
      {relatedProducts && relatedProducts.length > 0 && (
        <section className="space-y-6">
          <div className="border-b border-[#EBE6DE] pb-4 flex items-center justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C6D37]">
                Matching Textiles
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#1A1A1A] mt-0.5">
                Crafted from the Same Cloth
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectProduct(rel.id)}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E8E3DA] p-3 shadow-xs hover:shadow-lg transition-all cursor-pointer flex gap-4 items-center"
              >
                <img
                  src={rel.images.primary}
                  alt={rel.name}
                  className="w-20 h-24 rounded-xl object-cover bg-[#F3EFE9] shrink-0 group-hover:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-mono text-[10px] text-[#8C8275] uppercase">{rel.fabricCode}</span>
                  <h4 className="font-serif text-base font-semibold text-[#1A1A1A] group-hover:text-[#8C6D37] truncate">
                    {rel.name}
                  </h4>
                  <p className="font-serif text-sm font-bold text-[#1A1A1A] mt-1">
                    ${rel.price}.00
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
