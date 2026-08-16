'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { LoginSchema, LoginInput } from '@/lib/validations';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleFillDemo = () => {
    setValue('email', 'explorer@indonesia-travel.id');
    setValue('password', 'Password123!');
    toast.info('Formulir terisi dengan akun demo');
  };

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        toast.error(result.error?.message || 'Email atau password salah.');
        return;
      }

      const { user, token } = result.data;
      login(user, token, user.favorites || []);

      toast.success(`Selamat datang kembali, ${user.name}`);

      if (!user.preferences?.categories?.length && !user.preferences?.regions?.length) {
        router.push('/onboarding');
      } else {
        router.push('/');
      }
    } catch {
      toast.error('Gagal terhubung ke server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/70">
      <div className="max-w-sm w-full space-y-6 bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs">
        {/* Title */}
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-slate-950 tracking-tight">
            Masuk ke Akun
          </h1>
          <p className="text-xs text-slate-500">
            Akses rekomendasi personal dan simpan destinasi favorit.
          </p>
        </div>

        {/* Demo Button */}
        <button
          type="button"
          onClick={handleFillDemo}
          className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 transition-colors text-center"
        >
          Gunakan Akun Demo
        </button>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              Email
            </label>
            <input
              type="email"
              {...register('email')}
              placeholder="nama@email.com"
              className={`w-full px-3.5 py-2 bg-slate-50 border rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-slate-950 transition-colors ${
                errors.email ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
              }`}
            />
            {errors.email && (
              <p className="text-[11px] text-rose-600">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              Kata Sandi
            </label>
            <input
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className={`w-full px-3.5 py-2 bg-slate-50 border rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-slate-950 transition-colors ${
                errors.password ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
              }`}
            />
            {errors.password && (
              <p className="text-[11px] text-rose-600">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Memproses...</span>
              </>
            ) : (
              <span>Masuk</span>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center pt-3 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Belum punya akun?{' '}
            <Link
              href="/register"
              className="font-semibold text-slate-900 hover:underline"
            >
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
