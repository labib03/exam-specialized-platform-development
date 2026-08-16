import mongoose, { Document, Model, Schema, Types } from 'mongoose';

export const DESTINATION_CATEGORIES = [
  'Wisata',
  'Kuliner',
  'Penginapan',
  'Budaya',
] as const;

export type DestinationCategory = (typeof DESTINATION_CATEGORIES)[number];

export interface IGeoPoint {
  type: 'Point';
  coordinates: [number, number]; // [Longitude, Latitude]
  address?: string;
  formattedAddress?: string;
}

export interface IVideo {
  youtubeId: string;
  durationSeconds?: number;
}

export interface IPriceRange {
  min: number;
  max: number;
  currency: string;
}

export interface IDestination extends Document {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  category: DestinationCategory;
  subCategory: string;
  region: string;
  city: string;
  thumbnail: string;
  gallery: string[];
  articleContent: string;
  video: IVideo;
  priceRange: IPriceRange;
  location: IGeoPoint;
  tags: string[];
  rating: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const GeoPointSchema = new Schema<IGeoPoint>(
  {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
      required: true,
    },
    coordinates: {
      type: [Number], // [Longitude, Latitude]
      required: [true, 'Koordinat [longitude, latitude] wajib diisi'],
      validate: {
        validator: function (val: number[]) {
          return (
            Array.isArray(val) &&
            val.length === 2 &&
            val[0] >= -180 &&
            val[0] <= 180 && // Longitude: -180 to 180
            val[1] >= -90 &&
            val[1] <= 90 // Latitude: -90 to 90
          );
        },
        message:
          'Koordinat harus berupa pasangan valid [Longitude (-180 s/d 180), Latitude (-90 s/d 90)]',
      },
    },
    address: {
      type: String,
      trim: true,
    },
    formattedAddress: {
      type: String,
      trim: true,
    },
  },
  { _id: false }
);

const VideoSchema = new Schema<IVideo>(
  {
    youtubeId: {
      type: String,
      required: [true, 'YouTube ID wajib diisi'],
      trim: true,
    },
    durationSeconds: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const PriceRangeSchema = new Schema<IPriceRange>(
  {
    min: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Harga minimum tidak boleh negatif'],
    },
    max: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Harga maksimum tidak boleh negatif'],
    },
    currency: {
      type: String,
      default: 'IDR',
      trim: true,
    },
  },
  { _id: false }
);

const DestinationSchema = new Schema<IDestination>(
  {
    title: {
      type: String,
      required: [true, 'Judul destinasi wajib diisi'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug destinasi wajib diisi'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      enum: {
        values: DESTINATION_CATEGORIES,
        message: '{VALUE} bukan kategori destinasi yang valid',
      },
      required: [true, 'Kategori destinasi wajib diisi'],
      index: true,
    },
    subCategory: {
      type: String,
      required: [true, 'Sub-kategori wajib diisi'],
      trim: true,
    },
    region: {
      type: String,
      required: [true, 'Wilayah (region) wajib diisi'],
      trim: true,
      index: true,
    },
    city: {
      type: String,
      required: [true, 'Kota/Kabupaten wajib diisi'],
      trim: true,
    },
    thumbnail: {
      type: String,
      required: [true, 'URL thumbnail wajib diisi'],
      trim: true,
    },
    gallery: {
      type: [String],
      default: [],
    },
    articleContent: {
      type: String,
      required: [true, 'Konten artikel/deskripsi wajib diisi'],
    },
    video: {
      type: VideoSchema,
      required: [true, 'Informasi video YouTube wajib diisi'],
    },
    priceRange: {
      type: PriceRangeSchema,
      required: true,
      default: () => ({ min: 0, max: 0, currency: 'IDR' }),
    },
    location: {
      type: GeoPointSchema,
      required: [true, 'Lokasi GeoJSON wajib diisi'],
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    rating: {
      type: Number,
      default: 4.5,
      min: [0, 'Rating minimum adalah 0'],
      max: [5, 'Rating maksimum adalah 5'],
    },
    viewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
DestinationSchema.index({ location: '2dsphere' });
DestinationSchema.index({ category: 1, region: 1, rating: -1 });
DestinationSchema.index({ slug: 1 }, { unique: true });

export const Destination: Model<IDestination> =
  mongoose.models.Destination ||
  mongoose.model<IDestination>('Destination', DestinationSchema);

export default Destination;
