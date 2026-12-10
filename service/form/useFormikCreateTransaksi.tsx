import { validateTransaksi } from "@/lib/validation/TarnsaksiValidation";
import { useFormik } from "formik";
import React from "react";

type valueTransaksi = {
  uangditerima: number;
  uangdikembalikan: number;
  total: string;
};

export const useFormikCreateTransaksi = () => {
  const formik = useFormik<valueTransaksi>({
    initialValues: {
      total: "",
      uangditerima: 0,
      uangdikembalikan: 0,
    },
    validate: (value) => {
      const validates = validateTransaksi.safeParse(value);

      if (!validates.success) {
        return validates.error.flatten().fieldErrors;
      }

      return {};
    },
    onSubmit: (value) => {},
  });

  return formik;
};
