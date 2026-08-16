import { NextRequest } from 'next/server';
import { z } from 'zod';
import connectToDatabase from '@/lib/db';
import { User } from '@/lib/models/User';
import { USER_CATEGORIES } from '@/lib/constants';
import { verifyAuth } from '@/lib/auth';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

const UpdatePreferencesSchema = z.object({
  categories: z.array(z.enum(USER_CATEGORIES)).default([]),
  regions: z.array(z.string().trim()).default([]),
});

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: NextRequest) {
  try {
    const authPayload = verifyAuth(req);
    if (!authPayload?.userId) {
      return jsonError('UNAUTHORIZED', 'Silakan login terlebih dahulu', null, 401);
    }

    await connectToDatabase();
    const user = await User.findById(authPayload.userId).select('preferences name email').lean();
    if (!user) {
      return jsonError('USER_NOT_FOUND', 'Pengguna tidak ditemukan', null, 404);
    }

    return jsonSuccess(user.preferences);
  } catch (error) {
    console.error('Get Preferences Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memuat preferensi pengguna', null, 500);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const authPayload = verifyAuth(req);
    if (!authPayload?.userId) {
      return jsonError('UNAUTHORIZED', 'Silakan login terlebih dahulu', null, 401);
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return jsonError('INVALID_JSON', 'Format body request harus berupa JSON yang valid', null, 400);
    }

    const validation = UpdatePreferencesSchema.safeParse(body);
    if (!validation.success) {
      return jsonError('VALIDATION_ERROR', 'Format preferensi tidak valid', validation.error.flatten().fieldErrors, 422);
    }

    await connectToDatabase();
    const updatedUser = await User.findByIdAndUpdate(
      authPayload.userId,
      { $set: { preferences: validation.data } },
      { new: true }
    ).select('name email preferences favorites').lean();

    if (!updatedUser) {
      return jsonError('USER_NOT_FOUND', 'Pengguna tidak ditemukan', null, 404);
    }

    return jsonSuccess({
      preferences: updatedUser.preferences,
      message: 'Preferensi minat berhasil diperbarui',
    });
  } catch (error) {
    console.error('Update Preferences Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memperbarui preferensi', null, 500);
  }
}
