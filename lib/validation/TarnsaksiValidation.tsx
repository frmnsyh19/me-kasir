import z from "zod";

export const validateTransaksi = z.object({
  total: z.number().min(1, "tottal is required"),
  uangditerima: z.number().min(1, "tidak ada data uang diterima"),
  uangdikembalikan: z.number(),
});
