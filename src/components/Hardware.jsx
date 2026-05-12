import React, { useCallback, useMemo, useState } from "react";
import { Cpu, ShoppingCart, HardDrive, ImageIcon } from "lucide-react";
import { PaginationFooter } from "./PaginationFooter";

/**
 * Manual inventory — imagery uses stable CDN URLs with onError fallback to Picsum.
 */
const MANUAL_HARDWARE = [
  {
    id: "m1",
    product_name: "NVIDIA RTX 5090 Founders Edition",
    product_cost: "285000",
    category: "GPU",
    product_photo:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=880&q=82",
  },
  {
    id: "m2",
    product_name: "AMD Ryzen 9 9950X",
    product_cost: "95000",
    category: "CPU",
    product_photo:
      "https://images.unsplash.com/photo-1555617981-dac3880eac96?auto=format&fit=crop&w=880&q=82",
  },
  {
    id: "m3",
    product_name: "Corsair 64GB DDR5-6000 Kit",
    product_cost: "42000",
    category: "Memory",
    product_photo:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=880&q=82",
  },
  {
    id: "m4",
    product_name: 'LG UltraGear 32" OLED',
    product_cost: "118000",
    category: "Display",
    product_photo:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=880&q=82",
  },
  {
    id: "m5",
    product_name: "SteelSeries Arctis Nova Pro",
    product_cost: "28000",
    category: "Audio",
    product_photo:
      "https://images.unsplash.com/photo-1546435770-a3e426bf4727?auto=format&fit=crop&w=880&q=82",
  },
  {
    id: "m6",
    product_name: "Keychron Q1 Pro Barebones",
    product_cost: "16500",
    category: "Peripherals",
    product_photo:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=880&q=82",
  },
  {
    id: "m7",
    product_name: "Samsung 990 PRO 4TB NVMe SSD",
    product_cost: "62000",
    category: "Storage",
    product_photo: "https://picsum.photos/seed/xpssd990/880/660",
  },
  {
    id: "m8",
    product_name: "Fractal Design North (Charcoal)",
    product_cost: "18500",
    category: "Case",
    product_photo: "https://picsum.photos/seed/xpfractalnorth/880/660",
  },
  {
    id: "m9",
    product_name: "Seasonic Vertex GX-1200 (ATX 3.0)",
    product_cost: "24500",
    category: "Power",
    product_photo: "https://picsum.photos/seed/xpseasonicvx/880/660",
  },
  {
    id: "m10",
    product_name: "ASUS ROG Crosshair X670E Hero",
    product_cost: "78000",
    category: "Motherboard",
    product_photo: "https://picsum.photos/seed/xpasusx670e/880/660",
  },
  {
    id: "m11",
    product_name: "Noctua NH-D15 chromax.black",
    product_cost: "11200",
    category: "Cooling",
    product_photo: "https://picsum.photos/seed/xpnoctuad15/880/660",
  },
  {
    id: "m12",
    product_name: "Logitech G Pro X Superlight 2",
    product_cost: "15200",
    category: "Peripherals",
    product_photo: "https://picsum.photos/seed/xpgprosl2/880/660",
  },
  {
    id: "m13",
    product_name: "Elgato 4K60 Pro MK.2 capture card",
    product_cost: "19800",
    category: "Streaming",
    product_photo: "https://picsum.photos/seed/xpelgato4k/880/660",
  },
  {
    id: "m14",
    product_name: "ASUS ROG Swift OLED 34\" (WQHD 240Hz)",
    product_cost: "142000",
    category: "Display",
    product_photo: "https://picsum.photos/seed/xprogoled34/880/660",
  },
  {
    id: "m15",
    product_name: "Corsair iCUE LINK H150i RGB AIO",
    product_cost: "19500",
    category: "Cooling",
    product_photo: "https://picsum.photos/seed/xpcorsairaio/880/660",
  },
];

const HW_PAGE_SIZE = 6;

function openHardwareNeuralPayload(item) {
  return {
    id: item.id,
    title: item.product_name,
    product_name: item.product_name,
    price: item.product_cost,
    product_cost: item.product_cost,
    img: item.product_photo,
    category: item.category,
    product_description: `${item.category} · Manual hardware shelf. Verify specs with the vendor before purchase.`,
  };
}

