"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function setRefreshTokenAction(token: string) {
  const cookieStore = await cookies();

  cookieStore.set("refreshToken", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");
  redirect("/login");
}
