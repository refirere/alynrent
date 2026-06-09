import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { removeFromCart, checkoutRent } from "@/app/actions/cart";
import { redirect } from "next/navigation";
import { ShoppingCart, Trash2, ArrowRight, Layers } from "lucide-react";
import Link from "next/link";

export default async function CartPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch cart items
  let cartItems = [];
  try {
    cartItems = await db.cartItem.findMany({
      where: { userId: user.id },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    console.error("Cart fetch error:", e);
  }

  return (
    <div className="flex-grow bg-slate-50 py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Keranjang Sewa</h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900 shadow-lg shadow-slate-100/50 dark:shadow-none">
            <div className="flex flex-col items-center justify-center py-6">
              <Layers className="h-12 w-12 text-slate-300 dark:text-slate-700" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Keranjang Kosong</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Anda belum memasukkan aplikasi atau game apapun ke keranjang sewa.
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/10"
              >
                Cari Aplikasi & Game
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* List of Cart Items */}
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-lg shadow-slate-100/50 dark:shadow-none">
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-center justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold border ${
                            item.product.type === "GAME"
                              ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/20 dark:border-indigo-900/30 dark:text-indigo-400"
                              : "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/20 dark:border-blue-900/30 dark:text-blue-400"
                          }`}
                        >
                          {item.product.type === "GAME" ? "Game" : "Aplikasi"}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                        {item.product.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {item.product.description}
                      </p>
                    </div>

                    <form
                      action={async () => {
                        "use server";
                        await removeFromCart(item.id);
                      }}
                    >
                      <button
                        type="submit"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-red-950 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                        title="Hapus dari keranjang"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            </div>

            {/* Checkout Form */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-lg shadow-slate-100/50 dark:shadow-none flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-slate-600 dark:text-slate-400 text-sm">
                Total sewa: <span className="font-bold text-slate-900 dark:text-white">{cartItems.length} barang</span>
              </div>
              <form action={checkoutRent} className="w-full sm:w-auto">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/10 cursor-pointer"
                >
                  <span>Pinjam Sekarang</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
