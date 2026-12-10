import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

type productItems = {
  id: number;
  name: string | null;
  price: number;
  stock: number;
  image: string;
  qty: number;
};

type RequestBody = {
  cashrow: number;
  paymentMethod: string;
  productItem: productItems[];
};

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ message: "Belum login" }, { status: 401 });
    }

    const { cashrow, paymentMethod, productItem } =
      (await req.json()) as RequestBody;

    const product = await prisma.product.findMany({
      where: { id: { in: productItem.map((item) => item.id) } },
    });

    const detailProduct = productItem.map((item: productItems) => {
      const itemproduct = product.find((p) => p.id === item.id);

      if (!itemproduct) throw new Error(`Product tidak ditemukan`);

      return {
        id: item.id,
        name: item.name,
        price: Number(item.price),
        qty: item.qty,
      };
    });

    // dapetin totalnya
    const total = detailProduct.reduce((sum, d) => sum + d.price * d.qty, 0);

    const change =
      paymentMethod === "tunai" || paymentMethod === "TUNAI"
        ? Number(total) - Number(cashrow)
        : 0;

    const result = await prisma.$transaction(async (tx) => {
      const transaksi = await tx.transaction.create({
        data: {
          total: Number(total),
          paymentMethod,
          moneyReceived: Number(cashrow),
          change: Number(change),
          userId: session.user.id,
        },
      });

      // await tx.transactionItem.createMany({
      //   data : detailProduct.map((item) => {
      //     qty : item.qty,
      //     price : item.price,
      //     productId : item.id,

      //   })
      // })
      await tx.transactionItem.createMany({
        data: detailProduct.map((d) => ({
          transactionId: transaksi.id,
          productId: d.id,
          qty: d.qty,
          price: d.price,
        })),
      });

      for (const i of detailProduct) {
        const update = await tx.product.updateMany({
          where: {
            id: i.id,
            stock: {
              gte: i.qty,
            },
          },
          data: {
            stock: {
              decrement: i.qty,
            },
          },
        });

        if (update.count === 0) throw new Error("update gagal");
      }

      return transaksi;
    });

    return NextResponse.json({
      status: 200,
      message: "Transaksi berhasil",
      data: { id: result.id },
    });
  } catch (error) {
    console.log(error, "error");
    return NextResponse.json(
      {
        status: 500,
      },
      {
        status: 500,
      },
    );
  }
}
