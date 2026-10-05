import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { FloatingSocials } from "@/components/floating-socials";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { CustomCursor } from "@/components/custom-cursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://minatech.dev"),
  title: {
    default: "Mina Tech Soft | Websites, Systems & Mobile Apps Portfolio",
    template: "%s | Mina Tech Soft"
  },
  description:
    "Professional developer portfolio showcasing high-performance websites, ERP & legal management systems, mobile apps, and technical training solutions by Mina Tech Soft.",
  keywords: [
    "Mina Tech Soft",
    "Website Development",
    "Management Systems",
    "ERP Systems",
    "Legal Office System",
    "Mobile Applications",
    "Flutter Apps",
    "Mina AbuSeifen"
  ],
  icons: {
    icon: "/assets/minalogo.png",
    shortcut: "/assets/minalogo.png",
    apple: "/assets/minalogo.png"
  },
  openGraph: {
    title: "Mina Tech Soft - Websites, Systems & Mobile Apps Portfolio",
    description:
      "Explore curated portfolio projects across custom websites, ERP enterprise systems, legal management systems, and mobile apps.",
    url: "https://minatech.dev",
    siteName: "Mina Tech Soft",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col font-sans antialiased bg-white text-slate-900">
        <LanguageProvider>
          <ScrollProgress />
          <CustomCursor />
          <AuthProvider>
            <Navbar />
            <main className="flex-grow pt-20">{children}</main>
            <Footer />
            <FloatingSocials />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
