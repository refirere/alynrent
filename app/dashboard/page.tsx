import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ProductCard } from "@/components/ProductCard";
import styles from "./page.module.css";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  const products = await db.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  const cartItems = user
    ? await db.cartItem.findMany({
        where: { userId: user.id },
        select: { productId: true },
      })
    : [];

  const cartProductIds = new Set(cartItems.map((c) => c.productId));

  const userRentals = user
    ? await db.rental.findMany({
        where: { userId: user.id },
      })
    : [];

  const approvedRentals = userRentals.filter((r) => r.status === "APPROVED").length;
  const pendingRentals = userRentals.filter((r) => r.status === "PENDING").length;

  return (
    <div className="flex-grow bg-slate-50 py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - SAMA KAYAK ADMIN */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard User</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Kelola peminjaman game di platform AlynRent
          </p>
        </div>

        {/* Stat Cards - SAMA KAYAK ADMIN */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Produk</dt>
            <dd className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{products.length}</dd>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Di Keranjang</dt>
            <dd className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{cartProductIds.size}</dd>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Request Pending</dt>
            <dd className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{pendingRentals}</dd>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Sewa Aktif</dt>
            <dd className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{approvedRentals}</dd>
          </div>
        </div>

        {/* Daftar Produk - SAMA KAYAK ADMIN */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Daftar Inventaris Produk</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Game yang tersedia untuk dipinjam</p>
        </div>

        {products.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
            <div className="text-5xl mb-4">🎮</div>
            <p className="text-slate-500 dark:text-slate-400">Belum ada produk tersedia</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  title: product.title,
                  image: product.imageUrl || "/placeholder-game.png",
                  description: product.description,
                  githubUrl: product.linkUrl,
                  itchioUrl: null,
                }}
                inCart={cartProductIds.has(product.id)}
                showLinks={false}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}