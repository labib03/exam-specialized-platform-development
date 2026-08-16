import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import connectToDatabase from '@/lib/db';
import { User } from '@/lib/models/User';
import { signJwtToken } from '@/lib/auth';
import { RegisterSchema } from '@/lib/validations';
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
    const validationResult = RegisterSchema.safeParse(body);
    if (!validationResult.success) {
      return jsonError(
        'VALIDATION_ERROR',
        'Validasi input gagal',
        validationResult.error.flatten().fieldErrors,
        422
      );
    }

    const { name, email, password, preferences } = validationResult.data;

    // 2. Hubungkan ke Database
    await connectToDatabase();

    // 3. Periksa apakah email sudah terdaftar
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return jsonError('EMAIL_EXISTS', 'Email sudah terdaftar dalam sistem', null, 409);
    }

    // 4. Hash password dengan bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. Buat User baru
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      preferences,
      favorites: [],
    });

    // 6. Generate JWT Token
    const token = signJwtToken({
      userId: newUser._id.toString(),
      email: newUser.email,
      name: newUser.name,
    });

    // 7. Konfigurasi Set-Cookie Header untuk Web Client
    const cookieValue = `token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${
      7 * 24 * 60 * 60
    }${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;

    return jsonSuccess(
      {
        token,
        user: {
          id: newUser._id.toString(),
          name: newUser.name,
          email: newUser.email,
          preferences: newUser.preferences,
          favorites: [],
        },
      },
      undefined,
      201,
      {
        'Set-Cookie': cookieValue,
      }
    );
  } catch (error) {
    console.error('Register API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Terjadi kesalahan saat memproses registrasi', null, 500);
  }
}
