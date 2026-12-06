import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";

type signUpMutate = {
  username: string;
  email: string;
  name: string;
  password: string;
  role: string;
};

export const useMutateSignUp = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["UserSignUp"],
    mutationFn: async (body: signUpMutate) => {
      const res = await axios.post("/api/auth/signup", body);

      return res.data;
    },
    onSuccess: () => {
      router.replace("/");
    },
  });
};
