import { CreateProductModal } from "@/components/admin/CreateProductModal";
import { TableProduct } from "@/components/layouts/TableProduc";
import React from "react";

export default function page() {
  return (
    <div className="w-full flex py-2 px-3 flex-col gap-2">
      <div className="w-full flex flex-row justify-between items-center">
        <span className="text-gray-500">
          Pantau kondisi toko dan aktivitas terbaru.
        </span>
        <CreateProductModal />
      </div>
      <TableProduct />
    </div>
  );
}
