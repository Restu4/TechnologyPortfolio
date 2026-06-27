import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohamad Restu Mutia Sena — Building Secure Digital Systems",
  description:
    "Portfolio of Mohamad Restu Mutia Sena — Software Engineer, Security Analyst, and Data Analyst. Building secure, scalable, and data-driven digital systems.",
  icons: [{ rel: "icon", url: "/IconWeb.png" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-black font-sans text-zinc-50">
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
        {children}
      </body>
    </html>
  );
}
