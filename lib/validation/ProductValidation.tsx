import { z } from "zod";

const requiredNonNegativeInt = (requiredMsg: string) =>
  z.preprocess(
    (val) =>
      val === "" || val === null || val === undefined ? undefined : Number(val),
    z
      .number({ message: requiredMsg })
      .int({ message: "Harus berupa bilangan bulat" })
      .min(0, { message: "Minimal 0" }),
  );

export const ProductValidation = z.object({
  name: z.string().trim().min(1, { message: "Name is Required" }),
  price: requiredNonNegativeInt("Price is Required"),
  stock: requiredNonNegativeInt("Stock is Required"),
  image: z
    .instanceof(File, { message: "Image is Required" })
    .refine((file) => file.size > 0, { message: "Image is Required" })
    .refine((file) => file.type.startsWith("image/"), {
      message: "File must be an image",
    }),
  categoryId: z.preprocess(
    (val) =>
      val === "" || val === null || val === undefined ? null : Number(val),
    z.number().int().nullable(),
  ),
  isActive: z.boolean().default(true),
});
