import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkPageClient } from "./work-client";

export const metadata: Metadata = {
  title: "Our Work | Mina Tech Soft Portfolio",
  description:
    "Explore Mina Tech Soft's portfolio featuring custom web applications, legal office & ERP management systems, and upcoming mobile applications."
};

export default function WorkPage() {
  return (
    <Suspense fallback={<div className="container-shell min-h-[60vh] py-24 text-center">Loading portfolio...</div>}>
      <WorkPageClient />
    </Suspense>
  );
}
