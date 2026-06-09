// components/ProductCard.tsx
"use client";
import Image from "next/image";
import { useState } from "react";
import { addToCart } from "@/app/actions/cart";
import styles from "./ProductCard.module.css";

interface Product {
  id: string;
  title: string;
  image: string;
  description?: string | null;
  githubUrl?: string | null;
  itchioUrl?: string | null;
}

interface ProductCardProps {
  product: Product;
  inCart?: boolean;
  showLinks?: boolean;
}

export function ProductCard({ product, inCart, showLinks }: ProductCardProps) {
  const [added, setAdded] = useState(inCart || false);
  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    if (added) return;
    setLoading(true);
    const result = await addToCart(product.id);
    if (result?.success || !result?.error) {
      setAdded(true);
    }
    setLoading(false);
  }

  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          style={{ objectFit: "cover" }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder-game.png";
          }}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>
        {product.description && (
          <p className={styles.desc}>{product.description}</p>
        )}

        <div className={styles.actions}>
          {showLinks ? (
            <>
              {product.githubUrl && (
                <a href={product.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="btn btn-outline" style={{ fontSize: 13 }}>
                  ⌥ GitHub
                </a>
              )}
              {product.itchioUrl && (
                <a href={product.itchioUrl} target="_blank" rel="noopener noreferrer"
                  className="btn btn-primary" style={{ fontSize: 13 }}>
                  ◈ Itch.io
                </a>
              )}
              {!product.githubUrl && !product.itchioUrl && (
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Tidak ada link</span>
              )}
            </>
          ) : (
            <button
              className={`btn ${added ? "btn-outline" : "btn-primary"}`}
              onClick={handleAddToCart}
              disabled={loading || added}
            >
              {loading ? "..." : added ? "✓ Di Cart" : "🛒 Pinjam"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}