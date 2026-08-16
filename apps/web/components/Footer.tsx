import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-12 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span className="font-bold text-base text-white tracking-tight">
                Nusantara<span className="text-emerald-400">Guide</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Platform kurasi destinasi wisata alam, kuliner otentik, akomodasi, dan cagar budaya Nusantara Indonesia.
            </p>
          </div>

          {/* 4 Pilar Kategori */}
          <div>
            <h4 className="font-bold text-white text-xs tracking-wider uppercase mb-3">
              Pilar Kategori
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/explore?category=Wisata" className="hover:text-white transition-colors">
                  Wisata Alam & Bahari
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Kuliner" className="hover:text-white transition-colors">
                  Kuliner Legendaris
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Penginapan" className="hover:text-white transition-colors">
                  Penginapan & Resort
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Budaya" className="hover:text-white transition-colors">
                  Budaya & Cagar Sejarah
                </Link>
              </li>
            </ul>
          </div>

          {/* Wilayah Eksplorasi */}
          <div>
            <h4 className="font-bold text-white text-xs tracking-wider uppercase mb-3">
              Wilayah
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/explore?region=Bali" className="hover:text-white transition-colors">
                  Bali
                </Link>
              </li>
              <li>
                <Link href="/explore?region=Yogyakarta" className="hover:text-white transition-colors">
                  DI Yogyakarta
                </Link>
              </li>
              <li>
                <Link href="/explore?region=Nusa+Tenggara+Timur" className="hover:text-white transition-colors">
                  Labuan Bajo & NTT
                </Link>
              </li>
              <li>
                <Link href="/explore?region=Sulawesi+Selatan" className="hover:text-white transition-colors">
                  Tana Toraja
                </Link>
              </li>
              <li>
                <Link href="/explore?region=Sumatera+Barat" className="hover:text-white transition-colors">
                  Sumatera Barat
                </Link>
              </li>
            </ul>
          </div>

          {/* Fitur Akses */}
          <div>
            <h4 className="font-bold text-white text-xs tracking-wider uppercase mb-3">
              Eksplorasi
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/explore" className="hover:text-white transition-colors">
                  Peta Geospasial Interaktif
                </Link>
              </li>
              <li>
                <Link href="/favorites" className="hover:text-white transition-colors">
                  Koleksi Favorit
                </Link>
              </li>
              <li>
                <Link href="/onboarding" className="hover:text-white transition-colors">
                  Personalisasi Minat
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} NusantaraGuide. Eksplorasi Indonesia.</p>
          <p>Dirancang untuk penjelajah Nusantara.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
