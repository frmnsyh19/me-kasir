import { queryClient } from "@/lib/QueryClient";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

type productItems = {
  id: number;
  name: string | null;
  price: number;
  stock: number;
  image: string;
  qty: number;
};

type TransaksiRequest = {
  total: number;
  cashrow: number;
  paymentMethod: string;
  productItem: productItems[];
};

export const useMutatteTranskasi = () => {
  return useMutation({
    mutationKey: ["transaksiMutate"],
    mutationFn: async (body: TransaksiRequest) => {
      const res = await axios.post("/api/transaksi", body);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetProduct"] });
    },
  });
};
