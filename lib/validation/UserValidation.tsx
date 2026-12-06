import z from "zod";

export const UserValidation = z.object({
  username: z.string().min(1, "Username is required"),
  name: z.string().min(1, "nama is required"),
  role: z.string().min(1, "role wajib diisi"),
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  password: z.string().min(1, "Email is required"),
});
