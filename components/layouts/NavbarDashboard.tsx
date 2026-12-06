"use client";

import { Input } from "@base-ui/react/input";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import { authClient } from "@/lib/auth-client";
import { Button } from "../ui/button";

const date = new Date(); // atau new Date("2026-11-28")

const formatted = date.toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export const NavbarDashboard = () => {
  const pathname = usePathname(); // "/admin/produk"

  const location = pathname.split("/").filter(Boolean).pop(); // "produk"

  const { data: session, isPending } = authClient.useSession();

  const router = useRouter();

  async function handleLogout() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  }

  return (
    <div className="w-full flex justify-between border-b-gray-300 border py-1 px-4 items-center">
      <div className="flex flex-col ">
        <span className="text-gray-500">{formatted}</span>
        <span className="text-2xl font-extrabold capitalize">{location}</span>
      </div>
      <div className="flex flex-row gap-3">
        {/* input */}
        <Input placeholder="cari produk" className="rounded-xl w-60 bg-white" />

        {/* notifikasi */}
        <div className=" px-1 rounded-md shadow bg-white">
          <IconButton aria-label="show new notifications">
            <Badge color="secondary" variant="dot">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </div>

        {/* toko akttif atau ga with webscoket */}
        <Button
          variant="outline"
          onClick={handleLogout}
          className="py-5 px-3 rounded-lg bg-red-500 text-white">
          Logout
        </Button>
      </div>
    </div>
  );
};
