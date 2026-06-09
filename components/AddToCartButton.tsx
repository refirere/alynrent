"use client";

import { useState, useTransition } from "react";
import { addToCart } from "@/app/actions/cart";
import { useRouter } from "next/navigation";
import { ShoppingCart, Check, Loader2, Play } from "lucide-react";

interface AddToCartButtonProps {
  productId: string;
  isLoggedIn: boolean;
  isInCart: boolean;
  rentalInfo?: { id: string; status: string };
}

export default function AddToCartButton({
  productId,
  isLoggedIn,
  isInCart,
  rentalInfo,
}: AddToCartButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isLoggedIn) {
    return (
      <button
        onClick={() => router.push("/login")}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/10 cursor-pointer"
      >
        <ShoppingCart className="h-4 w-4" />
        <span>Pinjam Aplikasi</span>
      </button>
    );
  }

  if (isInCart) {
    return (
      <button
        onClick={() => router.push("/cart")}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
      >
        <Check className="h-4 w-4" />
        <span>Di Keranjang (Lihat)</span>
      </button>
    );
  }

  if (rentalInfo) {
    const { id, status } = rentalInfo;
    if (status === "APPROVED") {
      return (
        <button
          onClick={() => router.push(`/rentals/${id}/access`)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-500/10 cursor-pointer"
        >
          <Play className="h-4 w-4 fill-white" />
          <span>Buka Aplikasi</span>
        </button>
      );
    }
    if (status === "PENDING") {
      return (
        <button
          disabled
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500/10 border border-amber-500/20 px-4 py-2 text-sm font-semibold text-amber-600 cursor-not-allowed"
        >
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Menunggu Approval</span>
        </button>
      );
    }
    // If status is REJECTED, let them request to borrow again by letting them add to cart
  }

  const handleAdd = () => {
    setErrorMsg("");
    setSuccessMsg("");
    startTransition(async () => {
      const res = await addToCart(productId);
      if (res?.error) {
        setErrorMsg(res.error);
      } else {
        setSuccessMsg("Berhasil ditambahkan!");
        router.refresh();
      }
    });
  };

  return (
    <div className="w-full space-y-1">
      <button
        onClick={handleAdd}
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-blue-400 transition-colors shadow-sm shadow-blue-500/10 cursor-pointer"
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ShoppingCart className="h-4 w-4" />
        )}
        <span>{isPending ? "Menambahkan..." : "Pinjam Sekarang"}</span>
      </button>
      {errorMsg && (
        <p className="text-center text-xs text-red-500 font-medium">{errorMsg}</p>
      )}
      {successMsg && (
        <p className="text-center text-xs text-emerald-600 font-medium">{successMsg}</p>
      )}
    </div>
  );
}
