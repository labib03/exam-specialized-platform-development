import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from 'sonner';
import 'leaflet/dist/leaflet.css';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NusantaraGuide - Eksplorasi Wisata, Kuliner & Budaya Indonesia',
  description:
    'Platform kurasi destinasi wisata, kuliner legendaris, akomodasi, dan cagar budaya Nusantara dengan rekomendasi cerdas dan peta interaktif.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${sansFont.variable} font-sans scroll-smooth`}>
      <body className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <Toaster richColors position="top-right" closeButton />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
