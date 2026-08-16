import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'exam-specialized-platform-secret-jwt-key-2026';
const JWT_EXPIRES_IN = '7d';

export interface AuthJwtPayload {
  userId: string;
  email: string;
  name?: string;
  [key: string]: unknown;
}

/**
 * Sign a new JWT token with payload
 */
export function signJwtToken(payload: AuthJwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

/**
 * Extract token from either Authorization header (Bearer token) or cookies
 */
export function extractTokenFromRequest(req: Request): string | null {
  // 1. Check Authorization header (Bearer <token>)
  const authHeader = req.headers.get('Authorization') || req.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    if (token) return token;
  }

  // 2. Check Cookie header (token=<token>)
  const cookieHeader = req.headers.get('Cookie') || req.headers.get('cookie');
  if (cookieHeader) {
    const cookies = cookieHeader.split(';').map((c) => c.trim());
    for (const cookie of cookies) {
      if (cookie.startsWith('token=')) {
        const token = cookie.substring(6).trim();
        if (token) return decodeURIComponent(token);
      }
    }
  }

  return null;
}

/**
 * Verify JWT token and return decoded payload, or null if invalid/missing
 */
export function verifyAuth(req: Request): AuthJwtPayload | null {
  try {
    const token = extractTokenFromRequest(req);
    if (!token) {
      return null;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as AuthJwtPayload;
    return decoded;
  } catch {
    return null;
  }
}
