import React, { useState, useEffect, useRef, useMemo } from 'react';
import axios from 'axios';
import { Plus, WifiOff, Loader2, Gamepad2, Star, Sparkles } from 'lucide-react';
import { PaginationFooter } from './PaginationFooter';

function matchesCatalogSearch(game, needle) {
  if (!needle) return true;
  const blob = [
    game.product_name,
    game.category,
    String(game.product_cost ?? ''),
    game.product_description,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return blob.includes(needle);
}

const GRID_PAGE_SIZE = 8;

const TrendingTitles = ({ onAddToCart, onOpenModal, activeTab, searchQuery = '' }) => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [gridPage, setGridPage] = useState(1);
  
  // NEW: Ref to control the carousel
  const carouselRef = useRef(null);
  const img_url = "http://johnson.alwaysdata.net/static/images/";

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://johnson.alwaysdata.net/api/get_product_details");
        const filteredData = activeTab === 'home' 
          ? response.data 
          : response.data.filter(item => item.category === activeTab);
        setGames(filteredData);
        setLoading(false);
      } catch (err) {
        console.error("Link Failure:", err);
        setError("Neural link severed. Cannot fetch titles.");
        setLoading(false);
      }
    };
    fetchGames();
  }, [activeTab]);

  const needle = searchQuery.trim().toLowerCase();
  const visibleGames = useMemo(
    () => games.filter((g) => matchesCatalogSearch(g, needle)),
    [games, needle]
  );

  const showFeaturedCarousel = activeTab === "home" && !needle;
  const featuredGames = showFeaturedCarousel ? visibleGames.slice(0, 3) : [];
  const regularGames = showFeaturedCarousel ? visibleGames.slice(3) : visibleGames;

  const gridPageCount = Math.max(1, Math.ceil(regularGames.length / GRID_PAGE_SIZE));
  const effectiveGridPage = Math.min(Math.max(1, gridPage), gridPageCount);

  const pagedRegularGames = useMemo(() => {
    const start = (effectiveGridPage - 1) * GRID_PAGE_SIZE;
    return regularGames.slice(start, start + GRID_PAGE_SIZE);
  }, [regularGames, effectiveGridPage]);

  // Auto-scroll featured carousel (only when home + no search + ref mounted)
  useEffect(() => {
    if (activeTab !== "home" || needle || games.length <= 1) return;

    const interval = setInterval(() => {
      if (carouselRef.current && carouselRef.current.children.length > 0) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        const cardWidth = carouselRef.current.children[0].clientWidth + 24; // Card width + gap
        
        // If we hit the end, loop back to the start smoothly
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Otherwise, scroll one card over
          carouselRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
      }
    }, 4000); // 4000ms = 4 seconds per slide

    return () => clearInterval(interval);
  }, [games, activeTab, needle]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-32 text-nexus-blue animate-pulse">
      <Loader2 className="animate-spin mb-6" size={48} />
      <p className="font-orbitron text-xs tracking-[0.5em] uppercase text-nexus-blue/80">Syncing Nexus Data...</p>
    </div>
  );

  if (error) return (
    <div className="text-center py-24 mx-4 mt-12 bg-red-500/5 border border-red-500/20 rounded-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-red-500/10 animate-pulse mix-blend-overlay"></div>
      <WifiOff className="mx-auto mb-4 text-red-500 opacity-80" size={48} />
      <p className="font-orbitron text-sm uppercase tracking-widest text-red-400">{error}</p>
    </div>
  );

  return (
    <div className="mt-8 px-4 sm:px-6 lg:px-8 pb-20 max-w-7xl mx-auto">
      
      {/* FEATURED CAROUSEL */}
      {featuredGames.length > 0 && showFeaturedCarousel && (
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="text-nexus-blue" size={24} />
            <h3 className="font-orbitron text-2xl font-black tracking-widest text-white uppercase">
              Featured Drops
            </h3>
          </div>

          {/* Attached the ref here */}
          <div 
            ref={carouselRef}
            className="flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory hide-scrollbar scroll-smooth"
          >
            {featuredGames.map((game) => (
              <div 
                key={game.id}
                onClick={() => onOpenModal({ ...game, title: game.product_name, price: game.product_cost, img: img_url + game.product_photo })}
                className="snap-center shrink-0 w-[85vw] sm:w-[600px] h-[350px] sm:h-[400px] relative rounded-2xl overflow-hidden cursor-pointer group border border-white/10 hover:border-nexus-blue/50 transition-all duration-500"
              >
                <img 
                  src={img_url + game.product_photo} 
                  alt={game.product_name}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=IMAGE+NOT+FOUND'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
                
                <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-nexus-blue text-black text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">Top Rated</span>
                    <span className="text-gray-300 text-xs font-mono uppercase tracking-widest border border-white/20 px-3 py-1 rounded-sm backdrop-blur-sm">{game.category}</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-xl">
                    {game.product_name}
                  </h2>
                  <div className="flex items-center justify-between">
                    <p className="text-nexus-blue font-mono text-xl font-bold">
                      Ksh {parseFloat(game.product_cost).toLocaleString()}
                    </p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart({ ...game, title: game.product_name, price: game.product_cost, img: img_url + game.product_photo });
                      }}
                      className="bg-white/10 hover:bg-nexus-blue hover:text-black text-white backdrop-blur-md border border-white/20 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                      <Plus size={16} /> Secure Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* THE ARMORY GRID */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <Gamepad2 className="text-nexus-blue" size={24} />
          <h3 className="font-orbitron text-xl font-bold tracking-widest text-white uppercase">
            {activeTab === 'home' ? 'All Titles' : `${activeTab} Sector`}
          </h3>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-nexus-blue/50 to-transparent ml-4" />
        </div>

        {needle && (
          <p className="mb-4 font-mono text-xs text-nexus-blue/90">
            {visibleGames.length} match{visibleGames.length === 1 ? '' : 'es'} for &quot;{searchQuery.trim()}&quot;
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {regularGames.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-white/10 bg-[#0a0a0c]/80 py-16 text-center">
              <p className="font-orbitron text-sm uppercase tracking-widest text-zinc-500">
                {needle ? 'No titles match that signal.' : 'No titles in this sector.'}
              </p>
              {needle ? (
                <p className="mt-2 text-xs text-zinc-600">Try another keyword or clear the search bar.</p>
              ) : null}
            </div>
          ) : (
            pagedRegularGames.map((game) => (
            <div 
              key={game.id} 
              onClick={() => onOpenModal({ ...game, title: game.product_name, price: game.product_cost, img: img_url + game.product_photo })}
              className="group relative bg-[#0a0a0c] rounded-xl border border-white/5 hover:border-nexus-blue/40 transition-all duration-300 overflow-hidden cursor-pointer shadow-lg hover:shadow-nexus-blue/10 flex flex-col h-full"
            >
              <div className="aspect-[16/10] overflow-hidden relative border-b border-white/5">
                <img 
                  src={img_url + game.product_photo} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" 
                  alt={game.product_name}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=NEXUS'; }}
                />
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm border border-nexus-blue/30 px-3 py-1.5 rounded-lg z-10">
                  <span className="text-nexus-blue font-bold text-xs font-mono">
                    Ksh {parseFloat(game.product_cost).toLocaleString()}
                  </span>
                </div>
              </div>
              
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[9px] text-gray-500 font-bold tracking-[0.2em] uppercase">{game.category || "NEXUS HUB"}</p>
                  <div className="flex text-yellow-500">
                    <Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} className="text-gray-600" />
                  </div>
                </div>
                <h4 className="text-lg font-black text-white leading-tight uppercase tracking-tight mb-4 line-clamp-2">
                  {game.product_name}
                </h4>
                <div className="mt-auto pt-4 border-t border-white/5">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart({ ...game, title: game.product_name, price: game.product_cost, img: img_url + game.product_photo });
                    }}
                    className="w-full py-3 rounded-lg bg-[#111] border border-white/10 text-gray-300 text-[11px] font-bold uppercase tracking-widest hover:bg-nexus-blue hover:text-black hover:border-nexus-blue transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(0,242,255,0.2)]"
                  >
                    <Plus size={16} className="transition-transform group-hover:rotate-90" /> Add to Neural Link
                  </button>
                </div>
              </div>
            </div>
            ))
          )
        }
        </div>

        <PaginationFooter
          page={gridPage}
          pageCount={gridPageCount}
          onPageChange={setGridPage}
        />
      </div>
      <style dangerouslySetInnerHTML={{__html: `.hide-scrollbar::-webkit-scrollbar { display: none; } .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}} />
    </div>
  );
};

export default TrendingTitles;