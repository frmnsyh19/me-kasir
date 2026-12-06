"use client";

import { authClient } from "@/lib/auth-client";
import React, { useEffect, useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { LoadingBekuBeku } from "./LoadingBekuBeku";
import { useRouter } from "next/navigation";

function formatDateTime(date: Date) {
  const tanggal = new Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);

  const jam = String(date.getHours()).padStart(2, "0");
  const menit = String(date.getMinutes()).padStart(2, "0");

  return `${tanggal} · ${jam}:${menit}`;
}

export const Navbar = () => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <LoadingBekuBeku show={isPending} text="Memuat..." />;
  }

  if (session?.user?.role !== "kasir") {
    router.push("/"); // Redirect ke halaman lain jika bukan kasir
  }

  return (
    <div className="w-full flex bg-blue-900 lg:flex-row flex-col lg:gap-0 gap-3 justify-between lg:items-center p-2">
      <div className="flex flex-row gap-1">
        <div className="p-2"></div>
        <div className="flex flex-col">
          <span className="text-2xl text-white font-bold">Frozen Kasir</span>
          <span className="text-sm text-gray-300">Frozen Food - kasir 01</span>
        </div>
      </div>
      <div className="flex flex-row items-center gap-2">
        <span className="text-lg font-medium text-white">
          {now ? formatDateTime(now) : ""}
        </span>
        <div className=" py-1 px-2 gap-2  bg-gray-300 rounded-xl flex justify-center items-center">
          <FaRegUser />
          {session?.user?.name ?? "User"}
        </div>
      </div>
    </div>
  );
};
