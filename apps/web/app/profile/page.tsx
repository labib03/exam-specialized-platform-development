'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/useAuthStore';
import { PILLAR_STYLES } from '@/lib/utils';

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout, favorites, isHydrated } = useAuthStore();

  const handleLogout = () => {
    logout();
    toast.info('Anda telah keluar dari akun.');
    router.push('/');
  };

  if (!isHydrated) {
    return null;
  }

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 bg-slate-50/70 text-center space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Belum Masuk ke Akun</h2>
        <p className="text-xs text-slate-500 max-w-sm">
          Masuk atau daftarkan akun baru untuk mengelola profil dan preferensi minat Anda.
        </p>
        <div className="flex items-center gap-2 pt-2">
          <Link
            href="/login"
            className="px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-semibold"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-full text-xs font-semibold hover:bg-slate-50"
          >
            Daftar
          </Link>
        </div>
      </div>
    );
  }

  const preferredCats = user.preferences?.categories || [];
  const preferredRegs = user.preferences?.regions || [];

  return (
    <div className="min-h-screen bg-slate-50/70 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Profile Card Header */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-extrabold text-xl flex items-center justify-center">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <div className="space-y-0.5">
              <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider block">
                Akun Penjelajah
              </span>
              <h1 className="text-xl font-bold text-slate-950">{user.name}</h1>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-1.5 rounded-full border border-slate-200 text-slate-600 hover:text-rose-700 hover:border-rose-200 hover:bg-rose-50 text-xs font-semibold transition-colors"
          >
            Keluar
          </button>
        </div>

        {/* Metric Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <Link
            href="/favorites"
            className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors block"
          >
            <span className="text-[11px] text-slate-400 block mb-1">Destinasi Tersimpan</span>
            <span className="text-2xl font-extrabold text-slate-950">{favorites.length}</span>
          </Link>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
            <span className="text-[11px] text-slate-400 block mb-1">Kategori Pilihan</span>
            <span className="text-2xl font-extrabold text-slate-950">
              {preferredCats.length || 4}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
            <span className="text-[11px] text-slate-400 block mb-1">Wilayah Aktif</span>
            <span className="text-2xl font-extrabold text-slate-950">
              {preferredRegs.length || 5}
            </span>
          </div>
        </div>

        {/* Preferences Box */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-950">
                Preferensi Personalisasi Feed
              </h2>
              <p className="text-xs text-slate-500">
                Digunakan untuk menyusun rekomendasi destinasi di halaman beranda.
              </p>
            </div>

            <Link
              href="/onboarding"
              className="text-xs font-semibold text-slate-700 hover:text-slate-950 underline"
            >
              Ubah Minat
            </Link>
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Kategori Minat:
            </span>
            {preferredCats.length === 0 ? (
              <p className="text-xs text-slate-500 italic">Semua kategori aktif.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {preferredCats.map((cat) => {
                  const pillar = PILLAR_STYLES[cat] || PILLAR_STYLES.Wisata;
                  return (
                    <span
                      key={cat}
                      className={`text-xs font-semibold px-3 py-1 rounded-full border ${pillar.badge}`}
                    >
                      {cat}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Regions */}
          <div className="space-y-2 pt-3 border-t border-slate-100">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Wilayah Terpilih:
            </span>
            {preferredRegs.length === 0 ? (
              <p className="text-xs text-slate-500 italic">Semua wilayah Nusantara aktif.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {preferredRegs.map((reg) => (
                  <span
                    key={reg}
                    className="text-xs font-medium px-3 py-0.5 rounded-md bg-slate-100 text-slate-700"
                  >
                    {reg}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
