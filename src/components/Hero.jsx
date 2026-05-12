const Hero = ({ onAddToCart }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl h-[350px] flex items-center p-12 bg-black/40 border border-white/5">
      <div className="relative z-10 max-w-xl">
        <span className="text-nexus-blue font-bold tracking-widest text-sm mb-4 block uppercase">Top Recommendation</span>
        <h2 className="font-orbitron text-5xl font-bold mb-4 leading-tight">CYBERPUNK 2077</h2>
        <p className="text-gray-400 mb-6 font-medium">Experience the future of RPGs. Now optimized for Next-Gen hardware.</p>
        <button 
          onClick={onAddToCart}
          className="bg-nexus-blue hover:bg-white text-black font-black px-8 py-3 rounded-full transition transform hover:scale-105 cursor-pointer uppercase text-xs tracking-widest"
        >
          ADD TO CART - $29.99
        </button>
      </div>
    </div>
  );
};

export default Hero;