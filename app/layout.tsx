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
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${geistMono.variable}`}
    >
      <body className="antialiased min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] font-sans selection:bg-[var(--gold-500)] selection:text-[#0b0a09]">
        <ThemeMotionShell>
          <AppProvider>
            <MenuProvider>
              <ToastProvider>
                <Navbar />
                <main>{children}</main>
                <Footer />
              </ToastProvider>
            </MenuProvider>
          </AppProvider>
        </ThemeMotionShell>
      </body>
    </html>
  );
}

