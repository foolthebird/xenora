import React from 'react';
import { X, ShoppingCart, ShieldCheck, Zap, Box } from 'lucide-react';

const ProductModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop with Blur */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in" 
        onClick={onClose} 
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#0a0a0c] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-scale-up">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 bg-black/50 text-white hover:text-nexus-blue rounded-full border border-white/10 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left: Image Sector */}
        <div className="w-full md:w-1/2 h-[300px] md:h-auto relative bg-[#111]">
          <img
            src={product.img || product.product_photo || "https://via.placeholder.com/800x600?text=XP-Bird"}
            alt={product.title || product.product_name}
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0a0a0c]" />
        </div>

        {/* Right: Info Sector */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
          <div className="mb-6">
            <span className="text-nexus-blue font-mono text-[10px] tracking-[0.3em] uppercase border border-nexus-blue/30 px-3 py-1 rounded-full mb-4 inline-block">
              {product.category || "General Gear"}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none mb-2">
              {product.title || product.product_name}
            </h2>
            <p className="text-2xl font-mono font-bold text-white/90">
              Ksh {parseFloat(product.price || product.product_cost).toLocaleString()}
            </p>
          </div>

          {/* Description */}
          <div className="flex-1 mb-8">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Box size={14} /> Product Intelligence
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              {product.product_description || "No tactical data available for this unit. High-performance guaranteed by Nexus Hub engineering."}
            </p>
          </div>

          {/* Features / Specs Mini-Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <ShieldCheck className="text-nexus-blue mb-1" size={16} />
              <p className="text-[10px] text-gray-500 uppercase font-bold">Warranty</p>
              <p className="text-xs text-white">24 Months Sync</p>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <Zap className="text-nexus-blue mb-1" size={16} />
              <p className="text-[10px] text-gray-500 uppercase font-bold">Delivery</p>
              <p className="text-xs text-white">Instant Portal</p>
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="w-full bg-nexus-blue text-black font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-white hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(0,242,255,0.2)]"
          >
            <ShoppingCart size={20} /> Add to Neural Link
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;