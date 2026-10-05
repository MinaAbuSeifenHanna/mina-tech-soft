import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const classes =
    variant === "primary"
      ? "bg-[#19CFFC] text-slate-950 shadow-glow hover:bg-[#0fbbe5] hover:shadow-card-hover"
      : "border border-slate-200 bg-white text-slate-800 hover:border-[#19CFFC] hover:bg-[#19CFFC]/10";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-all duration-300 ${classes}`}
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
    </Link>
  );
}
