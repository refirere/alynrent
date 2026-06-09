"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

interface NavbarProps {
  session: {
    id: string;
    name: string;
    email: string;
    role: string;
  } | null;
}

export function Navbar({ session }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span>AlynRent</span>
        </Link>

        <div className={styles.links}>
          {session ? (
            <>
              <Link href="/dashboard" className={`${styles.link} ${isActive("/dashboard") ? styles.active : ""}`}>
                Produk
              </Link>
              {session.role === "ADMIN" ? (
                <Link href="/admin" className={`${styles.link} ${isActive("/admin") ? styles.active : ""}`}>
                  Admin
                </Link>
              ) : (
                <>
                  <Link href="/cart" className={`${styles.link} ${isActive("/cart") ? styles.active : ""}`}>
                    🛒 Cart
                  </Link>
                  <Link href="/riwayat" className={`${styles.link} ${isActive("/riwayat") ? styles.active : ""}`}>
                    Riwayat
                  </Link>
                </>
              )}
              <div className={styles.userArea}>
                <span className={styles.userName}>{session.name}</span>
                <button onClick={logout} className={styles.logoutBtn}>
                  Keluar
                </button>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className={`${styles.link} ${isActive("/login") ? styles.active : ""}`}>
                Masuk
              </Link>
              <Link href="/register" className={styles.registerBtn}>
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}