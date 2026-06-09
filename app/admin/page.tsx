import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { approveRental, rejectRental } from "@/app/actions/rentals";
import { deleteProduct } from "@/app/actions/products";
import { Plus, Trash2, Edit, Check, X, ShieldAlert, Users, Layers, Bookmark, FileText } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();

  // Protect route
  if (!user || user.role !== "ADMIN") {
    redirect("/");
  }

  // Fetch stats and lists
  let totalProducts = 0;
  let totalUsers = 0;
  let pendingRentals = 0;
  let approvedRentals = 0;
  let rentals: any[] = [];
  let products: any[] = [];

  try {
    totalProducts = await db.product.count();
    totalUsers = await db.user.count();
    pendingRentals = await db.rental.count({ where: { status: "PENDING" } });
    approvedRentals = await db.rental.count({ where: { status: "APPROVED" } });

    rentals = await db.rental.findMany({
      include: { user: true, product: true },
      orderBy: { createdAt: "desc" },
    });

    products = await db.product.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    console.error("Dashboard database fetch error:", e);
  }

  return (
    <div className="flex-1 bg-slate-50 pb-12 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Kelola peminjaman aplikasi & game di platform AlynRent</p>
            </div>
          </div>
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/10"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Produk</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-10">
          {/* Products */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
              <Layers className="h-4 w-4 text-blue-500" />
              <span>Total Produk</span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{totalProducts}</p>
          </div>
          {/* Users */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
              <Users className="h-4 w-4 text-blue-500" />
              <span>Total Pengguna</span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{totalUsers}</p>
          </div>
          {/* Pending */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
              <Bookmark className="h-4 w-4 text-amber-500" />
              <span>Request Pending</span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{pendingRentals}</p>
          </div>
          {/* Approved */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
              <FileText className="h-4 w-4 text-emerald-500" />
              <span>Sewa Aktif</span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{approvedRentals}</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Column 1: Rentals Requests (takes 2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
              <div className="border-b border-slate-100 px-6 py-4 dark:border-slate-800">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Daftar Request Peminjaman</h2>
              </div>

              {rentals.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  Belum ada pengajuan peminjaman saat ini.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <th className="p-4 pl-6">Pengguna</th>
                        <th className="p-4">Barang</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 pr-6 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {rentals.map((rental) => (
                        <tr key={rental.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                          <td className="p-4 pl-6">
                            <span className="font-semibold text-slate-900 dark:text-white">{rental.user.name}</span>
                            <br />
                            <span className="text-[10px] text-slate-400">{rental.user.email}</span>
                          </td>
                          <td className="p-4">
                            <span className="font-medium text-slate-900 dark:text-white">{rental.product.title}</span>
                            <br />
                            <span className="text-[10px] text-slate-400 capitalize">{rental.product.type.toLowerCase()}</span>
                          </td>
                          <td className="p-4">
                            {rental.status === "PENDING" && (
                              <span className="rounded bg-amber-50 px-2 py-0.5 font-medium text-amber-700 dark:bg-amber-950/20 dark:text-amber-400">
                                Pending
                              </span>
                            )}
                            {rental.status === "APPROVED" && (
                              <span className="rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400">
                                Approved
                              </span>
                            )}
                            {rental.status === "REJECTED" && (
                              <span className="rounded bg-red-50 px-2 py-0.5 font-medium text-red-700 dark:bg-red-950/20 dark:text-red-400">
                                Rejected
                              </span>
                            )}
                          </td>
                          <td className="p-4 pr-6 text-right">
                            {rental.status === "PENDING" && (
                              <div className="flex justify-end gap-1.5">
                                <form
                                  action={async () => {
                                    "use server";
                                    await approveRental(rental.id);
                                  }}
                                >
                                  <button
                                    type="submit"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                                    title="Approve"
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                  </button>
                                </form>
                                <form
                                  action={async () => {
                                    "use server";
                                    await rejectRental(rental.id);
                                  }}
                                >
                                  <button
                                    type="submit"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                                    title="Reject"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </form>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Product List CRUD (takes 1/3 width) */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
              <div className="border-b border-slate-100 px-6 py-4 dark:border-slate-800">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Daftar Inventaris Produk</h2>
              </div>

              {products.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  Belum ada produk terdaftar.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {products.map((product) => (
                    <li key={product.id} className="flex items-center justify-between p-4 px-6 hover:bg-slate-50/50 dark:hover:bg-slate-850/20">
                      <div className="min-w-0 pr-4">
                        <span
                          className={`inline-flex rounded px-1.5 py-0.2 text-[8px] font-bold border ${
                            product.type === "GAME"
                              ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/20 dark:border-indigo-900/30 dark:text-indigo-400"
                              : "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/20 dark:border-blue-900/30 dark:text-blue-400"
                          }`}
                        >
                          {product.type === "GAME" ? "Game" : "App"}
                        </span>
                        <h4 className="mt-0.5 font-bold text-slate-900 dark:text-white truncate" title={product.title}>
                          {product.title}
                        </h4>
                      </div>

                      <div className="flex gap-1.5 flex-shrink-0">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-950 dark:hover:bg-blue-950/20 transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </Link>
                        <form
                          action={async () => {
                            "use server";
                            await deleteProduct(product.id);
                          }}
                        >
                          <button
                            type="submit"
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-red-950 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
                            title="Hapus"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
