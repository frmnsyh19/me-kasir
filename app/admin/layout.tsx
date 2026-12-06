import { AdminGuard } from "@/components/layouts/AdminGuard";
import { NavbarDashboard } from "@/components/layouts/NavbarDashboard";
import React, { Suspense } from "react";
import { ToastContainer } from "react-toastify";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "#EDEAE2",
      }}
      className="w-full flex flex-row h-screen">
      <div className="w-96 bg-white shadow-xl flex flex-col h-full">
        {/* Sidebar */}
      </div>

      <div className="w-full flex flex-col gap-1">
        <NavbarDashboard />
        <Suspense fallback={null}>
          <AdminGuard>{children}</AdminGuard>
        </Suspense>
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}
