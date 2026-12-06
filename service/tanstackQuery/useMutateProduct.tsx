import { queryClient } from "@/lib/QueryClient";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export interface CreateProductBodyParams {
  name: string | null;
  price: number;
  stock: number;
  image: File;
  isActive: boolean;
  categoryId: number | null;
}

export const useMutateProduct = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["CreateProduct"],
    mutationFn: async (body: CreateProductBodyParams) => {
      const formData = new FormData();
      if (body.name) formData.append("name", body.name);
      formData.append("price", String(body.price));
      formData.append("stock", String(body.stock));
      formData.append("image", body.image);
      formData.append("isActive", String(body.isActive));
      if (body.categoryId !== null) {
        formData.append("categoryId", String(body.categoryId));
      }

      const res = await axios.post("/api/product", formData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetProduct"] });
      toast.success("Produk berhasil dibuat");
      router.refresh();
    },
    onError: (error) => {
      toast.error("Gagal membuat produk");
      console.error(error);
    },
  });
};
