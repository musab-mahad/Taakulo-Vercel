import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-8">
        {children}
      </div>
      <Footer />
    </div>
  );
}
