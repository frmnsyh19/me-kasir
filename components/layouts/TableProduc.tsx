"use client";

import { useEffect, useRef } from "react";
import { Grid, h } from "gridjs";
import "gridjs/dist/theme/mermaid.css";
import { useGetProduct } from "@/service/tanstackQuery/useGetProduct";
import { LoadingBekuBeku } from "../ui/LoadingBekuBeku";

type Product = {
  id: number;
  name: string;
  price: number;
  category: { name: string };
  image: string;
};

export const TableProduct = () => {
  const { data: products, isPending, isError } = useGetProduct();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !Array.isArray(products)) return;

    const grid = new Grid({
      columns: [
        { name: "No" },
        {
          name: "Gambar",
          sort: false,
          formatter: (cell) =>
            cell
              ? h("img", {
                  src: String(cell),
                  alt: "produk",
                  className: "w-12 h-12 object-cover rounded",
                })
              : "-",
        },
        "Nama",
        "Kategori",
        {
          name: "Harga",
          formatter: (cell) => `Rp ${Number(cell).toLocaleString("id-ID")}`,
        },
        {
          name: "Action",
          sort: false,
          formatter: (cell) =>
            h(
              "button",
              {
                className: "px-2 py-1 bg-red-500 text-white rounded",
                onClick: () => alert(`Hapus produk ${cell}`),
              },
              "Hapus",
            ),
        },
      ],
      data: (products as Product[]).map((p, i) => [
        i + 1,
        p.image,
        p.name,
        p.category?.name ?? "-",
        p.price,
        p.id,
      ]),
      search: true,
      sort: true,
      fixedHeader: true,
      pagination: { limit: 10 },
    });

    grid.render(el);

    return () => {
      grid.destroy();
      el.innerHTML = "";
    };
  }, [products]);

  return (
    <div className="w-full flex flex-col gap-1">
      {isPending && (
        <LoadingBekuBeku show={isPending} text="Memuat produk..." />
      )}
      {isError && <span>Gagal memuat produk.</span>}
      <div ref={wrapperRef} />
    </div>
  );
};
