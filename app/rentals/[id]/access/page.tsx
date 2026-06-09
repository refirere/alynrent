import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect, notFound } from "next/navigation";
import { Play, Globe, Github, ArrowLeft, ExternalLink, Code, Terminal, BookOpen } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RentalAccessPage({ params }: PageProps) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const resolvedParams = await params;
  const rentalId = resolvedParams.id;

  const rental = await db.rental.findUnique({
    where: { id: rentalId },
    include: { product: true },
  });

  if (!rental) {
    notFound();
  }

  // Security: check if rental belongs to user or user is admin
  if (rental.userId !== user.id && user.role !== "ADMIN") {
    redirect("/");
  }

  // Check if approved
  if (rental.status !== "APPROVED") {
    redirect("/rentals");
  }

  const product = rental.product;
  const isItch = product.linkUrl.includes("itch.io") || product.linkUrl.includes(".itch.zone");
  const isGithub = product.linkUrl.includes("github.com");

  return (
    <div className="flex-grow bg-slate-900 text-slate-105 py-12 min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/rentals"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Riwayat</span>
        </Link>

        {/* Access Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold border ${
                  product.type === "GAME"
                    ? "bg-indigo-950/50 border-indigo-800 text-indigo-400"
                    : "bg-blue-950/50 border-blue-800 text-blue-400"
                }`}
              >
                {product.type === "GAME" ? "Game" : "Aplikasi"}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-950/30 border border-emerald-900/30 px-2.5 py-0.5 rounded-full">
                Peminjaman Aktif
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">{product.title}</h1>
          </div>

          <a
            href={product.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
          >
            <span>Buka Link Asli</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Embedded Viewer Mockup / Presentation Card */}
        {isItch ? (
          /* itch.io Viewer Mockup */
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">
            {/* Window bar */}
            <div className="flex items-center justify-between bg-slate-900 px-4 py-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs font-mono text-slate-500">itch.io web cabinet</span>
              </div>
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                <Globe className="h-3.5 w-3.5" />
                Secure Link
              </span>
            </div>

            {/* Game Screen Simulation */}
            <div className="relative flex flex-col items-center justify-center min-h-[480px] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 text-center">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:16px_16px]" />
              <div className="relative max-w-md space-y-6 z-10">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-500 text-white shadow-xl shadow-indigo-500/20">
                  <Play className="h-10 w-10 fill-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Siap untuk Bermain?</h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Game ini dihosting di itch.io. Anda dapat langsung membukanya untuk memainkannya secara penuh di browser Anda.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={product.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20 cursor-pointer"
                  >
                    <span>Mulai Mainkan Sekarang</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : isGithub ? (
          /* GitHub Viewer Mockup */
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">
            {/* Window bar */}
            <div className="flex items-center justify-between bg-slate-900 px-4 py-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs font-mono text-slate-505">github repository workspace</span>
              </div>
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                <Github className="h-3.5 w-3.5" />
                Source Code Access
              </span>
            </div>

            {/* GitHub Workspace Simulation */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-slate-300">
                    <Code className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Instruksi Kloning Repositori</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Gunakan perintah berikut untuk mengunduh kode sumber proyek ini ke komputer Anda.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between rounded-lg bg-slate-950 px-4 py-3 border border-slate-800 font-mono text-xs text-blue-400 select-all overflow-x-auto whitespace-nowrap">
                    <code>git clone {product.linkUrl}</code>
                  </div>
                </div>
              </div>

              {/* Mock Repository tabs / info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-3">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-white">
                    <Terminal className="h-4 w-4 text-blue-400" />
                    <span>Cara Menjalankan</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-400 list-decimal list-inside">
                    <li>Kloning repositori dengan instruksi di atas.</li>
                    <li>Buka folder proyek di terminal Anda.</li>
                    <li>Jalankan perintah instalasi dependensi (misal: <code className="text-blue-300">npm install</code> atau <code className="text-blue-300">pnpm install</code>).</li>
                    <li>Jalankan aplikasi dalam mode pengembangan (misal: <code className="text-blue-300">npm run dev</code>).</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-3">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-white">
                    <BookOpen className="h-4 w-4 text-blue-400" />
                    <span>Lisensi & Dokumentasi</span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Dokumentasi lengkap mengenai fitur, konfigurasi, dan arsitektur kode aplikasi ini dapat Anda temukan pada file <code className="text-slate-300">README.md</code> di halaman utama repositori GitHub.
                  </p>
                  <a
                    href={`${product.linkUrl}#readme`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-350 transition-colors"
                  >
                    <span>Buka Dokumentasi README</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* General Link Card */
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
            <h3 className="text-xl font-bold text-white">Tautan Aplikasi</h3>
            <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
              Silakan akses aplikasi menggunakan tombol di bawah ini.
            </p>
            <a
              href={product.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <span>Buka Aplikasi</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
