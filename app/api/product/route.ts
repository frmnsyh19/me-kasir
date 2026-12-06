import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const nameRaw = formData.get("name");
    const priceRaw = formData.get("price");
    const stockRaw = formData.get("stock");
    const image = formData.get("image");
    const categoryIdRaw = formData.get("categoryId");
    const isActiveRaw = formData.get("isActive");

    if (!(image instanceof File) || image.size === 0) {
      return NextResponse.json(
        { message: "File gambar wajib diupload." },
        { status: 400 },
      );
    }

    if (!image.type.startsWith("image/")) {
      return NextResponse.json(
        { message: "File harus berupa gambar." },
        { status: 400 },
      );
    }

    const name =
      typeof nameRaw === "string" && nameRaw.trim() !== ""
        ? nameRaw.trim()
        : null;
    const price = Number(priceRaw);
    const stock = Number(stockRaw);
    const categoryId =
      typeof categoryIdRaw === "string" && categoryIdRaw.trim() !== ""
        ? Number(categoryIdRaw)
        : null;
    const isActive = isActiveRaw === null ? true : isActiveRaw === "true";

    const blob = await put(`product/${image.name}`, image, {
      access: "public",
      addRandomSuffix: true,
    });

    const product = await prisma.product.create({
      data: {
        name,
        stock,
        price,
        image: blob.url,
        categoryId,
        isActive,
      },
    });

    return NextResponse.json({
      status: 200,
      message: "success",
      product,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        status: 500,
        message: "we wenr somethingg wron",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const data = await prisma.product.findMany({
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        status: 200,
        data,
        message: "Success Get Data Product",
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        status: 500,
        message: "internal server error",
      },
      {
        status: 500,
      },
    );
  }
}
