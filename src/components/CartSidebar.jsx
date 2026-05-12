import React from "react";
import { X, Trash2, ShoppingBag, ExternalLink } from "lucide-react";

const CartSidebar = ({ isOpen, onClose, cart, setCart, onInitializePayment }) => {
  const total = cart.reduce((sum, item) => sum + Number(item.price ?? 0), 0);

  const removeLine = (lineId) => {
    setCart((prev) => prev.filter((item) => item.lineId !== lineId));
  };

  const handlePay = () => {
    onInitializePayment?.();
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />

      <div
        className={`fixed inset-y-0 right-0 z-[100] flex w-full max-w-[400px] transform flex-col border-l border-white/10 bg-nexus-bg/95 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col p-8">
          <div className="mb-10 flex items-center justify-between border-b border-white/5 pb-6">
            <div className="flex items-center gap-3">
              <ShoppingBag className="text-nexus-blue" size={24} />
              <h3 className="font-orbitron text-xl font-bold uppercase italic tracking-tighter text-white">
                Neural Cart
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full p-2 text-gray-500 transition-all hover:bg-white/5 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          <div className="custom-scrollbar flex flex-1 flex-col space-y-4 overflow-y-auto pr-2">
            {cart.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center italic opacity-20">
                <ShoppingBag size={48} className="mb-4" />
                <p className="font-orbitron text-sm tracking-widest">Neural wallet empty...</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.lineId}
                  className="group flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4 transition-all hover:border-nexus-blue/30"
                >
                  <div className="min-w-0 flex flex-col pr-2">
                    <span className="truncate text-sm font-bold uppercase tracking-tight text-white">
                      {item.title || item.name}
                    </span>
                    <span className="mt-1 font-mono text-xs font-bold text-nexus-blue">
                      Ksh {Number(item.price ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(item.lineId)}
                    className="shrink-0 cursor-pointer rounded-lg p-2 text-gray-600 transition-all hover:bg-nexus-danger/10 hover:text-nexus-danger"
                    title="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="mt-8 border-t border-white/10 pt-8">
            <div className="mb-6 flex items-end justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                  Total (KES)
                </span>
                <span className="text-[10px] font-bold uppercase tracking-tighter text-white/40">
                  Review in payment window
                </span>
              </div>
              <span className="font-black tracking-tighter text-nexus-blue drop-shadow-[0_0_15px_rgba(0,242,255,0.4)] text-3xl">
                {total.toLocaleString()}
              </span>
            </div>

            <button
              type="button"
              disabled={cart.length === 0}
              onClick={handlePay}
              className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl py-5 font-orbitron text-sm font-black uppercase tracking-[0.2em] shadow-lg transition-all active:scale-95 ${
                cart.length > 0
                  ? "bg-nexus-blue text-black shadow-nexus-blue/20 hover:bg-white"
                  : "cursor-not-allowed border border-white/5 bg-white/5 text-gray-600"
              }`}
            >
              <ExternalLink size={18} aria-hidden />
              Initialize payment
            </button>
            <p className="mt-3 text-center text-[10px] text-zinc-500">
              Opens checkout in a new tab. Allow pop-ups if nothing appears.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
