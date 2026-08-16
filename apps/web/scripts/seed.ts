import * as dotenv from 'dotenv';
import path from 'path';

// Pastikan environment variables dimuat baik dari root maupun dari direktori apps/web
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

import mongoose from 'mongoose';
import { connectToDatabase } from '../lib/db';
import { Destination } from '../lib/models/Destination';
import { User } from '../lib/models/User';

const destinationsData = [
  // 1. BUDAYA - Bali (Pura Luhur Uluwatu)
  {
    title: 'Pura Luhur Uluwatu',
    slug: 'pura-luhur-uluwatu',
    category: 'Budaya',
    subCategory: 'Candi & Tempat Bersejarah',
    region: 'Bali',
    city: 'Badung',
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Pura Luhur Uluwatu berdiri megah di atas tebing karang setinggi 70 meter yang menjorok langsung ke Samudera Hindia di ujung barat daya Pulau Bali. Pura ini merupakan salah satu Pura Sad Kahyangan yang dipercaya sebagai pilar spiritual penjaga Bali dari roh jahat. Setiap sore menjelang matahari terbenam, panggung terbuka Uluwatu menggelar pertunjukan Tari Kecak spektakuler dengan latar belakang senja cakrawala yang memukau.',
    video: {
      youtubeId: 'K4wO0Y18k60',
      durationSeconds: 420,
    },
    priceRange: {
      min: 50000,
      max: 150000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [115.0847, -8.8291], // [Longitude, Latitude]
      address: 'Pecatu, Kec. Kuta Selatan',
      formattedAddress: 'Pecatu, Kec. Kuta Selatan, Kabupaten Badung, Bali 80361',
    },
    tags: ['Tari Kecak', 'Sunset', 'Pura Tebing', 'Budaya Hindu', 'Spot Foto'],
    rating: 4.8,
    viewCount: 14200,
  },

  // 2. BUDAYA - Yogyakarta (Kawasan Keraton & Tamansari)
  {
    title: 'Keraton & Taman Sari Yogyakarta',
    slug: 'keraton-taman-sari-yogyakarta',
    category: 'Budaya',
    subCategory: 'Keraton & Peninggalan Sejarah',
    region: 'Yogyakarta',
    city: 'Yogyakarta',
    thumbnail: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Keraton Ngayogyakarta Hadiningrat bersama Taman Sari Water Castle adalah mahakarya arsitektur Jawa-Portugis abad ke-18. Kawasan ini bukan hanya kediaman resmi Sultan Hamengkubuwono, namun juga pusat pelestarian filosofi budaya Jawa, museum pusaka kerajaan, dan kompleks pemandian putri raja yang memiliki lorong bawah tanah Masjid Sumur Gumuling.',
    video: {
      youtubeId: 'xGqfF28N4mU',
      durationSeconds: 360,
    },
    priceRange: {
      min: 15000,
      max: 30000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [110.3592, -7.8099],
      address: 'Patehan, Kecamatan Kraton',
      formattedAddress: 'Patehan, Kecamatan Kraton, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55133',
    },
    tags: ['Keraton', 'Taman Sari', 'Warisan Sejarah', 'Budaya Jawa', 'Museum'],
    rating: 4.7,
    viewCount: 9800,
  },

  // 3. BUDAYA - Tana Toraja (Kete Kesu)
  {
    title: 'Desa Adat Kete Kesu',
    slug: 'desa-adat-kete-kesu',
    category: 'Budaya',
    subCategory: 'Desa Adat & Warisan Leluhur',
    region: 'Sulawesi Selatan',
    city: 'Tana Toraja',
    thumbnail: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Kete Kesu adalah desa adat tertua di Tana Toraja yang telah berusia lebih dari 400 tahun. Di desa ini berjejer rumah adat Tongkonan dengan ukiran kayu bernilai filosofis tinggi dan lumbung padi Alang. Di tebing batu belakang desa, terdapat makam gantung purba, peti jenazah erong berukir kepala hewan, serta patung kayu Tau-Tau penjelmaan leluhur bangsawan Toraja.',
    video: {
      youtubeId: 'uW4Wv9hG4n0',
      durationSeconds: 510,
    },
    priceRange: {
      min: 20000,
      max: 50000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [119.9042, -2.9863],
      address: 'Kampung Kete Kesu, Rantepao',
      formattedAddress: 'Kete Kesu, Kec. Sanggalangi, Kabupaten Toraja Utara, Sulawesi Selatan 91834',
    },
    tags: ['Tongkonan', 'Toraja', 'Makam Gantung', 'Tau-Tau', 'Adat Rambu Solo'],
    rating: 4.9,
    viewCount: 6500,
  },

  // 4. KULINER - Yogyakarta (Gudeg Yu Djum Wijilan)
  {
    title: 'Gudeg Yu Djum Wijilan 167',
    slug: 'gudeg-yu-djum-wijilan-167',
    category: 'Kuliner',
    subCategory: 'Kuliner Legendaris Tradisional',
    region: 'Yogyakarta',
    city: 'Yogyakarta',
    thumbnail: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Gudeg Yu Djum adalah pelopor gudeg kering legendaris di Jalan Wijilan sejak tahun 1950. Dimasak menggunakan kayu bakar selama berjam-jam dengan resep nangka muda asli, krecek pedas gurih, telur bebek pindang, dan ayam kampung empuk. Disajikan hangat atau dikemas dalam besek dan kendil tanah liat khas Jogja.',
    video: {
      youtubeId: '69qj8vWp3uA',
      durationSeconds: 280,
    },
    priceRange: {
      min: 25000,
      max: 180000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [110.3667, -7.8037],
      address: 'Jl. Wijilan No. 167, Panembahan',
      formattedAddress: 'Jl. Wijilan No. 167, Panembahan, Kecamatan Kraton, Kota Yogyakarta 55131',
    },
    tags: ['Gudeg Kering', 'Kuliner Legendaris', 'Oleh-oleh Jogja', 'Krecek', 'Ayam Kampung'],
    rating: 4.7,
    viewCount: 11200,
  },

  // 5. KULINER - Padang (Restoran Pagi Sore)
  {
    title: 'Restoran Padang Pagi Sore Juanda',
    slug: 'restoran-padang-pagi-sore-juanda',
    category: 'Kuliner',
    subCategory: 'Rumah Makan Minang Otentik',
    region: 'Sumatera Barat',
    city: 'Padang',
    thumbnail: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Dikenal dengan julukan Rajanya Rendang, Restoran Pagi Sore menyajikan kelezatan masakan Minangkabau otentik. Daging rendang hitam pekat yang empuk dengan bumbu rempah kelapa kaya rasa, ayam pop lembut gurih dengan cocolan sambal tomat khas, serta belut balado yang renyah menjadikan pengalaman kuliner Minang tak tertandingi.',
    video: {
      youtubeId: 'X9L1K_H40vE',
      durationSeconds: 310,
    },
    priceRange: {
      min: 35000,
      max: 200000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [100.3556, -0.9525],
      address: 'Jl. Ir. H. Juanda No. 1, Rimbo Kaluang',
      formattedAddress: 'Jl. Ir. H. Juanda No. 1, Rimbo Kaluang, Kec. Padang Barat, Kota Padang, Sumatera Barat 25115',
    },
    tags: ['Rendang', 'Ayam Pop', 'Masakan Padang', 'Kuliner Nusantara', 'Rempah'],
    rating: 4.8,
    viewCount: 8900,
  },

  // 6. KULINER - Bali (Bebek Bengil Ubud)
  {
    title: 'Bebek Bengil Ubud (Dirty Duck Diner)',
    slug: 'bebek-bengil-ubud',
    category: 'Kuliner',
    subCategory: 'Kuliner Bebek Crispy Tradisional Bali',
    region: 'Bali',
    city: 'Gianyar',
    thumbnail: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Beroperasi sejak tahun 1990 di tengah hamparan sawah hijau Ubud, Bebek Bengil adalah pelopor sajian Crispy Duck legendaris di Bali. Bebek lokal diungkep bersama bumbu basa genep khas Bali lalu digoreng hingga kulitnya luar biasa garing keemasan namun dagingnya tetap juicy, disajikan bersama nasi hangat, sambal matah, dan sayur urap.',
    video: {
      youtubeId: 'J_Vq8yHjHnU',
      durationSeconds: 340,
    },
    priceRange: {
      min: 95000,
      max: 300000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [115.2631, -8.5147],
      address: 'Jl. Hanoman, Padangtegal, Ubud',
      formattedAddress: 'Jl. Hanoman, Padangtegal, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571',
    },
    tags: ['Bebek Crispy', 'Sambal Matah', 'Ubud Dining', 'Kuliner Bali', 'Pemandangan Sawah'],
    rating: 4.6,
    viewCount: 10400,
  },

  // 7. PENGINAPAN - Bali (AYANA Resort Bali)
  {
    title: 'AYANA Resort and Spa Bali',
    slug: 'ayana-resort-and-spa-bali',
    category: 'Penginapan',
    subCategory: 'Luxury Cliff Resort & Villas',
    region: 'Bali',
    city: 'Badung',
    thumbnail: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Terbentang seluas 90 hektar di atas tebing karang Teluk Jimbaran, AYANA Resort Bali menawarkan panorama laut tropis kelas dunia. Terkenal dengan Rock Bar ikonik yang bertengger di atas deburan ombak, 14 kolam renang spektakuler, serta Thalassotherapy Spa kelas dunia yang menggunakan air laut murni Samudera Hindia.',
    video: {
      youtubeId: '4DqvH5gJd28',
      durationSeconds: 480,
    },
    priceRange: {
      min: 3800000,
      max: 15000000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [115.1328, -8.7842],
      address: 'Jl. Karang Mas Sejahtera, Jimbaran',
      formattedAddress: 'Jl. Karang Mas Sejahtera, Jimbaran, Kec. Kuta Selatan, Kabupaten Badung, Bali 80364',
    },
    tags: ['Rock Bar', 'Luxury Resort', 'Infinity Pool', 'Jimbaran Sunset', 'Spa & Wellness'],
    rating: 4.9,
    viewCount: 18900,
  },

  // 8. PENGINAPAN - Labuan Bajo (Plataran Komodo Resort)
  {
    title: 'Plataran Komodo Resort & Spa',
    slug: 'plataran-komodo-resort-spa',
    category: 'Penginapan',
    subCategory: 'Beachfront Eco-Luxury Resort',
    region: 'Nusa Tenggara Timur',
    city: 'Labuan Bajo',
    thumbnail: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Terletak di teluk eksklusif Pantai Waecicu, Plataran Komodo Resort menyuguhkan vila-vila mewah bergaya arsitektur tradisional Indonesia yang menghadap langsung ke perairan jernih Flores. Dilengkapi dermaga privat untuk kapal phinisi, restoran tepi pantai Atlantis on the Rock, dan akses mudah menuju kepulauan Komodo.',
    video: {
      youtubeId: 'P7e7N8Xy9Zs',
      durationSeconds: 390,
    },
    priceRange: {
      min: 4500000,
      max: 18000000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [119.8667, -8.4556],
      address: 'Pantai Waecicu, Labuan Bajo',
      formattedAddress: 'Pantai Waecicu, Labuan Bajo, Kec. Komodo, Kabupaten Manggarai Barat, NTT 86554',
    },
    tags: ['Private Beach', 'Phinisi Dock', 'Luxury Villa', 'Flores Ocean View', 'Sunset Dining'],
    rating: 4.9,
    viewCount: 12500,
  },

  // 9. PENGINAPAN - Tana Toraja (Toraja Heritage Hotel)
  {
    title: 'Toraja Heritage Hotel',
    slug: 'toraja-heritage-hotel',
    category: 'Penginapan',
    subCategory: 'Cultural Architecture Resort',
    region: 'Sulawesi Selatan',
    city: 'Tana Toraja',
    thumbnail: 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Berada di perbukitan sejuk Rantepao pada ketinggian 800 meter di atas permukaan laut, Toraja Heritage Hotel mengusung konsep kemegahan arsitektur Tongkonan tradisional Toraja dengan kenyamanan hotel bintang 4 bertaraf internasional, kolam renang outdoor bernuansa etnik, dan taman tropis yang asri.',
    video: {
      youtubeId: 'Q1tW7sK8t50',
      durationSeconds: 300,
    },
    priceRange: {
      min: 900000,
      max: 2500000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [119.8821, -2.9667],
      address: 'Jl. Kete Kesu, Karassik, Rantepao',
      formattedAddress: 'Jl. Kete Kesu, Karassik, Kec. Rantepao, Kabupaten Toraja Utara, Sulawesi Selatan 91831',
    },
    tags: ['Arsitektur Etnik', 'Resort Toraja', 'Udara Pegunungan', 'Kolam Renang Tradisional'],
    rating: 4.6,
    viewCount: 5400,
  },

  // 10. WISATA - Labuan Bajo (Pulau Padar & TN Komodo)
  {
    title: 'Taman Nasional Komodo & Pulau Padar',
    slug: 'taman-nasional-komodo-pulau-padar',
    category: 'Wisata',
    subCategory: 'Wisata Bahari & Konservasi Alam',
    region: 'Nusa Tenggara Timur',
    city: 'Manggarai Barat',
    thumbnail: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Situs Warisan Dunia UNESCO ini menyajikan lanskap alam paling dramatis di Indonesia. Dari puncak bukit Pulau Padar, pengunjung disuguhkan pemandangan empat teluk dengan pasir pantai berbeda (putih, pink, dan hitam). Kawasan perairannya adalah surga diving manta ray dan karang tropis, sementara di Pulau Rinca dan Komodo menjadi habitat kadal purba terbesar di dunia.',
    video: {
      youtubeId: 'Z8b2F9k1a0E',
      durationSeconds: 620,
    },
    priceRange: {
      min: 150000,
      max: 600000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [119.5742, -8.6536],
      address: 'Kepulauan Komodo',
      formattedAddress: 'Kepulauan Komodo, Kabupaten Manggarai Barat, Nusa Tenggara Timur',
    },
    tags: ['Pulau Padar', 'Komodo Dragon', 'Pink Beach', 'UNESCO World Heritage', 'Diving Manta'],
    rating: 5.0,
    viewCount: 32000,
  },

  // 11. WISATA - Bali (Pantai Kelingking Nusa Penida)
  {
    title: 'Pantai Kelingking (T-Rex Cliff) Nusa Penida',
    slug: 'pantai-kelingking-nusa-penida',
    category: 'Wisata',
    subCategory: 'Wisata Pantai Tebing Ikonik',
    region: 'Bali',
    city: 'Klungkung',
    thumbnail: 'https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Pantai Kelingking di Pulau Nusa Penida terkenal di seluruh dunia karena formasi tebing kapurnya yang menyerupai bentuk kepala Tyrannosaurus Rex menjorok ke perairan laut toska yang bening. Dari atas tebing setinggi 200 meter, pemandangan ombak putih menghantam pasir tersembunyi menciptakan panorama alam yang sangat mempesona.',
    video: {
      youtubeId: 'M8w7c1e3v5E',
      durationSeconds: 380,
    },
    priceRange: {
      min: 10000,
      max: 25000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [115.4739, -8.7506],
      address: 'Bunga Mekar, Nusa Penida',
      formattedAddress: 'Bunga Mekar, Kec. Nusa Penida, Kabupaten Klungkung, Bali 80771',
    },
    tags: ['T-Rex Cliff', 'Nusa Penida', 'Tebing Karang', 'Pantai Pasir Putih', 'Spot Foto Viral'],
    rating: 4.8,
    viewCount: 24500,
  },

  // 12. WISATA - Padang / Sumbar (Lembah Harau)
  {
    title: 'Lembah Harau & Ngarai Granit',
    slug: 'lembah-harau-ngarai-granit',
    category: 'Wisata',
    subCategory: 'Ngarai Tebing Granit & Air Terjun',
    region: 'Sumatera Barat',
    city: 'Lima Puluh Kota',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    ],
    articleContent:
      'Lembah Harau sering dijuluki sebagai Yosemite-nya Indonesia. Ngarai subur ini diapit oleh tebing-tebing batu granit vertikal berwarna-warni setinggi 100 hingga 500 meter. Di antara lembah terbentang sawah hijau permai yang dialiri oleh 6 air terjun alami nan jernih seperti Sarasah Bunta dan Sarasah Aie Luluih.',
    video: {
      youtubeId: 'Y4p7g1e2d30',
      durationSeconds: 450,
    },
    priceRange: {
      min: 15000,
      max: 50000,
      currency: 'IDR',
    },
    location: {
      type: 'Point',
      coordinates: [100.6667, -0.1000],
      address: 'Tarantang, Kec. Harau',
      formattedAddress: 'Tarantang, Kec. Harau, Kabupaten Lima Puluh Kota, Sumatera Barat 26271',
    },
    tags: ['Yosemite Indonesia', 'Tebing Granit', 'Air Terjun', 'Panjat Tebing', 'Alam Lembah'],
    rating: 4.8,
    viewCount: 9200,
  },
];

