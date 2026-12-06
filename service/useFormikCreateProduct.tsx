import { useFormik } from "formik";
import { ProductValidation } from "@/lib/validation/ProductValidation";

export interface CreateProductInput {
  name: string | null;
  price: number;
  stock: number;
  image: File;
  isActive: boolean;
  categoryId: number | null;
}

interface FormValues {
  name: string;
  price: string;
  stock: string;
  image: File | null;
  isActive: boolean;
  categoryId: string;
}

export const useFormikCreateProduct = ({
  mutate,
  onSuccess,
}: {
  mutate: (data: CreateProductInput, options?: { onSuccess?: () => void }) => void;
  onSuccess?: () => void;
}) => {
  const formik = useFormik<FormValues>({
    initialValues: {
      name: "",
      price: "",
      stock: "0",
      image: null,
      isActive: true,
      categoryId: "",
    },
    validate: (value) => {
      const validationProduct = ProductValidation.safeParse(value);
      if (!validationProduct.success) {
        const fieldErrors = validationProduct.error.flatten().fieldErrors;
        const errors: Partial<Record<keyof FormValues, string>> = {};
        for (const [key, messages] of Object.entries(fieldErrors)) {
          if (messages && messages.length > 0) {
            errors[key as keyof FormValues] = messages[0];
          }
        }
        return errors;
      }

      return {};
    },
    onSubmit: async (values, helpers) => {
      const { name, price, stock, image, categoryId, isActive } = values;
      if (!image) return;

      mutate(
        {
          name: name.trim() || null,
          price: Number(price),
          stock: Number(stock),
          image,
          categoryId: categoryId ? Number(categoryId) : null,
          isActive,
        },
        {
          onSuccess: () => {
            helpers.resetForm();
            onSuccess?.();
          },
        }
      );
    },
  });

  return formik;
};
