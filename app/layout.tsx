import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { FloatingSocials } from "@/components/floating-socials";
import { AuthProvider } from "@/context/AuthContext";
import { CustomCursor } from "@/components/custom-cursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://minatech.dev"),
  title: {
    default: "Mina Tech Soft | Premium Software, Apps, Systems & Training",
    template: "%s | Mina Tech Soft"
  },
  description:
    "Mina Tech Soft builds professional web applications, mobile apps, management systems, and technical training programs for ambitious teams.",
  keywords: [
    "Mina Tech Soft",
    "software company",
    "web applications",
    "Flutter apps",
    "ERP systems",
    "technical training",
    "Mina AbuSeifen"
  ],
  icons: {
    icon: "/assets/minalogo.png",
    shortcut: "/assets/minalogo.png",
    apple: "/assets/minalogo.png"
  },
  openGraph: {
    title: "Mina Tech Soft",
    description:
      "Premium software company and personal brand portfolio for web apps, mobile apps, systems, and training.",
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
    <html lang="en">
      <body className="font-sans antialiased">
        <ScrollProgress />
        <CustomCursor />
        <AuthProvider>
          <Navbar />
          <main className="flex-grow pt-24">{children}</main>
          <Footer />
          <FloatingSocials />
        </AuthProvider>
      </body>
    </html>
  );
}
