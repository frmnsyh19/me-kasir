import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

export const useGetProduct = () => {
  return useQuery({
    queryKey: ["GetProduct"],
    queryFn: async () => {
      const res = await axios.get("/api/product");

      if (res.status !== 200) {
        throw new Error("internal server error");
      }

      return res.data.data;
    },
  });
};
