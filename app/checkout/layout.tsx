import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import Logo from "@/components/Shared/Logo";

export const metadata: Metadata = {
  title: { default: "Checkout", template: "%s | Sell Away Goods" },
  robots: { index: false },
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Logo />
          <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <Lock className="size-4 text-primary" /> Secure checkout
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <Link
          href="/browse"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Back to listings
        </Link>
        {children}
      </main>
    </div>
  );
}
