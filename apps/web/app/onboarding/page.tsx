'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Check, ArrowRight, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

const PILLARS = [
  {
    id: 'Wisata',
    title: 'Wisata Alam & Bahari',
    description: 'Pantai, formasi tebing karang, ngarai, dan cagar konservasi alam.',
  },
  {
    id: 'Kuliner',
    title: 'Kuliner Nusantara',
    description: 'Rendang Minang otentik, gudeg legendaris, dan olahan rempah khas.',
  },
  {
    id: 'Penginapan',
    title: 'Penginapan & Resort',
    description: 'Luxury resort tepi tebing, akomodasi bernuansa etnik, dan vila privat.',
  },
  {
    id: 'Budaya',
    title: 'Budaya & Sejarah',
    description: 'Pura bersejarah, desa adat Tongkonan, kemegahan keraton, dan tradisi seni.',
  },
] as const;

const REGIONS = [
  { id: 'Bali', name: 'Bali', subtitle: 'Uluwatu, Ubud, Jimbaran' },
  { id: 'Yogyakarta', name: 'DI Yogyakarta', subtitle: 'Keraton, Tamansari, Wijilan' },
  { id: 'Sulawesi Selatan', name: 'Tana Toraja', subtitle: 'Kete Kesu, Rantepao' },
  { id: 'Sumatera Barat', name: 'Sumatera Barat', subtitle: 'Padang, Lembah Harau' },
  { id: 'Nusa Tenggara Timur', name: 'Labuan Bajo', subtitle: 'Pulau Padar, Komodo' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { user, token, updatePreferences, isHydrated } = useAuthStore();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isHydrated && user?.preferences) {
      if (user.preferences.categories?.length) {
        setSelectedCategories(user.preferences.categories);
      }
      if (user.preferences.regions?.length) {
        setSelectedRegions(user.preferences.regions);
      }
    }
  }, [isHydrated, user]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleRegion = (reg: string) => {
    setSelectedRegions((prev) =>
      prev.includes(reg) ? prev.filter((r) => r !== reg) : [...prev, reg]
    );
  };

  const handleSavePreferences = async () => {
    if (selectedCategories.length === 0 && selectedRegions.length === 0) {
      toast.warning('Pilih setidaknya 1 kategori atau wilayah destinasi.');
      return;
    }

    setIsSaving(true);
    const newPreferences = {
      categories: selectedCategories as ('Wisata' | 'Kuliner' | 'Penginapan' | 'Budaya')[],
      regions: selectedRegions,
    };

    try {
      if (token) {
        await fetch('/api/v1/user/preferences', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newPreferences),
        });
      }

      updatePreferences(newPreferences);
      toast.success('Preferensi minat tersimpan');
      router.push('/');
    } catch {
      updatePreferences(newPreferences);
      toast.success('Preferensi tersimpan lokal');
      router.push('/');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Header */}
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">
            Personalisasi
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            Pilih Minat & Wilayah Eksplorasi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg leading-relaxed">
            Algoritma rekomendasi kami akan menyusun feed beranda berdasarkan pilihan Anda.
          </p>
        </div>

        {/* Categories Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900">
            1. Kategori Destinasi yang Diminati
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PILLARS.map((pillar) => {
              const isSelected = selectedCategories.includes(pillar.id);

              return (
                <div
                  key={pillar.id}
                  onClick={() => toggleCategory(pillar.id)}
                  className={`cursor-pointer p-4 rounded-xl border transition-colors relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-slate-950 bg-white shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-slate-900 text-sm">{pillar.title}</h3>
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        isSelected
                          ? 'border-slate-950 bg-slate-950 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Regions Section */}
        <div className="space-y-3 pt-4 border-t border-slate-200/80">
          <h2 className="text-sm font-bold text-slate-900">
            2. Wilayah Destinasi
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {REGIONS.map((region) => {
              const isSelected = selectedRegions.includes(region.id);

              return (
                <div
                  key={region.id}
                  onClick={() => toggleRegion(region.id)}
                  className={`cursor-pointer p-3.5 rounded-xl border transition-colors flex items-center justify-between ${
                    isSelected
                      ? 'border-slate-950 bg-white shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{region.name}</h4>
                    <p className="text-[11px] text-slate-400">{region.subtitle}</p>
                  </div>
                  {isSelected && (
                    <div className="w-4 h-4 rounded-full bg-slate-950 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            Lewati
          </button>

          <button
            type="button"
            onClick={handleSavePreferences}
            disabled={isSaving}
            className="py-2.5 px-6 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-xs disabled:opacity-60"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <span>Simpan & Lanjutkan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
