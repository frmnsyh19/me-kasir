import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { getSessionCookie } from "better-auth/cookies";
import { auth } from "@/auth";

const PUBLIC_PATHS = ["/"]; // halaman login

const ROLE_HOME: Record<string, string> = {
  admin: "/admin",
  kasir: "/kasir",
};

const redirectTo = (path: string, request: NextRequest) =>
  NextResponse.redirect(new URL(path, request.url));

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_PATHS.includes(pathname);

  // 1. tanpa cookie: tidak perlu menyentuh database
  if (!getSessionCookie(request)) {
    return isPublic ? NextResponse.next() : redirectTo("/", request);
  }

  // 2. ada cookie: validasi sesi dan ambil role
  const session = await auth.api.getSession({ headers: await headers() });

  // cookie kedaluwarsa atau tidak valid
  if (!session) {
    return isPublic ? NextResponse.next() : redirectTo("/", request);
  }

  const role = String(
    (session.user as { role?: string }).role ?? "",
  ).toLowerCase();
  const home = ROLE_HOME[role];

  // role tidak dikenal: jangan diloloskan ke halaman terproteksi
  if (!home) {
    return isPublic ? NextResponse.next() : redirectTo("/", request);
  }

  // 3. sudah login tapi membuka halaman login atau /dashboard -> ke halaman sesuai role
  if (isPublic || pathname === "/dashboard") {
    return redirectTo(home, request);
  }

  // 4. batasi akses per role: kasir tidak boleh masuk /admin
  if (pathname.startsWith("/admin") && role !== "admin") {
    return redirectTo(home, request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
