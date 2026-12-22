import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

import ThemeProvider from "@/components/Shared/ThemeProvider";
import ToastProvider from "@/components/Shared/ToastProvider";
import { SITE } from "@/lib/constants";
import NotificationProvider from "@/components/Notifications/NotificationProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} – Community Buy & Sell Marketplace`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning is required by next-themes (it edits <html class>)
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen">
        <ThemeProvider>
          <NotificationProvider>{children}</NotificationProvider>
          <ToastProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
