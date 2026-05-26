"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface ConditionalLayoutProps {
  children: ReactNode;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();
  
  // Check if current path is an admin or auth route
  const isAdminRoute = pathname?.startsWith("/admin") || pathname?.startsWith("/(admin)");
  const isAuthRoute = pathname?.startsWith("/auth");
  
  if (isAdminRoute || isAuthRoute) {
    // Admin and auth routes have their own layout
    return <>{children}</>;
  }
  
  // For public routes, include header and footer
  return (
    <>
      <Header />
      <main className="pt-20 sm:pt-24 min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}
