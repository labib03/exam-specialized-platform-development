'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Star } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/useAuthStore';
import { formatRupiah, PILLAR_STYLES } from '@/lib/utils';

export interface DestinationCardProps {
  destination: {
    _id: string;
    title: string;
    slug: string;
    category: 'Wisata' | 'Kuliner' | 'Penginapan' | 'Budaya';
    subCategory?: string;
    region: string;
    city: string;
    thumbnail: string;
    rating: number;
    viewCount?: number;
    priceRange?: {
      min: number;
      max: number;
      currency: string;
    };
  };
  index?: number;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const { isFavorite, toggleFavorite } = useAuthStore();
  const destId = destination._id;
  const isFav = isFavorite(destId);
  const pillar = PILLAR_STYLES[destination.category] || PILLAR_STYLES.Wisata;

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const { isFavorite: nextState, success } = await toggleFavorite(destId);

    if (success) {
      if (nextState) {
        toast.success(`${destination.title} disimpan ke favorit`);
      } else {
        toast.info(`${destination.title} dihapus dari favorit`);
      }
    } else {
      toast.error('Gagal memperbarui favorit.');
    }
  };

  const formattedPrice = () => {
    if (!destination.priceRange || destination.priceRange.max === 0) {
      return 'Bervariasi / Bebas Tiket';
    }
    if (destination.priceRange.min === destination.priceRange.max) {
      return formatRupiah(destination.priceRange.min);
    }
    return `${formatRupiah(destination.priceRange.min)} - ${formatRupiah(destination.priceRange.max)}`;
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-slate-300 transition-all duration-200 flex flex-col justify-between">
      <Link href={`/destinations/${destination.slug || destination._id}`} className="block">
        {/* Photo Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <img
            src={destination.thumbnail}
            alt={destination.title}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300 ease-out"
            loading="lazy"
          />

          {/* Minimalist Top Left Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md bg-white/95 text-slate-800 border-slate-200/80 shadow-xs`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${pillar.dot}`} />
              <span>{destination.category}</span>
            </span>
          </div>

          {/* Top Right Bookmark Button */}
          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label="Simpan favorit"
            className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all active:scale-95 shadow-xs ${
              isFav
                ? 'bg-rose-600 text-white'
                : 'bg-white/90 hover:bg-white text-slate-600 hover:text-rose-600'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Content Details */}
        <div className="p-4 space-y-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>{destination.city}, {destination.region}</span>
              <span className="flex items-center gap-1 text-slate-700 font-bold">
                <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                {destination.rating.toFixed(1)}
              </span>
            </div>

            <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-emerald-800 transition-colors line-clamp-1">
              {destination.title}
            </h3>
          </div>

          {/* Price Footnote */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-400 text-[11px]">Estimasi</span>
            <span className="font-semibold text-slate-800 truncate">
              {formattedPrice()}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default DestinationCard;
