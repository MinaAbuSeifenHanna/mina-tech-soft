"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, Settings, Users, FolderOpen } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function Sidebar() {
  const pathname = usePathname();
  const { isAdmin } = useAuth();

  const routes = [
    { href: "/platform", label: "Dashboard", icon: LayoutDashboard },
    { href: "/platform/courses", label: "My Courses", icon: BookOpen },
    { href: "/platform/resources", label: "Resources", icon: FolderOpen },
  ];

  const adminRoutes = [
    { href: "/admin", label: "Admin Overview", icon: Settings },
    { href: "/admin/courses", label: "Manage Courses", icon: BookOpen },
    { href: "/admin/submissions", label: "Submissions", icon: Users },
  ];

  return (
    <aside className="w-64 border-r border-white/10 bg-ink/50 backdrop-blur flex flex-col min-h-[calc(100vh-5rem)]">
      <div className="flex flex-col gap-1 p-4">
        <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2 px-3">Student Menu</p>
        {routes.map((route) => {
          const Icon = route.icon;
          const active = pathname === route.href;
          return (
            <Link
              key={route.href}
              href={route.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active ? "bg-cyanGlow/10 text-cyanGlow" : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {route.label}
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <div className="my-4 border-t border-white/10" />
            <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2 px-3">Admin Menu</p>
            {adminRoutes.map((route) => {
              const Icon = route.icon;
              const active = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active ? "bg-cyanGlow/10 text-cyanGlow" : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {route.label}
                </Link>
              );
            })}
          </>
        )}
      </div>
    </aside>
  );
}
