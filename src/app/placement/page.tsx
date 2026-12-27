"use client";

import { useRouter } from "next/navigation";
import { PlacementTest } from "@/components/PlacementTest";
import { Spinner } from "@/components/ui";
import { tr } from "@/lib/i18n";
import { applyPlacement } from "@/lib/progress";
import { useStore } from "@/lib/store";

export default function PlacementPage() {
  const router = useRouter();
  const { ready, update } = useStore();
  if (!ready) return <Spinner />;
  return (
    <PlacementTest
      onExit={() => router.push("/")}
      onStart={(unitId) => {
        update((s) => applyPlacement(s, unitId));
        router.push("/");
      }}
      decline={{ label: tr("지금 위치 유지하기"), onClick: () => router.push("/") }}
    />
  );
}
