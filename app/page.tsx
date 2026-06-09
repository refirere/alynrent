import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import styles from "./page.module.css";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect(user.role === "ADMIN" ? "/admin" : "/dashboard");

  return (
    <div className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>
      <div className={styles.content}>
        <div className={styles.badge}>Platform Peminjaman Game Digital</div>
        <h1 className={styles.title}>
          Pinjam Game,<br />
          <span className={styles.gradient}>Main Sekarang</span>
        </h1>
        <p className={styles.sub}>
          Temukan koleksi game digital, pinjam dengan mudah, dan akses kapan saja.
        </p>
        <div className={styles.cta}>
          <Link href="/register" className="btn btn-primary" style={{ padding: "14px 32px", fontSize: 16 }}>
            Mulai Sekarang →
          </Link>
          <Link href="/login" className="btn btn-outline" style={{ padding: "14px 32px", fontSize: 16 }}>
            Sudah punya akun?
          </Link>
        </div>
        <div className={styles.features}>
          {["🎮 Koleksi Game Lengkap", "⚡ Akses Cepat", "✅ Approval Mudah"].map((f) => (
            <div key={f} className={styles.feat}>{f}</div>
          ))}
        </div>
      </div>
    </div>
  );
}