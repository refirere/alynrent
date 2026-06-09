import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import Image from "next/image";

export default async function RiwayatPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex-grow bg-slate-50 py-12 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Riwayat Peminjaman</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Lihat history peminjaman game kamu</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
            <div className="text-5xl mb-4">🔐</div>
            <p className="text-slate-500 dark:text-slate-400 mb-4">Silakan login untuk melihat riwayat peminjaman</p>
            <Link href="/login" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const rentals = await db.rental.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    include: { product: true },
  });

  const approvedRentals = rentals.filter((r) => r.status === "APPROVED").length;
  const pendingRentals = rentals.filter((r) => r.status === "PENDING").length;
  const rejectedRentals = rentals.filter((r) => r.status === "REJECTED").length;

  return (
    <div className="flex-grow bg-slate-50 py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Riwayat Peminjaman</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Lihat history peminjaman game di platform AlynRent</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Disetujui</dt>
            <dd className="mt-2 text-3xl font-bold text-green-600 dark:text-green-400">{approvedRentals}</dd>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Menunggu</dt>
            <dd className="mt-2 text-3xl font-bold text-yellow-600 dark:text-yellow-400">{pendingRentals}</dd>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Ditolak</dt>
            <dd className="mt-2 text-3xl font-bold text-red-600 dark:text-red-400">{rejectedRentals}</dd>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
            <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Request</dt>
            <dd className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{rentals.length}</dd>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Daftar Peminjaman</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">History lengkap peminjaman game kamu</p>
        </div>

        {rentals.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-slate-500 dark:text-slate-400 mb-4">Belum ada riwayat peminjaman</p>
            <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
              Lihat Koleksi Game
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {rentals.map((rental) => {
              let statusColor = "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-900/30";
              let statusText = "⏳ Menunggu Approval";
              
              if (rental.status === "APPROVED") {
                statusColor = "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/30";
                statusText = "✅ Disetujui";
              } else if (rental.status === "REJECTED") {
                statusColor = "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30";
                statusText = "❌ Ditolak";
              }
              
              return (
                <div key={rental.id} className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 overflow-hidden shadow-sm">
                  <div className="relative h-40 bg-slate-100 dark:bg-slate-800">
                    {rental.product.imageUrl ? (
                      <Image
                        src={rental.product.imageUrl}
                        alt={rental.product.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <span className="text-5xl">🎮</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{rental.product.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                      {rental.product.description || "Tidak ada deskripsi"}
                    </p>
                    <div className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${statusColor} mb-3`}>
                      <span>{statusText}</span>
                    </div>
                    <div className="text-xs text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3 mt-1">
                      📅 {new Date(rental.createdAt).toLocaleDateString("id-ID")}
                    </div>
                    {rental.status === "APPROVED" && rental.product.linkUrl && (
                      <a
                        href={rental.product.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full mt-3 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                      >
                        🎮 Download / Main
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}