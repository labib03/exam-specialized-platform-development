'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Loader2 } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard';
import { useAuthStore } from '@/store/useAuthStore';

const CATEGORIES = ['Semua', 'Wisata', 'Kuliner', 'Penginapan', 'Budaya'];

export default function FavoritesPage() {
  const { token, favorites, isHydrated } = useAuthStore();
  const [favoriteDestinations, setFavoriteDestinations] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      if (!isHydrated) return;

      setIsLoading(true);
      try {
        if (token) {
          const res = await fetch('/api/v1/favorites', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setFavoriteDestinations(data.data);
            return;
          }
        }

        // Fallback: Fetch by favorites IDs
        if (favorites.length > 0) {
          const res = await fetch('/api/v1/destinations?limit=50');
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            const matched = data.data.filter((d: any) => favorites.includes(d._id));
            setFavoriteDestinations(matched);
          }
        } else {
          setFavoriteDestinations([]);
        }
      } catch (err) {
        console.error('Failed to load favorites:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadFavorites();
  }, [token, favorites, isHydrated]);

  const activeItems = favoriteDestinations.filter((d) => favorites.includes(d._id));

  const filteredItems =
    activeCategory === 'Semua'
      ? activeItems
      : activeItems.filter((d) => d.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50/70 py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
              Destinasi Tersimpan
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeItems.length} destinasi dalam daftar favorit Anda.
            </p>
          </div>

          <Link
            href="/explore"
            className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-white text-slate-700 hover:text-slate-950 border border-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <span>Eksplorasi Lainnya</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Clean Filter Pills */}
        {activeItems.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === 'Semua'
                  ? activeItems.length
                  : activeItems.filter((d) => d.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-slate-950 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-[10px] opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* List Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 bg-slate-200/60 rounded-2xl animate-pulse border border-slate-200"
              />
            ))}
          </div>
        ) : activeItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3">
            <h3 className="font-bold text-slate-900 text-base">
              Belum Ada Destinasi Favorit
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Simpan destinasi wisata, kuliner khas, penginapan, atau cagar budaya dengan menekan ikon hati pada kartu destinasi.
            </p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 px-5 py-2 bg-slate-950 text-white rounded-full text-xs font-semibold mt-2"
            >
              <span>Eksplorasi Sekarang</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-xs text-slate-500">
              Tidak ada favorit di kategori {activeCategory}.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((dest, idx) => (
              <DestinationCard key={dest._id} destination={dest} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
