import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await prisma.category.findMany();

    return NextResponse.json(
      {
        status: 200,
        data,
        message: "Success G ",
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.log(error, "error");

    return NextResponse.json({
      status: 500,
      message: "Internal server error",
    });
  }
}
