"use client";

import { authClient } from "@/lib/auth-client";
import { SignInValidation } from "@/lib/validation/SignInValidation";
import { username } from "better-auth/plugins";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import React, { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";

type Props = {
  setLoading: Dispatch<SetStateAction<boolean>>;
};

type InitialValues = {
  username: string;
  password: string;
};

export const useFormikSignIn = ({ setLoading }: Props) => {
  const router = useRouter();

  const formik = useFormik<InitialValues>({
    initialValues: {
      username: "",
      password: "",
    },
    validate: (values) => {
      const validation = SignInValidation.safeParse(values);

      if (!validation.success) {
        return validation.error.flatten().fieldErrors;
      }

      return {};
    },
    onSubmit: async (values) => {
      const signIn = await authClient.signIn.username({
        username: values.username.trim(),
        password: values.password,
      });

      if (signIn.error) {
        return toast.error("gagal login");
      }

      setLoading(true);

      if (signIn.data.user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/kasir");
      }
    },
  });

  return formik;
};
