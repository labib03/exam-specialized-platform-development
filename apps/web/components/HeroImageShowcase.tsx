'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Sparkles } from 'lucide-react';
import { PILLAR_STYLES } from '@/lib/utils';

const HERO_SLIDES = [
  {
    id: '1',
    title: 'Taman Nasional Komodo',
    category: 'Wisata',
    city: 'Manggarai Barat',
    region: 'Nusa Tenggara Timur',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
    link: '/explore?region=Nusa+Tenggara+Timur',
    highlight: 'Habitat Asli Satwa Purba',
  },
  {
    id: '2',
    title: 'Pura Luhur Uluwatu',
    category: 'Budaya',
    city: 'Badung',
    region: 'Bali',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    link: '/explore?region=Bali',
    highlight: 'Kecak Sunset Tepi Tebing',
  },
  {
    id: '3',
    title: 'Desa Adat Kete Kesu',
    category: 'Budaya',
    city: 'Tana Toraja',
    region: 'Sulawesi Selatan',
    image: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    link: '/explore?region=Sulawesi+Selatan',
    highlight: 'Mahakarya Arsitektur Tongkonan',
  },
  {
    id: '4',
    title: 'Ngarai Sianok & Harau',
    category: 'Wisata',
    city: 'Lima Puluh Kota',
    region: 'Sumatera Barat',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
    link: '/explore?region=Sumatera+Barat',
    highlight: 'Lembah Granit & Air Terjun',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    zIndex: 20,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 280, damping: 28 },
      opacity: { duration: 0.3 },
      scale: { duration: 0.3 },
    },
  },
  exit: (direction: number) => ({
    zIndex: 10,
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.95,
    transition: {
      x: { type: 'spring', stiffness: 280, damping: 28 },
      opacity: { duration: 0.25 },
      scale: { duration: 0.25 },
    },
  }),
};

export function HeroImageShowcase() {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  const currentIndex = ((page % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
  const nextIndex1 = (currentIndex + 1) % HERO_SLIDES.length;
  const nextIndex2 = (currentIndex + 2) % HERO_SLIDES.length;

  const activeSlide = HERO_SLIDES[currentIndex];
  const stackedSlide1 = HERO_SLIDES[nextIndex1];
  const stackedSlide2 = HERO_SLIDES[nextIndex2];

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const jumpToSlide = (idx: number) => {
    const dir = idx > currentIndex ? 1 : -1;
    setPage([idx, dir]);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);

    return () => clearInterval(interval);
  }, [page, isPaused]);

  const pillar = PILLAR_STYLES[activeSlide.category] || PILLAR_STYLES.Wisata;

  return (
    <div
      className="relative w-full max-w-lg mx-auto select-none pt-4 pb-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 3. Deepest Background Stacked Card (Index 2) */}
      <div className="absolute inset-x-0 top-0 aspect-[4/3] rounded-3xl overflow-hidden border border-slate-300/80 shadow-sm transform translate-x-5 translate-y-5 -rotate-2 opacity-50 brightness-75 scale-90 transition-all duration-500 pointer-events-none hidden sm:block">
        <img
          src={stackedSlide2.image}
          alt={stackedSlide2.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/20" />
      </div>

      {/* 2. Middle Background Stacked Card (Index 1 - Next preview) */}
      <div
        onClick={() => paginate(1)}
        className="absolute inset-x-0 top-2 aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200/90 shadow-md transform translate-x-2.5 translate-y-2.5 rotate-1 opacity-80 brightness-90 scale-96 transition-all duration-500 cursor-pointer hidden sm:block group"
      >
        <img
          src={stackedSlide1.image}
          alt={stackedSlide1.title}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-slate-950/15" />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold text-slate-800 border border-slate-200">
          Berikutnya
        </div>
      </div>

      {/* 1. Main Active Card Container with Framer Motion Slide Physics */}
      <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 bg-slate-950 z-20 group">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            <Link href={activeSlide.link} className="block w-full h-full relative">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-black/20" />

              {/* Category & Highlight Badge */}
              <div className="absolute top-4 left-4 z-30 flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md bg-white/95 text-slate-800 border-slate-200/80 shadow-xs">
                  <span className={`w-1.5 h-1.5 rounded-full ${pillar.dot}`} />
                  <span>{activeSlide.category}</span>
                </span>
                {activeSlide.highlight && (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md bg-slate-900/80 text-white border border-white/20">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>{activeSlide.highlight}</span>
                  </span>
                )}
              </div>

              {/* Floating Glass Metadata Bar */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 shadow-sm z-30 transition-transform duration-200 group-hover:translate-y-[-2px]">
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <h3 className="font-bold text-slate-950 text-sm sm:text-base tracking-tight line-clamp-1">
                      {activeSlide.title}
                    </h3>
                    <p className="text-slate-500 flex items-center gap-1 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {activeSlide.city}, {activeSlide.region}
                    </p>
                  </div>

                  <span className="text-xs font-semibold text-white bg-slate-950 hover:bg-slate-800 px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap shadow-xs">
                    Jelajahi
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Arrows */}
        <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              paginate(-1);
            }}
            aria-label="Destinasi sebelumnya"
            className="w-9 h-9 rounded-full bg-white/95 hover:bg-white text-slate-800 shadow-md flex items-center justify-center pointer-events-auto transition-transform active:scale-90 border border-slate-200"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              paginate(1);
            }}
            aria-label="Destinasi berikutnya"
            className="w-9 h-9 rounded-full bg-white/95 hover:bg-white text-slate-800 shadow-md flex items-center justify-center pointer-events-auto transition-transform active:scale-90 border border-slate-200"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Pagination Controls & Live Info */}
      <div className="mt-5 flex items-center justify-between px-2 text-xs">
        {/* Interactive Segment Progress Pills */}
        <div className="flex items-center gap-1.5">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => jumpToSlide(idx)}
                aria-label={`Lihat ${slide.title}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-slate-950'
                    : 'w-2 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            );
          })}
        </div>

        {/* Next Slide Indicator Action */}
        <button
          type="button"
          onClick={() => paginate(1)}
          className="text-xs text-slate-500 hover:text-slate-950 transition-colors flex items-center gap-1"
        >
          <span>Berikutnya:</span>
          <span className="font-bold text-slate-800">{stackedSlide1.title}</span>
          <span className="text-slate-400">→</span>
        </button>
      </div>
    </div>
  );
}

export default HeroImageShowcase;
