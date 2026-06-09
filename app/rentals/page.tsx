import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { History, Play, CheckCircle2, XCircle, Clock } from "lucide-react";
import Link from "next/link";

export default async function RentalsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  let rentals = [];
  try {
    rentals = await db.rental.findMany({
      where: { userId: user.id },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    console.error("Rentals fetch error:", e);
  }

  return (
    <div className="flex-grow bg-slate-50 py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
            <History className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Riwayat Peminjaman</h1>
        </div>

        {rentals.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900 shadow-lg shadow-slate-100/50 dark:shadow-none">
            <div className="flex flex-col items-center justify-center py-6">
              <Clock className="h-12 w-12 text-slate-300 dark:text-slate-700" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Belum Ada Peminjaman</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Anda belum pernah meminjam aplikasi atau game apapun.
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/10"
              >
                Mulai Pinjam Sekarang
              </Link>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-lg shadow-slate-100/50 dark:shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="p-6">Aplikasi / Game</th>
                    <th className="p-6">Tanggal Pengajuan</th>
                    <th className="p-6">Status</th>
                    <th className="p-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {rentals.map((rental) => {
                    const status = rental.status;
                    return (
                      <tr key={rental.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                        <td className="p-6">
                          <div>
                            <span
                              className={`inline-flex items-center rounded-md px-2 py-0.5 text-[9px] font-semibold border ${
                                rental.product.type === "GAME"
                                  ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/20 dark:border-indigo-900/30 dark:text-indigo-400"
                                  : "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/20 dark:border-blue-900/30 dark:text-blue-400"
                              }`}
                            >
                              {rental.product.type === "GAME" ? "Game" : "Aplikasi"}
                            </span>
                            <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
                              {rental.product.title}
                            </h3>
                          </div>
                        </td>
                        <td className="p-6 text-slate-500 dark:text-slate-400">
                          {new Date(rental.createdAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="p-6">
                          {status === "PENDING" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 border border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30">
                              <Clock className="h-3.5 w-3.5" />
                              Pending
                            </span>
                          )}
                          {status === "APPROVED" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Approved
                            </span>
                          )}
                          {status === "REJECTED" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 border border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30">
                              <XCircle className="h-3.5 w-3.5" />
                              Rejected
                            </span>
                          )}
                        </td>
                        <td className="p-6 text-right">
                          {status === "APPROVED" ? (
                            <Link
                              href={`/rentals/${rental.id}/access`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 shadow-sm shadow-emerald-500/10 transition-colors"
                            >
                              <Play className="h-3 w-3 fill-white animate-pulse" />
                              <span>Buka Aplikasi</span>
                            </Link>
                          ) : (
                            <button
                              disabled
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-400 cursor-not-allowed dark:border-slate-800 dark:bg-slate-900"
                            >
                              <Play className="h-3 w-3" />
                              <span>Buka Aplikasi</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
