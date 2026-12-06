import { auth } from "@/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function AdminGuard({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) redirect("/");
  if (session.user.role !== "admin") redirect("/"); // sesuaikan tujuan untuk non-admin

  return <>{children}</>;
}
