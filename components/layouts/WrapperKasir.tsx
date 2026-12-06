"use client";

import React, { useState } from "react";
import { ProductCard } from "./ProductCard";
import { Bill } from "./Bill";
import { BillMobile } from "./BillMobile";

type productItems = {
  id: number;
  name: string | null;
  price: number;
  stock: number;
  image: string;
  qty: number;
};

export const WrapperKasir = () => {
  const [items, setItems] = useState<productItems[]>([]);

  const handleRemove = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="w-full flex flex-col lg:flex-row h-full gap-1">
      <ProductCard setItems={setItems} />
      <div className="lg:w-96 w-full shadow-xl h-full">
        <Bill
          product={items}
          onPaid={() => setItems([])}
          onRemove={handleRemove}
        />
        <BillMobile
          items={items}
          setItems={setItems}
          onCheckout={() => {
            // buka alur pembayaran
          }}
        />
      </div>
    </div>
  );
};
