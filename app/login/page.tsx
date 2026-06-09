"use client";

import { useActionState } from "react";
import { loginUser } from "@/app/actions/auth";
import Link from "next/link";
import { KeyRound } from "lucide-react";

export default function LoginPage() {
  const [state, action, isPending] = useActionState(loginUser, null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl shadow-slate-100 dark:bg-slate-900 dark:shadow-none border border-slate-100 dark:border-slate-800">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
            <KeyRound className="h-6 w-6" />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Selamat Datang Kembali
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Masuk untuk mengakses sewa aplikasi & game Anda
          </p>
        </div>

        <form className="mt-8 space-y-6" action={action}>
          {state?.error && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200 dark:border-red-900/30">
              {state.error}
            </div>
          )}

          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Alamat Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900 transition-all text-sm"
                placeholder="email@contoh.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900 transition-all text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isPending}
              className="group relative flex w-full justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-blue-400 transition-colors shadow-md shadow-blue-500/10 cursor-pointer"
            >
              {isPending ? "Masuk..." : "Masuk"}
            </button>
          </div>
        </form>

        <div className="text-center text-sm">
          <span className="text-slate-500 dark:text-slate-400">Belum punya akun? </span>
          <Link href="/register" className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400">
            Daftar sekarang
          </Link>
        </div>
      </div>
    </div>
  );
}
