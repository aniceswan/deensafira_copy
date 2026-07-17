import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Amiri } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Deensafira — Portal Islami Digital",
    template: "%s | Deensafira",
  },
  description:
    "Bekal perjalanan dunia — Al-Quran, Hadits, Fiqh, dan fitur Tanya Safir Islami dalam satu platform.",
  keywords: ["Al-Quran", "Hadits", "Fiqh", "Islam", "Deensafira"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Deensafira",
    title: "Deensafira — Portal Islami Digital",
    description:
      "Bekal perjalanan dunia — Al-Quran, Hadits, Fiqh, dan fitur Tanya Safir Islami dalam satu platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <TooltipProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:text-sm focus:font-medium"
            >
              Langsung ke konten utama
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">{children}</main>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
