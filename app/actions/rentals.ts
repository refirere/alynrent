"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function verifyAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized: Hanya Admin yang dapat melakukan tindakan ini.");
  }
  return user;
}

export async function approveRental(rentalId: string) {
  try {
    await verifyAdmin();

    await db.rental.update({
      where: { id: rentalId },
      data: { status: "APPROVED" },
    });

    revalidatePath("/admin");
    revalidatePath("/rentals");
    return { success: true };
  } catch (error: any) {
    console.error("Approve rental error:", error);
    return { error: error.message || "Gagal menyetujui peminjaman." };
  }
}

export async function rejectRental(rentalId: string) {
  try {
    await verifyAdmin();

    await db.rental.update({
      where: { id: rentalId },
      data: { status: "REJECTED" },
    });

    revalidatePath("/admin");
    revalidatePath("/rentals");
    return { success: true };
  } catch (error: any) {
    console.error("Reject rental error:", error);
    return { error: error.message || "Gagal menolak peminjaman." };
  }
}
