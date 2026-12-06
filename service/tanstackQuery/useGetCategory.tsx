import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type CategoryResponse = {
  id: number;
  name: string;
};

export const useGetCategory = () => {
  return useQuery({
    queryKey: ["GetCategory"],
    queryFn: async () => {
      const res = await axios.get("/api/category");

      if (res.status !== 200) {
        throw new Error("Internal Server Error");
      }

      return res.data;
    },
  });
};
