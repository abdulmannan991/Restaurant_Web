import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { ToastProvider } from "@/context/ToastContext";
import { MenuProvider } from "@/context/MenuContext";
import ThemeMotionShell from "@/components/ui/ThemeMotionShell";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Savory & Sage - Fine Dining Restaurant",
  description: "Experience fine dining redefined with our curated menu of gourmet dishes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${geistMono.variable} bg-[#FBF7EF] text-[#1E1A16]`}
    >
      <body className="antialiased min-h-screen bg-[#FBF7EF] text-[#1E1A16] font-sans selection:bg-[#B4521F] selection:text-white">
        <ThemeMotionShell>
          <AppProvider>
            <MenuProvider>
              <ToastProvider>
                <Navbar />
                <main className="min-h-screen bg-[#FBF7EF] text-[#1E1A16]">{children}</main>
                <Footer />
              </ToastProvider>
            </MenuProvider>
          </AppProvider>
        </ThemeMotionShell>
      </body>
    </html>
  );
}

