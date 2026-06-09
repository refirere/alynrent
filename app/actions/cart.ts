"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function verifyUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Anda harus login terlebih dahulu.");
  }
  return user;
}

export async function addToCart(productId: string) {
  try {
    const user = await verifyUser();

    // Check if already in cart
    const existing = await db.cartItem.findUnique({
      where: {
        userId_productId: {
          userId: user.id,
          productId,
        },
      },
    });

    if (existing) {
      return { success: true, message: "Produk sudah ada di keranjang." };
    }

    await db.cartItem.create({
      data: {
        userId: user.id,
        productId,
      },
    });

    revalidatePath("/");
    revalidatePath("/cart");
    return { success: true, message: "Berhasil menambahkan ke keranjang." };
  } catch (error: any) {
    return { error: error.message || "Gagal menambahkan ke keranjang." };
  }
}

export async function removeFromCart(cartItemId: string) {
  try {
    const user = await verifyUser();

    await db.cartItem.delete({
      where: {
        id: cartItemId,
        userId: user.id, // Security check
      },
    });

    revalidatePath("/cart");
    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Gagal menghapus dari keranjang." };
  }
}

export async function checkoutRent() {
  let success = false;
  try {
    const user = await verifyUser();

    // Get all cart items
    const cartItems = await db.cartItem.findMany({
      where: { userId: user.id },
    });

    if (cartItems.length === 0) {
      return { error: "Keranjang belanja kosong." };
    }

    // Use transaction to create rentals and clear the cart
    await db.$transaction([
      ...cartItems.map((item) =>
        db.rental.create({
          data: {
            userId: user.id,
            productId: item.productId,
            status: "PENDING",
          },
        })
      ),
      db.cartItem.deleteMany({
        where: { userId: user.id },
      }),
    ]);

    success = true;
  } catch (error: any) {
    return { error: error.message || "Gagal memproses peminjaman." };
  }

  if (success) {
    revalidatePath("/cart");
    revalidatePath("/rentals");
    redirect("/rentals");
  }
}
