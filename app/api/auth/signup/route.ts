import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

const ASSIGNABLE_ROLES = ["kasir", "admin"];

export async function POST(req: Request) {
  try {
    // 1. hanya admin yang boleh membuat akun dan menentukan role
    // const session = await auth.api.getSession({ headers: await headers() });

    // if (!session) {
    //   return NextResponse.json(
    //     { message: "Belum login" },
    //     { status: 401 },
    //   );
    // }

    // if ((session.user as { role?: string }).role !== "admin") {
    //   return NextResponse.json(
    //     { message: "Tidak punya akses" },
    //     { status: 403 },
    //   );
    // }

    // 2. validasi input
    const { email, username, password, name, role } = await req.json();

    if (!ASSIGNABLE_ROLES.includes(role)) {
      return NextResponse.json(
        { message: "Role tidak valid" },
        { status: 400 },
      );
    }

    // 3. buat akun
    const users = await auth.api.signUpEmail({
      body: { username, password, email, name },
    });

    // 4. set role (id bertipe String, jangan dibungkus Number)
    try {
      await prisma.user.update({
        where: { id: users.user.id },
        data: { role },
      });
    } catch (err) {
      // rollback supaya tidak ada akun tanpa role yang benar
      await prisma.user
        .delete({ where: { id: users.user.id } })
        .catch(() => {});
      throw err;
    }

    return NextResponse.json(
      { status: 200, data: users, message: "success" },
      { status: 200 },
    );
  } catch (e) {
    console.log(e, "error");

    return NextResponse.json(
      { status: 500, message: "internal server error" },
      { status: 500 },
    );
  }
}
