'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X, MapPin, Sparkles, SlidersHorizontal } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard';
import HeroImageShowcase from '@/components/HeroImageShowcase';
import { useAuthStore } from '@/store/useAuthStore';

export default function HomePage() {
  const { user, isHydrated } = useAuthStore();
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [allDestinations, setAllDestinations] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFeed() {
      setIsLoading(true);
      try {
        // 1. Fetch Recommendations
        const recRes = await fetch('/api/v1/destinations/recommendations?limit=6');
        const recData = await recRes.json();
        if (recData.success) {
          setRecommendations(recData.data || []);
        }

        // 2. Fetch All Destinations for Category Tabs & Search
        const allRes = await fetch('/api/v1/destinations?limit=50');
        const allData = await allRes.json();
        if (allData.success) {
          setAllDestinations(allData.data || []);
        }
      } catch (err) {
        console.error('Failed to load home feed:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadFeed();
  }, []);

  const categories = [
    { id: 'Semua', label: 'Semua' },
    { id: 'Wisata', label: 'Wisata Alam' },
    { id: 'Kuliner', label: 'Kuliner' },
    { id: 'Penginapan', label: 'Penginapan' },
    { id: 'Budaya', label: 'Budaya & Adat' },
  ];

  const isSearching = searchQuery.trim().length > 0;

  // Filter by category + search query (title, city, region, subCategory)
  const filteredDestinations = useMemo(() => {
    return allDestinations.filter((d) => {
      const matchCategory = activeCategory === 'Semua' || d.category === activeCategory;
      if (!matchCategory) return false;

      if (!isSearching) return true;

      const q = searchQuery.toLowerCase().trim();
      const matchTitle = d.title?.toLowerCase().includes(q);
      const matchCity = d.city?.toLowerCase().includes(q);
      const matchRegion = d.region?.toLowerCase().includes(q);
      const matchSubCategory = d.subCategory?.toLowerCase().includes(q);

      return matchTitle || matchCity || matchRegion || matchSubCategory;
    });
  }, [allDestinations, activeCategory, searchQuery, isSearching]);

  return (
    <div className="min-h-screen bg-slate-50/70 space-y-16 pb-20">
      {/* 1. Clean Editorial Hero Section */}
      <section className="bg-white border-b border-slate-200/80 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                <span>Kurasi Destinasi Nusantara 2026</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.15]">
                Eksplorasi Keindahan & Ragam Budaya Nusantara
              </h1>

              <p className="text-slate-600 text-sm sm:text-base max-w-lg leading-relaxed">
                Temukan panduan destinasi wisata, kuliner otentik, akomodasi, dan warisan budaya dari Bali hingga Labuan Bajo.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/explore"
                  className="px-5 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-xs"
                >
                  <span>Buka Peta & Eksplorasi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {(!isHydrated || !user) && (
                  <Link
                    href="/onboarding"
                    className="px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors"
                  >
                    Personalisasi Minat
                  </Link>
                )}
              </div>
            </div>

            {/* Right Hero Image Column */}
            <div className="lg:col-span-5">
              <HeroImageShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Personalized Recommendations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 tracking-wider uppercase flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Rekomendasi Terpilih
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
              {isHydrated && user ? `Rekomendasi untuk ${user.name}` : 'Pilihan Populer Nusantara'}
            </h2>
          </div>

          <Link
            href="/explore"
            className="text-xs font-semibold text-slate-600 hover:text-slate-950 transition-colors flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Lihat Semua di Peta</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 bg-slate-200/60 rounded-2xl animate-pulse border border-slate-200"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendations.slice(0, 6).map((dest, idx) => (
              <DestinationCard key={dest._id} destination={dest} index={idx} />
            ))}
          </div>
        )}
      </section>

      {/* 3. 4-Pillar Directory with Interactive Search Filter & Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Search Bar & View All Shortcut */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">
              Katalog Destinasi
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
              Telusuri Berdasarkan Kategori
            </h2>
          </div>

          {/* Search Bar and View All Shortcut */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative min-w-[260px] sm:min-w-[320px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari destinasi, kota, pulau..."
                className="w-full pl-10 pr-9 py-2.5 text-xs bg-white border border-slate-200 rounded-full text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all shadow-2xs"
              />
              {isSearching && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label="Bersihkan pencarian"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Shortcut Link to Explore */}
            <Link
              href="/explore"
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Lihat Semua di Peta</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs & Filter Results Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count =
                cat.id === 'Semua'
                  ? allDestinations.length
                  : allDestinations.filter((d) => d.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-slate-950 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Search & Filter Indicator */}
          {(isSearching || activeCategory !== 'Semua') && (
            <div className="flex items-center gap-2 self-start sm:self-auto text-xs text-slate-500">
              <span>
                Menampilkan <strong className="text-slate-900">{filteredDestinations.length}</strong> destinasi
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('Semua');
                }}
                className="text-emerald-700 hover:text-emerald-800 font-semibold hover:underline cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Grid Display or Empty State */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="h-64 bg-slate-200/60 rounded-2xl animate-pulse border border-slate-200"
              />
            ))}
          </div>
        ) : filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredDestinations.map((dest, idx) => (
              <DestinationCard key={dest._id} destination={dest} index={idx} />
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center max-w-md mx-auto my-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Search className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-950">Destinasi Tidak Ditemukan</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tidak ada destinasi yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo; pada kategori {activeCategory}.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('Semua');
                }}
                className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
              >
                Reset Pencarian
              </button>
              <Link
                href="/explore"
                className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
              >
                Jelajahi di Peta
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
