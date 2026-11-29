import { useState } from 'react';
import { ArrowUpRight, Heart, ShoppingBag, Star } from 'lucide-react';

export default function ProductCard() {
  const [liked, setLiked] = useState(false);

  return (
    <article className="flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src="/images/headphones.jpg"
          className="h-full w-full object-cover"
          alt="Wireless Headphones"
        />
        <span className="absolute left-3 top-3 rounded-md bg-black px-2 py-1 text-xs text-white">
          BEST SELLER
        </span>
        <button
          type="button"
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-transform active:scale-90"
        >
          <Heart
            size={18}
            className={liked ? 'fill-red-500 text-red-500' : 'text-gray-900'}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-gray-500">
            AUDIO / WIRELESS
          </span>
          <div className="flex shrink-0 items-center gap-1">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium">4.8</span>
            <span className="text-xs text-gray-400">(128)</span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="truncate text-lg font-semibold">
            Studio Wireless Pro
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">
            Active noise cancellation with up to 40 hours
            of immersive listening.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold">₩249,000</span>
          <span className="text-sm text-gray-400 line-through">
            ₩299,000
          </span>
          <span className="ml-auto text-sm font-semibold text-red-500">
            17% OFF
          </span>
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-gray-100 pt-4">
          <button className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-black text-sm font-medium text-white">
            <ShoppingBag size={16} />
            Add to cart
          </button>
          <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gray-200">
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
