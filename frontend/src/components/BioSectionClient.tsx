"use client";

import dynamic from "next/dynamic";

const BioSection = dynamic(() => import("./BioSection"), {
  ssr: false,
  loading: () => (
    <div className="w-80 shrink-0 bg-card border-2 border-edge rounded-[22px] p-6 animate-pulse space-y-4">
      <div className="rounded-2xl bg-edge h-[72px] w-[72px]" />
      <div className="space-y-2">
        <div className="h-5 bg-edge rounded-full w-2/3" />
        <div className="h-3 bg-edge rounded-full" />
        <div className="h-3 bg-edge rounded-full" />
      </div>
    </div>
  ),
});

export default function BioSectionClient() {
  return <BioSection />;
}
