"use client";

import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { UserValidation } from "@/lib/validation/UserValidation";
import { authClient } from "@/lib/auth-client";

interface FormValues {
  username: string;
  name: string;
  email: string;
  role: string;
  password: string;
}

export const useFormikCreateUser = ({
  mutate,
}: {
  mutate: (data: FormValues) => void;
}) => {
  const router = useRouter();

  const formik = useFormik<FormValues>({
    initialValues: {
      name: "",
      username: "",
      email: "",
      role: "",
      password: "",
    },
    validate: (values) => {
      const validation = UserValidation.safeParse(values);
      if (validation.success) return {};

      // Formik butuh string per field, bukan array
      const fieldErrors = validation.error.flatten().fieldErrors;
      const errors: Partial<Record<keyof FormValues, string>> = {};
      for (const key of Object.keys(fieldErrors) as (keyof FormValues)[]) {
        const message = fieldErrors[key]?.[0];
        if (message) errors[key] = message;
      }
      return errors;
    },
    onSubmit: async (values, { setStatus }) => {
      setStatus(undefined);

      mutate({
        username: values.username,
        email: values.email,
        role: values.role,
        password: values.password,
        name: values.name,
      });

      // if (error) {
      //   setStatus(error.message ?? "Gagal mendaftar. Coba lagi.");
      //   return;
      // }

      // router.push("/signin");
      // router.refresh();
    },
  });

  return formik; // ini yang tadi hilang
};
