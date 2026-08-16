import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PILLAR_STYLES: Record<
  string,
  {
    badge: string;
    text: string;
    bg: string;
    dot: string;
    pinColor: string;
  }
> = {
  Wisata: {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    text: 'text-emerald-800',
    bg: 'bg-emerald-700',
    dot: 'bg-emerald-600',
    pinColor: '#15803d',
  },
  Kuliner: {
    badge: 'bg-amber-50 text-amber-900 border-amber-200/80',
    text: 'text-amber-900',
    bg: 'bg-amber-600',
    dot: 'bg-amber-600',
    pinColor: '#b45309',
  },
  Penginapan: {
    badge: 'bg-slate-100 text-slate-800 border-slate-200',
    text: 'text-slate-800',
    bg: 'bg-slate-800',
    dot: 'bg-slate-600',
    pinColor: '#334155',
  },
  Budaya: {
    badge: 'bg-rose-50 text-rose-800 border-rose-200/80',
    text: 'text-rose-800',
    bg: 'bg-rose-700',
    dot: 'bg-rose-600',
    pinColor: '#be123c',
  },
};
