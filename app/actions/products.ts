"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

async function verifyAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized: Hanya Admin yang dapat melakukan tindakan ini.");
  }
  return user;
}

export async function createProduct(prevState: any, formData: FormData) {
  try {
    await verifyAdmin();
  } catch (e: any) {
    return { error: e.message };
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const linkUrl = formData.get("linkUrl") as string;
  const type = formData.get("type") as string;
  const imageUrl = (formData.get("imageUrl") as string) || null;

  if (!title || !description || !linkUrl || !type) {
    return { error: "Semua field wajib diisi." };
  }

  const isItch = linkUrl.includes("itch.io") || linkUrl.includes(".itch.zone");
  const isGithub = linkUrl.includes("github.com");
  if (!isItch && !isGithub) {
    return { error: "Link harus berupa link web itch.io atau github repository." };
  }

  let success = false;
  try {
    await db.product.create({
      data: {
        title,
        description,
        linkUrl,
        type: type === "GAME" ? "GAME" : "APP",
        imageUrl,
      },
    });
    success = true;
  } catch (error) {
    console.error("Create product error:", error);
    return { error: "Gagal membuat produk baru." };
  }

  if (success) {
    revalidatePath("/");
    redirect("/admin");
  }
}

export async function updateProduct(id: string, prevState: any, formData: FormData) {
  try {
    await verifyAdmin();
  } catch (e: any) {
    return { error: e.message };
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const linkUrl = formData.get("linkUrl") as string;
  const type = formData.get("type") as string;
  const imageUrl = (formData.get("imageUrl") as string) || null;

  if (!title || !description || !linkUrl || !type) {
    return { error: "Semua field wajib diisi." };
  }

  const isItch = linkUrl.includes("itch.io") || linkUrl.includes(".itch.zone");
  const isGithub = linkUrl.includes("github.com");
  if (!isItch && !isGithub) {
    return { error: "Link harus berupa link web itch.io atau github repository." };
  }

  let success = false;
  try {
    await db.product.update({
      where: { id },
      data: {
        title,
        description,
        linkUrl,
        type: type === "GAME" ? "GAME" : "APP",
        imageUrl,
      },
    });
    success = true;
  } catch (error) {
    console.error("Update product error:", error);
    return { error: "Gagal memperbarui produk." };
  }

  if (success) {
    revalidatePath("/");
    redirect("/admin");
  }
}

export async function deleteProduct(id: string) {
  try {
    await verifyAdmin();
    await db.product.delete({
      where: { id },
    });
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    console.error("Delete product error:", error);
    return { error: error.message || "Gagal menghapus produk." };
  }
}
