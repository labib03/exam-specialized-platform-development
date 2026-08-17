import * as dotenv from "dotenv";
import path from "path";

// Pastikan environment variables dimuat baik dari root maupun dari direktori apps/web
dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

import mongoose from "mongoose";
import { connectToDatabase } from "../lib/db";
import { Destination } from "../lib/models/Destination";
import { User } from "../lib/models/User";

const destinationsData = [
  // ==========================================
  // 1. BALI & NUSA TENGGARA
  // ==========================================
  {
    title: "Pura Luhur Uluwatu",
    slug: "pura-luhur-uluwatu",
    category: "Budaya",
    subCategory: "Candi & Tempat Bersejarah",
    region: "Bali",
    city: "Badung",
    thumbnail:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Pura Luhur Uluwatu berdiri megah di atas tebing karang setinggi 70 meter yang menjorok langsung ke Samudera Hindia di ujung barat daya Pulau Bali. Pura ini merupakan salah satu Pura Sad Kahyangan penjaga spiritual Bali. Setiap sore menjelang matahari terbenam, panggung terbuka Uluwatu menggelar pertunjukan Tari Kecak spektakuler dengan latar belakang senja cakrawala.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 380,
    },
    priceRange: {
      min: 50000,
      max: 150000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [115.0847, -8.8291],
      address: "Pecatu, Kec. Kuta Selatan",
      formattedAddress:
        "Pecatu, Kec. Kuta Selatan, Kabupaten Badung, Bali 80361",
    },
    tags: ["Tari Kecak", "Sunset", "Pura Tebing", "Budaya Hindu", "Spot Foto"],
    rating: 4.8,
    viewCount: 14200,
  },
  {
    title: "Pantai Kelingking (T-Rex Cliff) Nusa Penida",
    slug: "pantai-kelingking-nusa-penida",
    category: "Wisata",
    subCategory: "Wisata Pantai Tebing Ikonik",
    region: "Bali",
    city: "Klungkung",
    thumbnail:
      "https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Pantai Kelingking di Nusa Penida terkenal di dunia karena tebing kapur menyerupai dinosaurus T-Rex yang menjorok ke air laut toska. Pemandangan dari atas tebing setinggi 200 meter ini menjadi salah satu panorama paling ikonik di Indonesia.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 345,
    },
    priceRange: {
      min: 10000,
      max: 25000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [115.4739, -8.7506],
      address: "Bunga Mekar, Nusa Penida",
      formattedAddress:
        "Bunga Mekar, Kec. Nusa Penida, Kabupaten Klungkung, Bali 80771",
    },
    tags: [
      "T-Rex Cliff",
      "Nusa Penida",
      "Tebing Karang",
      "Pantai Pasir Putih",
      "Spot Foto Viral",
    ],
    rating: 4.8,
    viewCount: 24500,
  },
  {
    title: "Bebek Bengil Ubud",
    slug: "bebek-bengil-ubud",
    category: "Kuliner",
    subCategory: "Kuliner Tradisional Bali",
    region: "Bali",
    city: "Gianyar",
    thumbnail:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Beroperasi sejak tahun 1990 di tengah pematang sawah Ubud, Bebek Bengil menyajikan Crispy Duck legendaris dengan bumbu basa genep Bali, sambal matah otentik, dan sayur urap yang renyah dan gurih.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 310,
    },
    priceRange: {
      min: 95000,
      max: 300000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [115.2631, -8.5147],
      address: "Jl. Hanoman, Padangtegal, Ubud",
      formattedAddress:
        "Jl. Hanoman, Padangtegal, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571",
    },
    tags: ["Bebek Crispy", "Sambal Matah", "Ubud Dining", "Kuliner Bali"],
    rating: 4.6,
    viewCount: 10400,
  },
  {
    title: "AYANA Resort and Spa Bali",
    slug: "ayana-resort-and-spa-bali",
    category: "Penginapan",
    subCategory: "Luxury Cliff Resort & Villas",
    region: "Bali",
    city: "Badung",
    thumbnail:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Resor tebing seluas 90 hektar di Teluk Jimbaran dengan Rock Bar ikonik, kolam renang infinity menghadap Samudera Hindia, dan layanan spa kelas dunia.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 290,
    },
    priceRange: {
      min: 3800000,
      max: 15000000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [115.1328, -8.7842],
      address: "Jl. Karang Mas Sejahtera, Jimbaran",
      formattedAddress:
        "Jl. Karang Mas Sejahtera, Jimbaran, Kec. Kuta Selatan, Kabupaten Badung, Bali 80364",
    },
    tags: ["Rock Bar", "Luxury Resort", "Infinity Pool", "Jimbaran Sunset"],
    rating: 4.9,
    viewCount: 18900,
  },
  {
    title: "Taman Nasional Komodo & Pulau Padar",
    slug: "taman-nasional-komodo-pulau-padar",
    category: "Wisata",
    subCategory: "Wisata Bahari & Konservasi Alam",
    region: "Nusa Tenggara Timur",
    city: "Manggarai Barat",
    thumbnail:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Situs Warisan Dunia UNESCO dengan pemandangan 3 teluk berwarna pasir unik di Pulau Padar, serta habitat alami kadal purba terbesar di dunia, Komodo.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 215,
    },
    priceRange: {
      min: 150000,
      max: 600000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [119.5742, -8.6536],
      address: "Kepulauan Komodo",
      formattedAddress:
        "Kepulauan Komodo, Kabupaten Manggarai Barat, Nusa Tenggara Timur",
    },
    tags: [
      "Pulau Padar",
      "Komodo Dragon",
      "Pink Beach",
      "UNESCO World Heritage",
    ],
    rating: 5.0,
    viewCount: 32000,
  },
  {
    title: "Desa Adat Wae Rebo",
    slug: "desa-adat-wae-rebo",
    category: "Budaya",
    subCategory: "Desa Adat di Atas Awan",
    region: "Nusa Tenggara Timur",
    city: "Manggarai",
    thumbnail:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Wae Rebo adalah desa tradisional terpencil di ketinggian 1.200 mdpl Flores. Terkenal dengan 7 rumah kerucut unik bernama Mbaru Niang yang sarat filosofi persaudaraan dan keharmonisan alam.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 410,
    },
    priceRange: {
      min: 250000,
      max: 400000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [120.2872, -8.7712],
      address: "Satar Lenda, Satar Mese Barat",
      formattedAddress:
        "Wae Rebo, Satar Lenda, Kec. Satar Mese Barat, Kabupaten Manggarai, NTT 86552",
    },
    tags: ["Mbaru Niang", "Desa Adat", "Flores", "UNESCO Heritage"],
    rating: 4.9,
    viewCount: 15400,
  },
  {
    title: "Gunung Rinjani & Danau Segara Anak",
    slug: "gunung-rinjani-danau-segara-anak",
    category: "Wisata",
    subCategory: "Pendakian Gunung & Danau Vulkanik",
    region: "Nusa Tenggara Barat",
    city: "Lombok Timur",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Gunung berapi tertinggi kedua di Indonesia dengan puncak 3.726 mdpl. Menyajikan kaldera megah berair biru kehijauan, Segara Anak, dan anak gunung baru Gunung Barujari.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 460,
    },
    priceRange: {
      min: 150000,
      max: 2500000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [116.4578, -8.4113],
      address: "Taman Nasional Gunung Rinjani, Sembalun",
      formattedAddress: "Sembalun, Kabupaten Lombok Timur, Nusa Tenggara Barat",
    },
    tags: ["Rinjani", "Segara Anak", "Trekking", "Volcano", "Lombok"],
    rating: 4.9,
    viewCount: 22100,
  },

  // ==========================================
  // 2. PULAU JAWA
  // ==========================================
  {
    title: "Candi Borobudur Magelang",
    slug: "candi-borobudur-magelang",
    category: "Budaya",
    subCategory: "Candi Buddha Terbesar di Dunia",
    region: "Jawa Tengah",
    city: "Magelang",
    thumbnail:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Mahakarya arsitektur Buddha abad ke-8 yang dibangun dari 2 juta balok batu vulkanik. Dihiasi 2.672 panel relief dan 504 arca Buddha, Candi Borobudur menyajikan pemandangan magis saat matahari terbit di antara stupa-stupanya.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 395,
    },
    priceRange: {
      min: 50000,
      max: 150000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [110.2038, -7.6079],
      address: "Jl. Badrawati, Borobudur",
      formattedAddress:
        "Jl. Badrawati, Borobudur, Kec. Borobudur, Kabupaten Magelang, Jawa Tengah 56553",
    },
    tags: ["Borobudur", "UNESCO", "Candi Buddha", "Wisata Sejarah", "Sunrise"],
    rating: 4.9,
    viewCount: 45000,
  },
  {
    title: "Keraton & Taman Sari Yogyakarta",
    slug: "keraton-taman-sari-yogyakarta",
    category: "Budaya",
    subCategory: "Keraton & Peninggalan Sejarah",
    region: "Yogyakarta",
    city: "Yogyakarta",
    thumbnail:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Pusat kebudayaan Jawa yang memadukan arsitektur istana Sultan dengan keindahan Taman Sari Water Castle dan lorong bawah tanah Masjid Sumur Gumuling.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 330,
    },
    priceRange: {
      min: 15000,
      max: 30000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [110.3592, -7.8099],
      address: "Patehan, Kecamatan Kraton",
      formattedAddress:
        "Patehan, Kecamatan Kraton, Kota Yogyakarta, DI Yogyakarta 55133",
    },
    tags: ["Keraton", "Taman Sari", "Warisan Sejarah", "Budaya Jawa"],
    rating: 4.7,
    viewCount: 9800,
  },
  {
    title: "Gudeg Yu Djum Wijilan 167",
    slug: "gudeg-yu-djum-wijilan-167",
    category: "Kuliner",
    subCategory: "Kuliner Legendaris Tradisional",
    region: "Yogyakarta",
    city: "Yogyakarta",
    thumbnail:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Gudeg kering khas Jogja yang dimasak dengan kayu bakar selama berjam-jam menggunakan nangka muda, krecek gurih pedas, dan telur bebek pindang legendaris.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 270,
    },
    priceRange: {
      min: 25000,
      max: 180000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [110.3667, -7.8037],
      address: "Jl. Wijilan No. 167, Panembahan",
      formattedAddress:
        "Jl. Wijilan No. 167, Panembahan, Kecamatan Kraton, Kota Yogyakarta 55131",
    },
    tags: ["Gudeg Kering", "Kuliner Legendaris", "Oleh-oleh Jogja"],
    rating: 4.7,
    viewCount: 11200,
  },
  {
    title: "Taman Nasional Bromo Tengger Semeru",
    slug: "taman-nasional-bromo-tengger-semeru",
    category: "Wisata",
    subCategory: "Gunung Berapi & Lautan Pasir",
    region: "Jawa Timur",
    city: "Probolinggo",
    thumbnail:
      "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Pemandangan kaldera kaliber dunia dengan kawah aktif Gunung Bromo, lautan pasir berbisik seluas 10 kilometer persegi, bukit Teletubbies, dan pesona sunrise dari Penanjakan 1.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 315,
    },
    priceRange: {
      min: 30000,
      max: 350000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [112.9531, -7.9425],
      address: "Kawasan Kaldera Bromo, Sukapura",
      formattedAddress: "Kec. Sukapura, Kabupaten Probolinggo, Jawa Timur",
    },
    tags: ["Bromo", "Lautan Pasir", "Sunrise", "Gunung Berapi", "Jeep Tour"],
    rating: 4.9,
    viewCount: 38000,
  },
  {
    title: "Kawah Putih Ciwidey",
    slug: "kawah-putih-ciwidey",
    category: "Wisata",
    subCategory: "Danau Kawah Belerang Alami",
    region: "Jawa Barat",
    city: "Bandung",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Danau kawah vulkanik dari Gunung Patuha yang memiliki air berwarna putih kehijauan surealis dengan bebatuan kapur dan pohon cantigi kering yang eksotis di dataran tinggi Bandung Selatan.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 285,
    },
    priceRange: {
      min: 30000,
      max: 90000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [107.4021, -7.1662],
      address: "Jl. Raya Soreang Ciwidey Km 25",
      formattedAddress:
        "Sugihmukti, Kec. Pasirjambu, Kabupaten Bandung, Jawa Barat 40972",
    },
    tags: ["Ciwidey", "Kawah Putih", "Bandung", "Wisata Alam", "Sejuk"],
    rating: 4.6,
    viewCount: 16200,
  },
  {
    title: "Plataran Heritage Borobudur Hotel",
    slug: "plataran-heritage-borobudur-hotel",
    category: "Penginapan",
    subCategory: "Luxury Heritage Resort",
    region: "Jawa Tengah",
    city: "Magelang",
    thumbnail:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Hotel bergaya kolonial Jawa nan elegan yang terletak di tengah hamparan sawah dan perbukitan Menoreh, hanya berjarak beberapa menit dari Candi Borobudur.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 260,
    },
    priceRange: {
      min: 1800000,
      max: 6000000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [110.1989, -7.6183],
      address: "Dusun Kretek, Karangrejo, Borobudur",
      formattedAddress:
        "Dusun Kretek, Karangrejo, Kec. Borobudur, Kabupaten Magelang, Jawa Tengah 56553",
    },
    tags: ["Resort Mewah", "Borobudur", "Bukit Menoreh", "Heritage"],
    rating: 4.8,
    viewCount: 7800,
  },

  // ==========================================
  // 3. PULAU SUMATERA
  // ==========================================
  {
    title: "Danau Toba & Pulau Samosir",
    slug: "danau-toba-pulau-samosir",
    category: "Wisata",
    subCategory: "Danau Vulkanik Raksasa & Geopark",
    region: "Sumatera Utara",
    city: "Samosir",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Danau vulkanik terbesar di dunia yang terbentuk dari letusan supervolcano 74.000 tahun silam. Di tengahnya terdapat Pulau Samosir dengan kekayaan budaya Batak Toba, Rumah Bolon, dan Makam Raja Sidabutar di Tomok.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 440,
    },
    priceRange: {
      min: 15000,
      max: 100000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [98.7125, 2.6845],
      address: "Tuktuk Siadong, Simanindo",
      formattedAddress: "Pulau Samosir, Kabupaten Samosir, Sumatera Utara",
    },
    tags: ["Danau Toba", "Samosir", "Geopark UNESCO", "Batak", "Wisata Alam"],
    rating: 4.9,
    viewCount: 31000,
  },
  {
    title: "Lembah Harau & Ngarai Granit",
    slug: "lembah-harau-ngarai-granit",
    category: "Wisata",
    subCategory: "Ngarai Tebing Granit & Air Terjun",
    region: "Sumatera Barat",
    city: "Lima Puluh Kota",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Dijuluki sebagai Yosemite-nya Indonesia, Lembah Harau diapit tebing batu granit vertikal setinggi 100-500 meter dengan hamparan sawah dan 6 air terjun alami nan jernih.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 380,
    },
    priceRange: {
      min: 15000,
      max: 50000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [100.6667, -0.1],
      address: "Tarantang, Kec. Harau",
      formattedAddress:
        "Tarantang, Kec. Harau, Kabupaten Lima Puluh Kota, Sumatera Barat 26271",
    },
    tags: ["Yosemite Indonesia", "Tebing Granit", "Air Terjun", "Lembah Harau"],
    rating: 4.8,
    viewCount: 9200,
  },
  {
    title: "Restoran Padang Pagi Sore Juanda",
    slug: "restoran-padang-pagi-sore-juanda",
    category: "Kuliner",
    subCategory: "Rumah Makan Minang Otentik",
    region: "Sumatera Barat",
    city: "Padang",
    thumbnail:
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Dikenal sebagai rajanya rendang Minang, menyajikan daging rendang kaya rempah yang empuk, ayam pop khas, dan aneka balado otentik.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 320,
    },
    priceRange: {
      min: 35000,
      max: 200000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [100.3556, -0.9525],
      address: "Jl. Ir. H. Juanda No. 1",
      formattedAddress:
        "Jl. Ir. H. Juanda No. 1, Rimbo Kaluang, Kec. Padang Barat, Kota Padang, Sumatera Barat 25115",
    },
    tags: ["Rendang", "Ayam Pop", "Masakan Padang", "Kuliner Nusantara"],
    rating: 4.8,
    viewCount: 8900,
  },
  {
    title: "Pempek Candy Palembang",
    slug: "pempek-candy-palembang",
    category: "Kuliner",
    subCategory: "Kuliner Ikan & Cuko Tradisional",
    region: "Sumatera Selatan",
    city: "Palembang",
    thumbnail:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Salah satu ikon kuliner Palembang yang menyajikan pempek kapal selam, lenjer, dan adaan dari ikan tenggiri segar dengan kuah cuko kental asam manis pedas yang khas.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 250,
    },
    priceRange: {
      min: 20000,
      max: 150000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [104.7565, -2.9761],
      address: "Jl. Jend. Sudirman No. 149",
      formattedAddress:
        "Jl. Jend. Sudirman No. 149, Sungai Pangeran, Kec. Ilir Timur I, Kota Palembang, Sumatera Selatan 30126",
    },
    tags: ["Pempek", "Cuko Palembang", "Kuliner Palembang", "Tenggiri"],
    rating: 4.7,
    viewCount: 10500,
  },
  {
    title: "Masjid Raya Baiturrahman Banda Aceh",
    slug: "masjid-raya-baiturrahman-banda-aceh",
    category: "Budaya",
    subCategory: "Peninggalan Kesultanan & Landmark Religi",
    region: "Aceh",
    city: "Banda Aceh",
    thumbnail:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Simbol spiritual, sejarah, dan ketangguhan rakyat Aceh. Dibangun pada masa Kesultanan Aceh abad ke-17 dengan arsitektur perpaduan Mughal-Eropa dan payung hidrolik raksasa nan megah.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 360,
    },
    priceRange: {
      min: 0,
      max: 20000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [95.3195, 5.5537],
      address: "Jl. Moh. Jam No. 1, Kampung Baru",
      formattedAddress:
        "Jl. Moh. Jam No. 1, Kampung Baru, Kec. Baiturrahman, Kota Banda Aceh, Aceh 23242",
    },
    tags: ["Baiturrahman", "Aceh", "Wisata Religi", "Sejarah", "Landmark"],
    rating: 4.9,
    viewCount: 17500,
  },

  // ==========================================
  // 4. PULAU KALIMANTAN
  // ==========================================
  {
    title: "Taman Nasional Tanjung Puting",
    slug: "taman-nasional-tanjung-puting",
    category: "Wisata",
    subCategory: "Konservasi Orangutan & Hutan Hujan Tropis",
    region: "Kalimantan Tengah",
    city: "Kotawaringin Barat",
    thumbnail:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Pusat rehabilitasi orangutan terbesar di dunia di Camp Leakey. Pengunjung menyusuri Sungai Sekonyer menggunakan perahu klotok tradisional di tengah rimba Borneo yang masih murni.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 520,
    },
    priceRange: {
      min: 150000,
      max: 3500000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [111.9328, -2.7933],
      address: "Teluk Pulai, Kumai",
      formattedAddress:
        "Teluk Pulai, Kec. Kumai, Kabupaten Kotawaringin Barat, Kalimantan Tengah 74181",
    },
    tags: [
      "Tanjung Puting",
      "Orangutan",
      "Camp Leakey",
      "Klotok",
      "Rimba Borneo",
    ],
    rating: 4.9,
    viewCount: 21000,
  },
  {
    title: "Kepulauan Derawan & Danau Ubur-ubur Kakaban",
    slug: "kepulauan-derawan-danau-kakaban",
    category: "Wisata",
    subCategory: "Wisata Bahari & Penyu Raksasa",
    region: "Kalimantan Timur",
    city: "Berau",
    thumbnail:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Surga bahari Kalimantan Timur dengan pulau Sangalaki, Maratua, dan danau purba Kakaban di mana wisatawan dapat berenang bersama ribuan ubur-ubur tanpa sengat yang langka.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 430,
    },
    priceRange: {
      min: 500000,
      max: 4500000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [118.2436, 2.2858],
      address: "Kepulauan Derawan",
      formattedAddress: "Kepulauan Derawan, Kabupaten Berau, Kalimantan Timur",
    },
    tags: ["Derawan", "Kakaban", "Ubur-ubur", "Diving", "Penyu Hijau"],
    rating: 4.9,
    viewCount: 18700,
  },
  {
    title: "Pasar Terapung Lok Baintan",
    slug: "pasar-terapung-lok-baintan",
    category: "Budaya",
    subCategory: "Pasar Sungai Tradisional",
    region: "Kalimantan Selatan",
    city: "Banjar",
    thumbnail:
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Pasar tradisional di atas aliran Sungai Martapura sejak abad ke-18. Para pedagang yang didominasi kaum ibu menjual hasil bumi menggunakan perahu jukung tradisional dengan sistem barter (Bapanduk).",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 340,
    },
    priceRange: {
      min: 10000,
      max: 100000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [114.6542, -3.2842],
      address: "Sungai Martapura, Lok Baintan",
      formattedAddress:
        "Lok Baintan, Kec. Sungai Tabuk, Kabupaten Banjar, Kalimantan Selatan 70653",
    },
    tags: ["Pasar Terapung", "Jukung", "Sungai Martapura", "Budaya Banjar"],
    rating: 4.8,
    viewCount: 12300,
  },
  {
    title: "Soto Banjar Bang Amat",
    slug: "soto-banjar-bang-amat",
    category: "Kuliner",
    subCategory: "Kuliner Khas Sungai Martapura",
    region: "Kalimantan Selatan",
    city: "Banjarmasin",
    thumbnail:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Menyajikan Soto Banjar legendaris berkuah bening kaya rempah kapulaga, cengkeh, kayu manis dan susu dengan ketupat, suwiran ayam kampung, perkedel kentang, dinikmati di tepi Sungai Martapura diiringi musik Panting.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 275,
    },
    priceRange: {
      min: 30000,
      max: 75000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [114.6008, -3.3056],
      address: "Jl. Banua Anyar No. 56",
      formattedAddress:
        "Jl. Banua Anyar No. 56, Benua Anyar, Kec. Banjarmasin Timur, Kota Banjarmasin, Kalimantan Selatan 70121",
    },
    tags: [
      "Soto Banjar",
      "Kuliner Banjarmasin",
      "Tepi Sungai",
      "Musik Panting",
    ],
    rating: 4.7,
    viewCount: 8400,
  },

  // ==========================================
  // 5. PULAU SULAWESI
  // ==========================================
  {
    title: "Desa Adat Kete Kesu",
    slug: "desa-adat-kete-kesu",
    category: "Budaya",
    subCategory: "Desa Adat & Warisan Leluhur",
    region: "Sulawesi Selatan",
    city: "Tana Toraja",
    thumbnail:
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1570789210967-2cac24afeb00?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Kete Kesu adalah desa adat tertua di Tana Toraja dengan deretan rumah adat Tongkonan berukir filosofis, makam gantung purba di tebing cadas, dan patung kayu Tau-Tau.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 510,
    },
    priceRange: {
      min: 20000,
      max: 50000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [119.9042, -2.9863],
      address: "Kampung Kete Kesu, Rantepao",
      formattedAddress:
        "Kete Kesu, Kec. Sanggalangi, Kabupaten Toraja Utara, Sulawesi Selatan 91834",
    },
    tags: ["Tongkonan", "Toraja", "Makam Gantung", "Tau-Tau", "Rambu Solo"],
    rating: 4.9,
    viewCount: 6500,
  },
  {
    title: "Toraja Heritage Hotel",
    slug: "toraja-heritage-hotel",
    category: "Penginapan",
    subCategory: "Cultural Architecture Resort",
    region: "Sulawesi Selatan",
    city: "Tana Toraja",
    thumbnail:
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Resor bintang 4 di pegunungan Rantepao yang mengadopsi kemegahan atap lengkung arsitektur Tongkonan berpadu dengan lanskap hijau sejuk pegunungan.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 290,
    },
    priceRange: {
      min: 900000,
      max: 2500000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [119.8821, -2.9667],
      address: "Jl. Kete Kesu, Karassik, Rantepao",
      formattedAddress:
        "Jl. Kete Kesu, Karassik, Kec. Rantepao, Kabupaten Toraja Utara, Sulawesi Selatan 91831",
    },
    tags: ["Resort Toraja", "Arsitektur Tongkonan", "Pegunungan"],
    rating: 4.6,
    viewCount: 5400,
  },
  {
    title: "Taman Nasional Bunaken",
    slug: "taman-nasional-bunaken",
    category: "Wisata",
    subCategory: "Wisata Bawah Laut Kelas Dunia",
    region: "Sulawesi Utara",
    city: "Manado",
    thumbnail:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Surganya para penyelam dunia di kawasan Segitiga Terumbu Karang dengan dinding karang terjal (vertical drop off) sedalam 25-50 meter dan keanekaragaman ratusan spesies ikan karang.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 435,
    },
    priceRange: {
      min: 50000,
      max: 1200000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [124.7619, 1.6214],
      address: "Pulau Bunaken",
      formattedAddress:
        "Kecamatan Bunaken Kepulauan, Kota Manado, Sulawesi Utara",
    },
    tags: ["Bunaken", "Diving", "Coral Wall", "Manado", "Undersea Park"],
    rating: 4.8,
    viewCount: 20400,
  },
  {
    title: "Coto Nusantara Makassar",
    slug: "coto-nusantara-makassar",
    category: "Kuliner",
    subCategory: "Kuliner Tradisional Makassar",
    region: "Sulawesi Selatan",
    city: "Makassar",
    thumbnail:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Kuliner legendaris Makassar yang menyajikan potongan daging sapi empuk dan jeroan dalam kuah rempah kacang tanah kental nan gurih, disantap bersama ketupat daun kelapa dan sambal tauco.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 240,
    },
    priceRange: {
      min: 30000,
      max: 65000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [119.4086, -5.1328],
      address: "Jl. Nusantara No. 32",
      formattedAddress:
        "Jl. Nusantara No. 32, Pattunuang, Kec. Wajo, Kota Makassar, Sulawesi Selatan 90173",
    },
    tags: [
      "Coto Makassar",
      "Kuliner Makassar",
      "Daging Sapi",
      "Kuliner Legendaris",
    ],
    rating: 4.8,
    viewCount: 13900,
  },
  {
    title: "Taman Nasional Wakatobi",
    slug: "taman-nasional-wakatobi",
    category: "Wisata",
    subCategory: "Biosfer Dunia & Coral Triangle",
    region: "Sulawesi Tenggara",
    city: "Wakatobi",
    thumbnail:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Gugusan empat pulau utama (Wangi-Wangi, Kaledupa, Tomia, Binongko) yang menjadi cagar biosfer dunia UNESCO dengan 750 dari 850 spesies koral dunia.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 495,
    },
    priceRange: {
      min: 150000,
      max: 2000000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [123.5856, -5.3217],
      address: "Kepulauan Wakatobi",
      formattedAddress: "Kabupaten Wakatobi, Sulawesi Tenggara",
    },
    tags: ["Wakatobi", "Cagar Biosfer", "Coral Triangle", "Diving Paradise"],
    rating: 4.9,
    viewCount: 16800,
  },

  // ==========================================
  // 6. KEPULAUAN MALUKU
  // ==========================================
  {
    title: "Benteng Belgica & Kepulauan Banda Neira",
    slug: "benteng-belgica-kepulauan-banda-neira",
    category: "Budaya",
    subCategory: "Benteng Kolonial & Jalur Rempah Pala",
    region: "Maluku",
    city: "Maluku Tengah",
    thumbnail:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Benteng pertahanan VOC abad ke-17 berbentuk pentagon di atas bukit Banda Neira. Pulau ini merupakan pusat perdagangan rempah pala dunia pada masa kolonial yang dikelilingi laut biru jernih dan Gunung Api Banda.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 470,
    },
    priceRange: {
      min: 20000,
      max: 50000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [129.9044, -4.5262],
      address: "Nusantara, Banda Neira",
      formattedAddress:
        "Nusantara, Kec. Banda, Kabupaten Maluku Tengah, Maluku",
    },
    tags: [
      "Banda Neira",
      "Benteng Belgica",
      "Jalur Rempah",
      "Sejarah VOC",
      "Pala",
    ],
    rating: 4.9,
    viewCount: 17800,
  },

  // ==========================================
  // 7. PULAU PAPUA
  // ==========================================
  {
    title: "Kepulauan Raja Ampat (Pianemo & Wayag)",
    slug: "kepulauan-raja-ampat-pianemo",
    category: "Wisata",
    subCategory: "Kepulauan Karst & Keanekaragaman Hayati Laut",
    region: "Papua Barat Daya",
    city: "Raja Ampat",
    thumbnail:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Gugusan bukit karst zamrud di atas perairan toska Raja Ampat adalah mahakarya alam terindah di bumi. Merupakan rumah bagi 75% spesies karang dunia, surga manta ray, dan pemandangan spektakuler dari puncak gardu pandang Pianemo.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 580,
    },
    priceRange: {
      min: 500000,
      max: 10000000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [130.2683, -0.5636],
      address: "Gugusan Pulau Pianemo, Waigeo Barat",
      formattedAddress:
        "Kepulauan Pianemo, Kabupaten Raja Ampat, Papua Barat Daya",
    },
    tags: ["Raja Ampat", "Pianemo", "Surga Bahari", "Karst", "Diving Manta"],
    rating: 5.0,
    viewCount: 52000,
  },
  {
    title: "Lembah Baliem Wamena",
    slug: "lembah-baliem-wamena",
    category: "Budaya",
    subCategory: "Festival Adat & Suku Pedalaman Dani",
    region: "Papua Pegunungan",
    city: "Jayawijaya",
    thumbnail:
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Lembah pegunungan spektakuler di ketinggian 1.600 mdpl yang menjadi rumah bagi Suku Dani, Lani, dan Yali. Terkenal dengan Festival Budaya Lembah Baliem, tradisi bakar batu, dan rumah Honai tradisional.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 510,
    },
    priceRange: {
      min: 50000,
      max: 3000000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [138.9442, -4.0983],
      address: "Wamena, Lembah Baliem",
      formattedAddress: "Kabupaten Jayawijaya, Papua Pegunungan",
    },
    tags: ["Lembah Baliem", "Suku Dani", "Honai", "Festival Adat", "Wamena"],
    rating: 4.9,
    viewCount: 14700,
  },
  {
    title: "Restoran Yougwa Danau Sentani (Papeda & Ikan Kuah Kuning)",
    slug: "restoran-yougwa-danau-sentani",
    category: "Kuliner",
    subCategory: "Kuliner Khas Papua & Pemandangan Danau",
    region: "Papua",
    city: "Jayapura",
    thumbnail:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    ],
    articleContent:
      "Menyantap papeda sagu otentik berpadu dengan gurih asam segarnya Ikan Gabus Danau Sentani Kuah Kuning dan tumis bunga pepaya, langsung di saung terapung tepi Danau Sentani nan tenang.",
    video: {
      youtubeId: "m1IUGdK7X0U",
      durationSeconds: 270,
    },
    priceRange: {
      min: 40000,
      max: 180000,
      currency: "IDR",
    },
    location: {
      type: "Point",
      coordinates: [140.5283, -2.5854],
      address: "Jl. Raya Abepura - Sentani",
      formattedAddress:
        "Jl. Raya Abepura - Sentani, Asei Kecil, Sentani Timur, Kabupaten Jayapura, Papua 99351",
    },
    tags: ["Papeda", "Ikan Kuah Kuning", "Danau Sentani", "Kuliner Papua"],
    rating: 4.8,
    viewCount: 9600,
  },
];

