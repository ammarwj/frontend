import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/lib/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RunUp - Fun Trail Community Platform",
    template: "%s | RunUp",
  },
  description:
    "Platform event fun trail terbaik di Indonesia. Buat event, kelola peserta, check-in QR, leaderboard real-time, dan distribusi E-BIB & E-Sertifikat otomatis.",
  keywords: ["fun trail", "running", "event", "race", "marathon", "Indonesia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
