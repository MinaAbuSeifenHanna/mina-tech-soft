"use client";

import { useAuth } from "@/context/AuthContext";
import { Sidebar } from "@/components/platform/Sidebar";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyanGlow [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyanGlow [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyanGlow" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex h-full min-h-[calc(100vh-5rem)]">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <div className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto">
        <div className="mx-auto max-w-6xl">
          {children}
        </div>
      </div>
    </div>
  );
}
