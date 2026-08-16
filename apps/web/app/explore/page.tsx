'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, X, Loader2 } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard';
import { InteractiveMap } from '@/components/InteractiveMap';

const CATEGORIES = ['Semua', 'Wisata', 'Kuliner', 'Penginapan', 'Budaya'];
const REGIONS = [
  'Semua Wilayah',
  'Bali',
  'Yogyakarta',
  'Sulawesi Selatan',
  'Sumatera Barat',
  'Nusa Tenggara Timur',
];

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'Semua';
  const initialRegion = searchParams.get('region') || 'Semua Wilayah';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [region, setRegion] = useState(initialRegion);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [destinations, setDestinations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDestinations() {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (category && category !== 'Semua') {
          params.append('category', category);
        }
        if (region && region !== 'Semua Wilayah') {
          params.append('region', region);
        }
        if (search.trim()) {
          params.append('search', search.trim());
        }
        params.append('limit', '30');

        const res = await fetch(`/api/v1/destinations?${params.toString()}`);
        const data = await res.json();
        if (data.success) {
          setDestinations(data.data || []);
        }
      } catch (err) {
        console.error('Failed to fetch explore destinations:', err);
      } finally {
        setIsLoading(false);
      }
    }

    const timer = setTimeout(() => {
      fetchDestinations();
    }, 250);

    return () => clearTimeout(timer);
  }, [category, region, search]);

  const clearFilters = () => {
    setSearch('');
    setCategory('Semua');
    setRegion('Semua Wilayah');
  };

  const hasActiveFilters =
    search.trim() !== '' || category !== 'Semua' || region !== 'Semua Wilayah';

  return (
    <div className="min-h-screen bg-slate-50/70 py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Title & View Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
              Eksplorasi Destinasi
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Menampilkan {destinations.length} destinasi wisata, kuliner, dan penginapan.
            </p>
          </div>

          {/* Clean Segmented View Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/80 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Grid
            </button>

            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'map'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Peta
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          {/* Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama destinasi, kuliner, pantai, atau daerah..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-slate-900 transition-colors placeholder:text-slate-400"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {/* Category Pills without Emojis */}
            <div className="flex items-center flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Region Dropdown & Reset */}
            <div className="flex items-center gap-2">
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="px-3 py-1 bg-slate-100 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none"
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-rose-700 hover:text-rose-800 underline px-1.5"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* View Mode Content */}
        {viewMode === 'map' ? (
          <div className="space-y-3">
            {/* Map Info & Shortcut Quick Bar */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping inline-block" />
                <span>
                  Menampilkan <strong>{destinations.length} titik koordinat</strong> GeoJSON di seluruh Indonesia.
                </span>
              </div>

              {/* Keyboard shortcuts preview */}
              <div className="flex items-center gap-2 text-[11px] text-slate-500 overflow-x-auto pb-1 sm:pb-0">
                <span className="font-semibold text-slate-700">Pintasan:</span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-slate-800 text-[10px]">
                    +
                  </kbd>
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-slate-800 text-[10px]">
                    -
                  </kbd>
                  <span>Zoom</span>
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-slate-800 text-[10px]">
                    Panah
                  </kbd>
                  <span>Geser</span>
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-slate-800 text-[10px]">
                    Shift+Drag
                  </kbd>
                  <span>Zoom Area</span>
                </span>
              </div>
            </div>

            <InteractiveMap destinations={destinations} height="560px" />
          </div>
        ) : (
          <div>
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="h-72 bg-slate-200/60 rounded-2xl animate-pulse border border-slate-200"
                  />
                ))}
              </div>
            ) : destinations.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3">
                <h3 className="font-bold text-slate-800 text-sm">
                  Tidak ada destinasi yang sesuai filter
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Coba sesuaikan kata kunci pencarian atau ubah filter wilayah.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-4 py-1.5 bg-slate-900 text-white rounded-full text-xs font-semibold"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {destinations.map((dest, idx) => (
                  <DestinationCard key={dest._id} destination={dest} index={idx} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-slate-400 animate-spin" />
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
