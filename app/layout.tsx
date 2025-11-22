import type { Metadata } from "next";
import localFont from "next/font/local";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";

import Navbar from "../components/navbar";
import Footer from "../components/footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "My Final Project",
  description: "Generated using Next.js 14 App Router",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        
        {/* Navbar Auto Muncul di Semua Halaman */}
        <Navbar />

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer Auto Muncul di Semua Halaman */}
        <Footer />

      </body>
    </html>
  );
}