async function seedDatabase() {
  console.log('🚀 Memulai proses Database Seeder...\n');

  if (!process.env.MONGODB_URI) {
    console.error('❌ MONGODB_URI belum diset di environment variables (.env).');
    console.log('Silakan set MONGODB_URI di .env atau jalankan dengan MONGODB_URI="mongodb://..." npx ts-node scripts/seed.ts');
    process.exit(1);
  }

  try {
    console.log('📡 Menghubungkan ke MongoDB...');
    await connectToDatabase();
    console.log('✅ Berhasil terhubung ke MongoDB.');

    // 1. Bersihkan koleksi destinasi lama (opsional / upsert)
    console.log('🧹 Membersihkan & menginisialisasi ulang data destinasi...');
    await Destination.deleteMany({});
    console.log('✅ Koleksi Destination berhasil dibersihkan.');

    // 2. Insert 12 Destinasi Riil
    console.log(`📥 Menyuntikkan ${destinationsData.length} destinasi riil Indonesia...`);
    const insertedDestinations = await Destination.insertMany(destinationsData);
    console.log(`✅ Berhasil menyuntikkan ${insertedDestinations.length} data destinasi!\n`);

    // 3. Buat demo user jika belum ada
    console.log('👤 Memeriksa / Membuat Demo User...');
    const demoEmail = 'explorer@indonesia-travel.id';
    let demoUser = await User.findOne({ email: demoEmail });

    const sampleFavorites = insertedDestinations.slice(0, 3).map((d) => d._id);

    if (!demoUser) {
      demoUser = await User.create({
        name: 'Nusantara Explorer',
        email: demoEmail,
        password: 'Password123!', // Pada implementasi Auth nanti akan di-hash dengan bcrypt/argon2
        preferences: {
          categories: ['Wisata', 'Budaya', 'Kuliner'],
          regions: ['Bali', 'Yogyakarta', 'Nusa Tenggara Timur'],
        },
        favorites: sampleFavorites,
      });
      console.log(`✅ Demo User dibuat: ${demoUser.email} (ID: ${demoUser._id})`);
    } else {
      demoUser.favorites = sampleFavorites;
      await demoUser.save();
      console.log(`✅ Demo User diperbarui: ${demoUser.email}`);
    }

    // 4. Ringkasan Kategori
    console.log('\n📊 Ringkasan Data Destinasi Ter-seed per Kategori:');
    const counts = await Destination.aggregate([
      { $group: { _id: '$category', total: { $sum: 1 } } },
    ]);
    counts.forEach((c) => {
      console.log(`   - ${c._id}: ${c.total} destinasi`);
    });

    console.log('\n✨ Database Seeding Selesai dengan Sukses!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Gagal menjalankan seeder:', error);
    process.exit(1);
  }
}

// Jalankan seeder
seedDatabase();
