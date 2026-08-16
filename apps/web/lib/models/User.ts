import mongoose, { Document, Model, Schema, Types } from 'mongoose';

export const USER_CATEGORIES = ['Wisata', 'Kuliner', 'Penginapan', 'Budaya'] as const;
export type UserCategory = (typeof USER_CATEGORIES)[number];

export interface IUserPreferences {
  categories: UserCategory[];
  regions: string[];
}

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  preferences: IUserPreferences;
  favorites: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Nama wajib diisi'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email wajib diisi'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Format email tidak valid',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password wajib diisi'],
      select: false,
    },
    preferences: {
      categories: {
        type: [String],
        enum: {
          values: USER_CATEGORIES,
          message: '{VALUE} bukan kategori yang valid',
        },
        default: [],
      },
      regions: {
        type: [String],
        default: [],
      },
    },
    favorites: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Destination',
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
