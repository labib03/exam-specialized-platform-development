import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import connectToDatabase from '@/lib/db';
import { User } from '@/lib/models/User';
import { signJwtToken } from '@/lib/auth';
import { LoginSchema } from '@/lib/validations';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

export async function OPTIONS() {
  return handleOptions();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body) {
      return jsonError('INVALID_JSON', 'Format body request harus berupa JSON yang valid', null, 400);
    }

    // 1. Validasi Input Zod
    const validationResult = LoginSchema.safeParse(body);
    if (!validationResult.success) {
      return jsonError(
        'VALIDATION_ERROR',
        'Validasi login gagal',
        validationResult.error.flatten().fieldErrors,
        422
      );
    }

    const { email, password } = validationResult.data;

    // 2. Hubungkan ke Database
    await connectToDatabase();

    // 3. Cari User berdasarkan email dan sertakan field password
    const user = await User.findOne({ email }).select('+password');
    if (!user || !user.password) {
      return jsonError('INVALID_CREDENTIALS', 'Email atau password salah', null, 401);
    }

    // 4. Verifikasi Password dengan bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return jsonError('INVALID_CREDENTIALS', 'Email atau password salah', null, 401);
    }

    // 5. Generate JWT Token
    const token = signJwtToken({
      userId: user._id.toString(),
      email: user.email,
      name: user.name,
    });

    // 6. Konfigurasi Set-Cookie Header untuk Web Client
    const cookieValue = `token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${
      7 * 24 * 60 * 60
    }${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;

    return jsonSuccess(
      {
        token,
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          preferences: user.preferences,
          favorites: user.favorites,
        },
      },
      undefined,
      200,
      {
        'Set-Cookie': cookieValue,
      }
    );
  } catch (error) {
    console.error('Login API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Terjadi kesalahan saat memproses login', null, 500);
  }
}
