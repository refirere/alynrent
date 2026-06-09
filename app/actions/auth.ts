"use server";

import { db } from "@/lib/db";
import { hashPassword, verifyPassword, setSessionCookie, clearSessionCookie } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function registerUser(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = formData.get("role") as string || "USER"; // Default to USER

  if (!name || !email || !password) {
    return { error: "Semua field harus diisi." };
  }

  let success = false;

  try {
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { error: "Email sudah terdaftar." };
    }

    const passwordHash = hashPassword(password);

    const user = await db.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: role === "ADMIN" ? "ADMIN" : "USER",
      },
    });

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    success = true;
  } catch (error: any) {
    console.error("Registration error:", error);
    return { error: "Terjadi kesalahan saat registrasi." };
  }

  if (success) {
    redirect("/");
  }
}

export async function loginUser(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email dan password harus diisi." };
  }

  let success = false;

  try {
    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user) {
      return { error: "Email atau password salah." };
    }

    const isValid = verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return { error: "Email atau password salah." };
    }

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    success = true;
  } catch (error: any) {
    console.error("Login error:", error);
    return { error: "Terjadi kesalahan saat login." };
  }

  if (success) {
    redirect("/");
  }
}

export async function logoutUser() {
  await clearSessionCookie();
  redirect("/login");
}
