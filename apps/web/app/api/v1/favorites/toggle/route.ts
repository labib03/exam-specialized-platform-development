import { NextRequest } from 'next/server';
import mongoose from 'mongoose';
import connectToDatabase from '@/lib/db';
import { User } from '@/lib/models/User';
import { Destination } from '@/lib/models/Destination';
import { verifyAuth } from '@/lib/auth';
import { ToggleFavoriteSchema } from '@/lib/validations';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

export async function OPTIONS() {
  return handleOptions();
}

export async function POST(req: NextRequest) {
  try {
    // 1. Verifikasi Autentikasi Pengguna
    const authPayload = verifyAuth(req);
    if (!authPayload?.userId) {
      return jsonError('UNAUTHORIZED', 'Silakan login untuk mengubah status favorit', null, 401);
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return jsonError('INVALID_JSON', 'Format body request harus berupa JSON yang valid', null, 400);
    }

    // 2. Validasi input destinationId
    const validationResult = ToggleFavoriteSchema.safeParse(body);
    if (!validationResult.success) {
      return jsonError(
        'VALIDATION_ERROR',
        'Validasi input gagal',
        validationResult.error.flatten().fieldErrors,
        422
      );
    }

    const { destinationId } = validationResult.data;
    const destObjectId = new mongoose.Types.ObjectId(destinationId);

    // 3. Hubungkan ke database
    await connectToDatabase();

    // 4. Pastikan destinasi yang dimaksud ada di database
    const destinationExists = await Destination.exists({ _id: destObjectId });
    if (!destinationExists) {
      return jsonError('DESTINATION_NOT_FOUND', 'Destinasi yang ingin difavoritkan tidak ditemukan', null, 404);
    }

    // 5. Cek apakah destinasi sudah ada di array favorites user
    const user = await User.findById(authPayload.userId);
    if (!user) {
      return jsonError('USER_NOT_FOUND', 'Pengguna tidak ditemukan', null, 404);
    }

    const isCurrentlyFavorite = user.favorites.some(
      (favId) => favId.toString() === destinationId
    );

    let updatedUser;
    let isFavorite: boolean;

    if (isCurrentlyFavorite) {
      // Hapus dari favorites secara atomic ($pull)
      updatedUser = await User.findByIdAndUpdate(
        authPayload.userId,
        { $pull: { favorites: destObjectId } },
        { new: true }
      );
      isFavorite = false;
    } else {
      // Tambah ke favorites secara atomic ($addToSet)
      updatedUser = await User.findByIdAndUpdate(
        authPayload.userId,
        { $addToSet: { favorites: destObjectId } },
        { new: true }
      );
      isFavorite = true;
    }

    return jsonSuccess({
      destinationId,
      isFavorite,
      totalFavorites: updatedUser?.favorites.length || 0,
      message: isFavorite
        ? 'Destinasi berhasil ditambahkan ke daftar favorit'
        : 'Destinasi berhasil dihapus dari daftar favorit',
    });
  } catch (error) {
    console.error('Toggle Favorite API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memproses perubahan favorit', null, 500);
  }
}
