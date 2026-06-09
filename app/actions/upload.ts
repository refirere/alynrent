"use server";

import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function verifyAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized: Hanya Admin yang dapat melakukan tindakan ini.");
  }
  return user;
}

export async function uploadImage(formData: FormData) {
  try {
    await verifyAdmin();
  } catch (e: any) {
    return { error: e.message };
  }

  const file = formData.get("file") as File;
  
  if (!file) {
    return { error: "Tidak ada file yang diupload" };
  }

  // Cek tipe file
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    return { error: "File harus berupa gambar (JPG, PNG, WEBP)" };
  }

  // Cek ukuran (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    return { error: "Ukuran file terlalu besar (max 5MB)" };
  }

  try {
    // Buat nama file unik
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(2, 8);
    const ext = path.extname(file.name);
    const filename = `${timestamp}-${randomStr}${ext}`;
    
    // Path penyimpanan
    const uploadDir = path.join(process.cwd(), "public/uploads");
    const filePath = path.join(uploadDir, filename);
    
    // Buat folder jika belum ada
    await mkdir(uploadDir, { recursive: true });
    
    // Simpan file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);
    
    const imageUrl = `/uploads/${filename}`;
    revalidatePath("/admin/products/new");
    
    return { success: true, imageUrl };
  } catch (error) {
    console.error("Upload error:", error);
    return { error: "Gagal mengupload gambar" };
  }
}