"use client";

import { useActionState } from "react";
import { updateProduct } from "@/app/actions/products";
import { Save, Loader2 } from "lucide-react";

interface Product {
  id: string;
  title: string;
  description: string;
  linkUrl: string;
  type: string;
  imageUrl: string | null;
}

export default function EditProductForm({ product }: { product: Product }) {
  // Bind product id as the first argument to updateProduct action
  const updateProductWithId = updateProduct.bind(null, product.id);
  const [state, action, isPending] = useActionState(updateProductWithId, null);

  return (
    <form action={action} className="space-y-6">
      {state?.error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200 dark:border-red-900/30">
          {state.error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Nama Aplikasi / Game
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            defaultValue={product.title}
            placeholder="Masukkan nama aplikasi atau game"
            className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900 transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Tipe Produk
          </label>
          <select
            id="type"
            name="type"
            required
            defaultValue={product.type}
            className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900 transition-all text-sm"
          >
            <option value="APP">Aplikasi (Productivity/Utility)</option>
            <option value="GAME">Game (Playable)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Tautan Sewa (itch.io / GitHub)
          </label>
          <input
            id="linkUrl"
            name="linkUrl"
            type="url"
            required
            defaultValue={product.linkUrl}
            placeholder="https://username.itch.io/game atau https://github.com/user/repo"
            className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900 transition-all text-sm"
          />
          <p className="mt-1 text-[11px] text-slate-400">
            Wajib berupa link web itch.io atau repositori GitHub.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            URL Cover Gambar (Opsional)
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            defaultValue={product.imageUrl || ""}
            placeholder="https://contoh.com/gambar.jpg"
            className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900 transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Deskripsi
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            defaultValue={product.description}
            placeholder="Jelaskan fitur-fitur dan cara penggunaan aplikasi atau game..."
            className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900 transition-all text-sm"
          />
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-blue-400 transition-colors shadow-sm shadow-blue-500/10 cursor-pointer"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Memperbarui...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>Simpan Perubahan</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
