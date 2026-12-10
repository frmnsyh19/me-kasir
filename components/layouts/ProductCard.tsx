"use client";

import { useGetCategory } from "@/service/tanstackQuery/useGetCategory";
import { useGetProduct } from "@/service/tanstackQuery/useGetProduct";
import { Input } from "@base-ui/react/input";
import { Plus, Search } from "lucide-react";
import React, { Dispatch, SetStateAction, useMemo, useState } from "react";
import { LoadingBekuBeku } from "../ui/LoadingBekuBeku";

type productItems = {
  id: number;
  name: string | null;
  price: number;
  stock: number;
  image: string;
  qty: number;
};

type ProductResponse = {
  id: number;
  name: string | null;
  price: number;
  stock: number;
  image: string;
  isActive: boolean;
  categoryId: number;
};

type CategoryResponse = {
  id: number;
  name: string;
};

type Props = {
  setItems: Dispatch<SetStateAction<productItems[]>>;
};

const Chip = ({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
      active
        ? "border-sky-500 bg-sky-500 text-white shadow-sm shadow-sky-200"
        : "border-sky-100 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-600"
    }`}
  >
    {label}
  </button>
);

export const ProductCard = ({ setItems }: Props) => {
  const [search, setSearch] = useState("");
  // hanya menyimpan qty: { [idProduk]: qty }
  const [qtyMap, setQtyMap] = useState<Record<number, number>>({});

  // const [items, setItems] = useState<productItems[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | "all">(
    "all",
  );

  const {
    data: product,
    isPending: loadingProduct,
    isSuccess,
  } = useGetProduct();

  const { data: category, isPending: loadingCategory } = useGetCategory();

  const categories: CategoryResponse[] = category?.data ?? [];

  const filteredProducts = useMemo(() => {
    const list = Array.isArray(product) ? product : [];

    const keyword = search.trim().toLowerCase();

    return list
      .filter((item) => {
        const matchCategory =
          selectedCategory === "all" || item.categoryId === selectedCategory;
        const matchSearch =
          !keyword || (item.name ?? "").toLowerCase().includes(keyword);

        return matchCategory && matchSearch;
      })
      .map((item) => ({
        ...item,
        qty: qtyMap[item.id] ?? 0,
      }));
  }, [product, search, selectedCategory, qtyMap]);

  // const handleCategory = (name: string) => {
  //   setIsCategory(name);
  // };

  console.log(filteredProducts, "filter");

  if (loadingCategory) {
    return <LoadingBekuBeku show={loadingCategory} />;
  }

  if (loadingProduct) {
    return (
      <div className="w-full flex flex-col gap-3 p-4">
        <div className="h-12 w-full animate-pulse rounded-2xl bg-sky-100/70" />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(215px,1fr))] gap-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="h-64 animate-pulse rounded-2xl border border-sky-100 bg-white p-3 shadow-sm"
            >
              <div className="h-36 w-full rounded-xl bg-sky-50" />
              <div className="mt-3 h-4 w-3/4 rounded bg-sky-100" />
              <div className="mt-2 h-5 w-1/2 rounded bg-sky-100" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const handleClickProduct = (productItem: ProductResponse) => {
    setItems((prev) => {
      const exists = prev.find((item) => item.id === productItem.id);

      if (exists) {
        return prev.map((item) =>
          item.id === productItem.id
            ? {
                id: productItem.id,
                name: productItem.name,
                price: productItem.price,
                stock: productItem.stock,
                image: productItem.image,
                qty: item.qty + 1,
              }
            : item,
        );
      }

      return [
        ...prev,
        {
          id: productItem.id,
          name: productItem.name,
          price: productItem.price,
          stock: productItem.stock,
          image: productItem.image,
          qty: 1,
        },
      ];
    });

    setQtyMap((prev) => ({
      ...prev,
      [productItem.id]: Math.min(
        (prev[productItem.id] ?? 0) + 1,
        productItem.stock,
      ),
    }));
  };

  // console.log(items);

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="w-full px-4 pt-4 pb-2 flex flex-col gap-3">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-4 size-4 text-sky-500" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-sky-100 bg-white py-3 pr-4 pl-10 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
            placeholder="Cari produk..."
          />
        </div>
        <div className="flex w-full gap-2 overflow-x-auto pb-1">
          <Chip
            label="Semua"
            active={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
          />

          {loadingCategory
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-8 w-20 shrink-0 animate-pulse rounded-full bg-sky-100"
                />
              ))
            : categories.map((item) => (
                <Chip
                  key={item.id}
                  label={item.name}
                  active={selectedCategory === item.id}
                  onClick={() => setSelectedCategory(item.id)}
                />
              ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-[repeat(auto-fill,minmax(215px,1fr))] sm:gap-4 sm:p-4">
        {filteredProducts.map((item) => {
          const isOutOfStock = item.stock <= 0;
          return (
            <div
              key={item.id}
              onClick={() => !isOutOfStock && handleClickProduct(item)}
              className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition-all duration-200 sm:hover:-translate-y-0.5 sm:hover:border-sky-300 sm:hover:shadow-lg sm:hover:shadow-sky-100 ${
                isOutOfStock
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer active:scale-[0.98]"
              }`}
            >
              {/* Area gambar */}
              <div className="relative flex h-28 w-full items-center justify-center border-b border-sky-100/80 bg-gradient-to-b from-sky-50 via-sky-50/50 to-white p-2 sm:h-40 sm:p-3">
                <span
                  className={`absolute top-2 right-2 rounded-full px-1.5 py-0.5 text-[10px] font-semibold sm:top-2.5 sm:right-2.5 sm:px-2 sm:text-[11px] ${
                    isOutOfStock
                      ? "border border-red-200 bg-red-50 text-red-600"
                      : "bg-sky-100 text-sky-700"
                  }`}
                >
                  {isOutOfStock ? "Habis" : `Stok ${item.stock}`}
                </span>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name ?? "Gambar produk"}
                  className="h-20 w-full object-contain transition-transform duration-300 sm:h-28 sm:group-hover:scale-105"
                />
              </div>

              {/* Detail produk */}
              <div className="flex flex-1 flex-col justify-between gap-2 p-2.5 sm:gap-3 sm:p-3.5">
                <h3 className="line-clamp-2 text-xs font-semibold leading-snug text-slate-800 transition-colors sm:text-sm sm:group-hover:text-sky-700">
                  {item.name ?? "Tanpa Nama"}
                </h3>

                <div className="flex items-end justify-between gap-1.5 sm:items-center sm:gap-2 sm:pt-1">
                  <div className="flex min-w-0 flex-col">
                    <span className="hidden text-[11px] font-medium text-slate-400 sm:block">
                      Harga
                    </span>
                    <span className="truncate text-sm font-bold text-sky-600 sm:text-base">
                      Rp {item.price.toLocaleString("id-ID")}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={isOutOfStock}
                    aria-label={`Tambah ${item.name ?? "produk"}`}
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow-sm shadow-sky-200 transition hover:bg-sky-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none sm:size-9"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
