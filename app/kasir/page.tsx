// app/kasir/page.tsx
import { Suspense } from "react";
import { verifySession } from "@/lib/session";
import { LoadingBekuBeku } from "@/components/ui/LoadingBekuBeku";
import { WrapperKasir } from "@/components/layouts/WrapperKasir";

export default function KasirPage() {
  return (
    <Suspense fallback={<LoadingBekuBeku show />}>
      <KasirContent />
    </Suspense>
  );
}

async function KasirContent() {
  await verifySession();
  return <WrapperKasir />;
}