function HardwareProductImage({ item }) {
  const onError = useCallback(
    (e) => {
      const el = e.currentTarget;
      if (el.dataset.fallback === "1") return;
      el.dataset.fallback = "1";
      el.removeAttribute("srcset");
      el.src = `https://picsum.photos/seed/${encodeURIComponent(item.id)}/880/660`;
    },
    [item.id]
  );

  return (
    <img
      src={item.product_photo}
      alt={item.product_name}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={onError}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

const Hardware = ({ onAddToCart, onOpenModal, searchQuery = "" }) => {
  const [page, setPage] = useState(1);
  const needle = searchQuery.trim().toLowerCase();
  const items = useMemo(() => {
    if (!needle) return MANUAL_HARDWARE;
    return MANUAL_HARDWARE.filter((item) => {
      const blob = [item.product_name, item.category, String(item.product_cost ?? "")]
        .join(" ")
        .toLowerCase();
      return blob.includes(needle);
    });
  }, [needle]);

  const pageCount = Math.max(1, Math.ceil(items.length / HW_PAGE_SIZE));
  const effectivePage = Math.min(Math.max(1, page), pageCount);

  const pagedItems = useMemo(() => {
    const start = (effectivePage - 1) * HW_PAGE_SIZE;
    return items.slice(start, start + HW_PAGE_SIZE);
  }, [items, effectivePage]);

  return (
    <div className="mx-auto mt-8 max-w-6xl animate-fade-in px-2 sm:px-4">
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl border border-[var(--xp-signal)]/40 bg-[var(--xp-signal)]/5 p-3 shadow-[0_0_24px_rgba(255,107,53,0.15)]">
            <Cpu className="text-[var(--xp-signal)]" size={28} />
          </div>
          <div className="text-left">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--xp-signal)]">
              Manual shelf
            </p>
            <h3 className="font-display text-2xl font-black tracking-tight text-white">
              Hardware Armory
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-500">
              Hand-curated SKUs. Images load from the public web; if a host blocks hotlinking, the
              card swaps to a neutral fallback automatically.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono text-xs text-zinc-500 sm:self-end">
          <HardDrive size={14} className="text-[var(--xp-signal)]" />
          <span>
            {needle
              ? `Matches · ${items.length} / ${MANUAL_HARDWARE.length} SKUs`
              : `Local manifest · ${MANUAL_HARDWARE.length} SKUs`}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {items.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-white/10 bg-zinc-900/40 py-16 text-center">
            <p className="text-sm text-zinc-500">
              No hardware matches &quot;{searchQuery.trim()}&quot;. Clear the search or try another
              keyword.
            </p>
          </div>
        ) : (
          pagedItems.map((item) => (
          <article
            key={item.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpenModal?.(openHardwareNeuralPayload(item))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenModal?.(openHardwareNeuralPayload(item));
              }
            }}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-zinc-900/90 to-black/80 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[var(--xp-signal)]/35 hover:shadow-[0_0_40px_rgba(255,107,53,0.12)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
              <HardwareProductImage item={item} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/10 bg-black/60 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-300 backdrop-blur-sm">
                <ImageIcon size={12} className="text-[var(--xp-signal)]" />
                CDN
              </span>
            </div>
            <div className="flex flex-col gap-4 p-5 text-left">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--xp-signal)]">
                  {item.category}
                </p>
                <h4 className="text-lg font-bold leading-snug text-white">{item.product_name}</h4>
                <p className="mt-2 font-mono text-sm text-zinc-400">
                  Ksh {parseFloat(item.product_cost).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart({
                    ...item,
                    title: item.product_name,
                    price: item.product_cost,
                    img: item.product_photo,
                  });
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--xp-signal)]/40 bg-[var(--xp-signal)]/15 py-3 text-sm font-bold uppercase tracking-wider text-[var(--xp-signal)] transition-colors hover:bg-[var(--xp-signal)] hover:text-black"
              >
                <ShoppingCart size={18} />
                Add to cart
              </button>
            </div>
          </article>
            ))
          )
        }
        </div>

        <PaginationFooter page={page} pageCount={pageCount} onPageChange={setPage} />
    </div>
  );
};

export default Hardware;
