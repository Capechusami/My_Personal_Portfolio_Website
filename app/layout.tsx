import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CursorFollower from "@/components/CursorFollower";
import SurfaceField from "@/components/SurfaceField";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Samuel Tesfachew — UI/UX Designer & Design Engineer",
  description:
    "Product designer who designs, codes and ships — UI/UX design, brand identity and full-stack web development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans bg-bg text-white min-h-screen">
        <div className="relative min-h-screen px-4 md:px-6 lg:px-8 py-4 md:py-6">
          <TopBar />
          <Sidebar />
          <main className="relative z-[1] lg:pr-16">
            <PageTransition>{children}</PageTransition>
            <div className="lg:pr-0">
              <Footer />
            </div>
          </main>
          <BackToTop />
          <SurfaceField />
          <CursorFollower />
        </div>
      </body>
    </html>
  );
}
