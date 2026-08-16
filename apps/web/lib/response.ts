import { NextResponse } from 'next/server';

export interface ApiResponseSuccess<T = unknown> {
  success: true;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
    [key: string]: unknown;
  };
}

export interface ApiResponseError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T = unknown> = ApiResponseSuccess<T> | ApiResponseError;

/**
 * Standard CORS headers for mobile and web cross-origin requests
 */
export function getCorsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
    'Access-Control-Max-Age': '86400',
  };
}

/**
 * Standard HTTP OPTIONS handler for preflight requests
 */
export function handleOptions() {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(),
  });
}

/**
 * Returns a standardized JSON success response envelope
 */
export function jsonSuccess<T>(
  data: T,
  meta?: ApiResponseSuccess<T>['meta'],
  status = 200,
  extraHeaders?: HeadersInit
): NextResponse<ApiResponseSuccess<T>> {
  const payload: ApiResponseSuccess<T> = {
    success: true,
    data,
    ...(meta ? { meta } : {}),
  };

  const headers = new Headers({
    'Content-Type': 'application/json',
    ...getCorsHeaders(),
    ...(extraHeaders ? Object.fromEntries(new Headers(extraHeaders).entries()) : {}),
  });

  return new NextResponse(JSON.stringify(payload), {
    status,
    headers,
  });
}

/**
 * Returns a standardized JSON error response envelope
 */
export function jsonError(
  code: string,
  message: string,
  details?: unknown,
  status = 400,
  extraHeaders?: HeadersInit
): NextResponse<ApiResponseError> {
  const payload: ApiResponseError = {
    success: false,
    error: {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
    },
  };

  const headers = new Headers({
    'Content-Type': 'application/json',
    ...getCorsHeaders(),
    ...(extraHeaders ? Object.fromEntries(new Headers(extraHeaders).entries()) : {}),
  });

  return new NextResponse(JSON.stringify(payload), {
    status,
    headers,
  });
}