async function seedDatabase() {
  console.log("🚀 Memulai proses Database Seeder...\n");

  if (!process.env.MONGODB_URI) {
    console.error(
      "❌ MONGODB_URI belum diset di environment variables (.env).",
    );
    console.log(
      'Silakan set MONGODB_URI di .env atau jalankan dengan MONGODB_URI="mongodb://..." npx ts-node scripts/seed.ts',
    );
    process.exit(1);
  }

  try {
    console.log("📡 Menghubungkan ke MongoDB...");
    await connectToDatabase();
    console.log("✅ Berhasil terhubung ke MongoDB.");

    // 1. Pengecekan data yang sudah ada di database berdasarkan slug
    console.log("🔍 Memeriksa data destinasi yang sudah ada di database...");
    const existingDestinations = await Destination.find({}, "slug").lean();
    const existingSlugSet = new Set(
      existingDestinations.map((d: any) => d.slug),
    );

    const newDestinations = destinationsData.filter(
      (d) => !existingSlugSet.has(d.slug),
    );
    const skippedCount = destinationsData.length - newDestinations.length;

    // 2. Insert hanya data yang belum ada
    if (newDestinations.length > 0) {
      console.log(
        `📥 Menyuntikkan ${newDestinations.length} destinasi baru (Dilewati: ${skippedCount} karena sudah ada)...`,
      );
      await Destination.insertMany(newDestinations);
      console.log(
        `✅ Berhasil menambahkan ${newDestinations.length} data destinasi baru!\n`,
      );
    } else {
      console.log(
        `ℹ️ Seluruh destinasi (${destinationsData.length}) sudah ada di database. Tidak ada data yang di-insert ulang.\n`,
      );
    }

    // 3. Buat / Perbarui Demo User
    console.log("👤 Memeriksa / Membuat Demo User...");
    const demoEmail = "explorer@indonesia-travel.id";
    let demoUser = await User.findOne({ email: demoEmail });

    // Ambil sampel ID destinasi dari database untuk favorit demo user
    const sampleDestinations = await Destination.find().limit(3);
    const sampleFavorites = sampleDestinations.map((d) => d._id);

    if (!demoUser) {
      demoUser = await User.create({
        name: "Nusantara Explorer",
        email: demoEmail,
        password: "Password123!",
        preferences: {
          categories: ["Wisata", "Budaya", "Kuliner"],
          regions: ["Bali", "Yogyakarta", "Papua Barat Daya", "Sumatera Utara"],
        },
        favorites: sampleFavorites,
      });
      console.log(
        `✅ Demo User dibuat: ${demoUser.email} (ID: ${demoUser._id})`,
      );
    } else {
      demoUser.favorites = sampleFavorites;
      await demoUser.save();
      console.log(`✅ Demo User diperbarui: ${demoUser.email}`);
    }

    // 4. Ringkasan Total Data di Database
    console.log("\n📊 Ringkasan Data Destinasi di Database:");
    const totalCount = await Destination.countDocuments();
    const counts = await Destination.aggregate([
      { $group: { _id: "$category", total: { $sum: 1 } } },
    ]);
    console.log(`   Total Keseluruhan: ${totalCount} destinasi`);
    counts.forEach((c) => {
      console.log(`   - ${c._id}: ${c.total} destinasi`);
    });

    console.log("\n✨ Database Seeding Selesai dengan Sukses!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Gagal menjalankan seeder:", error);
    process.exit(1);
  }
}

// Jalankan seeder
seedDatabase();
