'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { PILLAR_STYLES } from '@/lib/utils';
import { Star, MapPin, Keyboard, Info, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

export interface MapDestinationItem {
  _id: string;
  title: string;
  slug: string;
  category: 'Wisata' | 'Kuliner' | 'Penginapan' | 'Budaya';
  subCategory?: string;
  city: string;
  region: string;
  thumbnail: string;
  rating: number;
  location: {
    coordinates: [number, number]; // [Longitude, Latitude]
    formattedAddress?: string;
  };
}

interface InteractiveMapProps {
  destinations: MapDestinationItem[];
  center?: [number, number]; // [Latitude, Longitude] for Leaflet
  zoom?: number;
  height?: string;
}

// Inner Component containing Leaflet React logic
function LeafletMapInner({
  destinations,
  center = [-2.5489, 118.0149], // Pusat kepulauan Indonesia
  zoom = 5,
  height = '560px',
}: InteractiveMapProps) {
  const [leafletReady, setLeafletReady] = useState(false);
  const [LInstance, setLInstance] = useState<typeof import('leaflet') | null>(null);
  const [mapInstance, setMapInstance] = useState<any>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);

  useEffect(() => {
    import('leaflet').then((L) => {
      setLInstance(L);
      setLeafletReady(true);
    });
  }, []);

  if (!leafletReady || !LInstance) {
    return (
      <div
        style={{ height }}
        className="w-full bg-slate-100 rounded-3xl flex flex-col items-center justify-center text-slate-500 animate-pulse border border-slate-200"
      >
        <MapPin className="w-8 h-8 mb-2 text-emerald-600 animate-bounce" />
        <span className="text-sm font-medium">Menyiapkan Peta Interaktif Nusantara...</span>
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = require('react-leaflet');

  const createCategoryIcon = (category: string) => {
    const style = PILLAR_STYLES[category] || PILLAR_STYLES.Wisata;
    return LInstance.divIcon({
      className: 'custom-leaflet-marker-wrapper',
      html: `
        <div style="
          background-color: ${style.pinColor};
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 13px;
        ">
          ${category.charAt(0)}
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });
  };

  const handleResetView = () => {
    if (mapInstance) {
      mapInstance.setView(center, zoom, { animate: true });
    }
  };

  return (
    <div
      style={{ height }}
      className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-200/90 relative z-0"
    >
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        keyboard={true}
        ref={setMapInstance}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {destinations.map((dest) => {
          const coords = dest.location?.coordinates;
          if (!coords || coords.length !== 2) return null;
          const latLng: [number, number] = [coords[1], coords[0]];
          const pillar = PILLAR_STYLES[dest.category] || PILLAR_STYLES.Wisata;

          return (
            <Marker
              key={dest._id}
              position={latLng}
              icon={createCategoryIcon(dest.category)}
            >
              <Popup className="custom-destination-popup">
                <div className="w-56 p-1 text-slate-800">
                  <div className="relative h-28 w-full rounded-xl overflow-hidden mb-2 bg-slate-100">
                    <img
                      src={dest.thumbnail}
                      alt={dest.title}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full border shadow-sm ${pillar.badge}`}
                    >
                      {dest.category}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 line-clamp-1 mb-1">
                    {dest.title}
                  </h4>

                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {dest.city}
                    </span>
                    <span className="flex items-center gap-0.5 font-semibold text-amber-600">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      {dest.rating.toFixed(1)}
                    </span>
                  </div>

                  <Link
                    href={`/destinations/${dest.slug || dest._id}`}
                    className="block text-center w-full py-1.5 px-3 bg-slate-950 hover:bg-slate-800 text-white font-medium text-xs rounded-lg transition-colors shadow-sm"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating Control Overlays (Top Right) */}
      <div className="absolute top-4 right-4 z-[500] flex flex-col items-end gap-2">
        <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1 rounded-2xl border border-slate-200/90 shadow-md text-xs">
          <button
            type="button"
            onClick={handleResetView}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold transition-colors"
            title="Reset ke tampilan seluruh Indonesia"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Tampilan</span>
          </button>

          <button
            type="button"
            onClick={() => setShowShortcuts(!showShortcuts)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
              showShortcuts
                ? 'bg-slate-900 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Pintasan</span>
            {showShortcuts ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>
        </div>

        {/* Expandable Keyboard Shortcuts Overlay */}
        {showShortcuts && (
          <div className="w-72 bg-white/98 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-xl text-xs space-y-3 animate-fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <Keyboard className="w-3.5 h-3.5 text-slate-600" />
                Pintasan Kontrol Peta
              </span>
              <span className="text-[10px] text-slate-400">Keyboard & Mouse</span>
            </div>

            <div className="space-y-2 text-slate-600">
              <div className="flex items-center justify-between">
                <span>Perbesar / Perkecil</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[11px] font-mono text-slate-800">
                    +
                  </kbd>
                  <span className="text-slate-400">/</span>
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[11px] font-mono text-slate-800">
                    -
                  </kbd>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span>Geser Posisi Peta</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[11px] font-mono text-slate-800">
                    ← ↑ → ↓
                  </kbd>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span>Zoom Area Khusus</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[10px] font-mono text-slate-800">
                    Shift
                  </kbd>
                  <span className="text-[10px] text-slate-400">+ Drag</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span>Buka Detail Destinasi</span>
                <span className="font-semibold text-slate-800 text-[11px]">
                  Klik Marker Pin
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Bottom Left Legend */}
      <div className="absolute bottom-4 left-4 z-[500] hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200/90 shadow-md text-[11px] font-semibold text-slate-700">
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
          Wisata
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
          Kuliner
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          Penginapan
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
          Budaya
        </span>
      </div>
    </div>
  );
}

// Export dynamic safe component with SSR: false
export const InteractiveMap = dynamic(
  () => Promise.resolve(LeafletMapInner),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[560px] bg-slate-100 rounded-3xl flex flex-col items-center justify-center text-slate-500 animate-pulse border border-slate-200">
        <MapPin className="w-8 h-8 mb-2 text-emerald-600 animate-bounce" />
        <span className="text-sm font-medium">Menyiapkan Peta Interaktif...</span>
      </div>
    ),
  }
);

export default InteractiveMap;
