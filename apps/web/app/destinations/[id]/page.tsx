'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Heart,
  Star,
  MapPin,
  ArrowLeft,
  Share2,
  Navigation,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';
import { LiteYouTubePlayer } from '@/components/LiteYouTubePlayer';
import { useAuthStore } from '@/store/useAuthStore';
import { formatRupiah, PILLAR_STYLES } from '@/lib/utils';

export default function DestinationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { isFavorite, toggleFavorite } = useAuthStore();
  const [destination, setDestination] = useState<any>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDetail() {
      if (!id) return;
      setIsLoading(true);
      try {
        const res = await fetch(`/api/v1/destinations/${id}`);
        const data = await res.json();
        if (data.success && data.data) {
          setDestination(data.data);
          setActiveImage(data.data.thumbnail || data.data.gallery?.[0] || '');
        } else {
          toast.error('Destinasi tidak ditemukan');
        }
      } catch (err) {
        console.error('Failed to load destination detail:', err);
        toast.error('Gagal memuat detail destinasi');
      } finally {
        setIsLoading(false);
      }
    }

    fetchDetail();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-slate-400 animate-spin" />
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Destinasi Tidak Ditemukan</h2>
        <p className="text-xs text-slate-500 max-w-sm">
          Destinasi yang Anda cari mungkin telah dipindahkan atau tautan tidak valid.
        </p>
        <Link
          href="/explore"
          className="px-5 py-2 bg-slate-900 text-white rounded-full text-xs font-semibold"
        >
          Kembali ke Eksplorasi
        </Link>
      </div>
    );
  }

  const destId = destination._id;
  const isFav = isFavorite(destId);
  const pillar = PILLAR_STYLES[destination.category] || PILLAR_STYLES.Wisata;
  const gallery = [destination.thumbnail, ...(destination.gallery || [])].filter(
    (url, idx, self) => self.indexOf(url) === idx
  );

  const handleFavoriteClick = async () => {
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

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator
        .share({
          title: destination.title,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Tautan berhasil disalin');
    }
  };

  const openGoogleMaps = () => {
    const coords = destination.location?.coordinates;
    if (coords && coords.length === 2) {
      const url = `https://www.google.com/maps/dir/?api=1&destination=${coords[1]},${coords[0]}`;
      window.open(url, '_blank');
    } else {
      const query = encodeURIComponent(`${destination.title} ${destination.city}`);
      window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20">
      {/* Top Nav Breadcrumb */}
      <div className="bg-white border-b border-slate-200/80 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors"
              title="Bagikan"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleFavoriteClick}
              className={`p-2 rounded-full border transition-colors ${
                isFav
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-rose-600'
              }`}
              title="Favorit"
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Title Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${pillar.badge}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${pillar.dot}`} />
              <span>{destination.category}</span>
            </span>
            {destination.subCategory && (
              <span className="text-xs text-slate-500 font-medium">
                • {destination.subCategory}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            {destination.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1 text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {destination.city}, {destination.region}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-800 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              {destination.rating.toFixed(1)} / 5.0
            </span>
          </div>
        </div>

        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100">
            <img
              src={activeImage}
              alt={destination.title}
              className="w-full h-full object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`relative flex-shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === imgUrl
                      ? 'border-slate-900'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Layout Grid: Article vs Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Structured Article Narrative */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-slate-950 tracking-tight">
                Deskripsi & Informasi
              </h2>
              <p className="text-slate-700 text-sm leading-relaxed max-w-[68ch] whitespace-pre-line">
                {destination.articleContent}
              </p>

              {/* Tags */}
              {destination.tags?.length > 0 && (
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                  {destination.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Video Section */}
            {destination.video?.youtubeId && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
                <h2 className="text-base font-bold text-slate-950 tracking-tight">
                  Video Dokumentasi
                </h2>
                <LiteYouTubePlayer
                  id={destination.video.youtubeId}
                  title={`Video ${destination.title}`}
                />
              </div>
            )}
          </div>

          {/* Right Sidebar Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-5 sticky top-24">
              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  Estimasi Biaya
                </span>
                <div className="text-xl font-bold text-slate-950">
                  {!destination.priceRange || destination.priceRange.max === 0 ? (
                    'Bebas Tiket / Bervariasi'
                  ) : destination.priceRange.min === destination.priceRange.max ? (
                    formatRupiah(destination.priceRange.min)
                  ) : (
                    <span>
                      {formatRupiah(destination.priceRange.min)}{' '}
                      <span className="text-xs font-normal text-slate-400">s/d</span>{' '}
                      {formatRupiah(destination.priceRange.max)}
                    </span>
                  )}
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1 pt-3 border-t border-slate-100 text-xs">
                <span className="font-bold text-slate-800 block">Alamat</span>
                <p className="text-slate-600 leading-relaxed">
                  {destination.location?.formattedAddress || destination.location?.address}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={openGoogleMaps}
                  className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Petunjuk Rute</span>
                </button>

                <button
                  type="button"
                  onClick={handleFavoriteClick}
                  className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs border transition-colors flex items-center justify-center gap-2 ${
                    isFav
                      ? 'bg-rose-50 border-rose-200 text-rose-700'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                  <span>{isFav ? 'Tersimpan di Favorit' : 'Simpan Favorit'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
