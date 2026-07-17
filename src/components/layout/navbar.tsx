"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./theme-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/quran", label: "Al-Quran" },
  { href: "/hadith", label: "Hadits" },
  { href: "/fiqh", label: "Fiqh" },
  { href: "/chat", label: "Tanya Safir" },
];

function SunIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function SupportDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <HeartIcon className="h-5 w-5 text-amber-500" />
            Dukung Deensafira
          </DialogTitle>
          <DialogDescription>
            Jazakallahu khairan! Dukunganmu membantu kami terus mengembangkan
            platform ini, menyebarkan ilmu agama Islam, dan menjaga agar semua
            fitur tetap gratis untuk umat.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 py-4">
          <div className="rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/20 p-6 text-center w-full border border-amber-200/50 dark:border-amber-800/30 flex flex-col items-center gap-3">
            <p className="text-2xl">☕</p>
            <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
              Traktir kami secangkir kopi
            </p>
            <Button
              render={<a href="https://trakteer.id/niceswan" target="_blank" rel="noopener noreferrer" />}
              nativeButton={false}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold shadow-md"
            >
              Dukung di Trakteer →
            </Button>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/20 p-4 text-center w-full border border-green-200/50 dark:border-green-800/30">
            <p className="text-sm font-medium text-green-800 dark:text-green-300 mb-3">
              Atau transfer via GoPay
            </p>
            <img
              src="/qr_gopay.jpeg"
              alt="QR Code GoPay"
              className="mx-auto w-40 h-40 rounded-lg object-cover"
            />
            <p className="text-xs text-green-600/80 dark:text-green-400/60 mt-2">
              Scan QR di atas dengan aplikasi GoPay
            </p>
          </div>
        </div>

      </DialogContent>
    </Dialog>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-primary/10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-green-600 dark:text-green-500 group-hover:rotate-[-10deg] transition-transform">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold font-heading text-primary leading-none">
                Deensafira
              </span>
              <span className="text-[10px] font-bold text-primary/70 uppercase tracking-widest leading-none">
                beta
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Support Us — desktop */}
            <button
              onClick={() => setSupportOpen(true)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 cursor-pointer flex items-center gap-1.5"
            >
              <HeartIcon className="h-4 w-4" />
              Support Us
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </Button>

            {/* Mobile Menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger className="md:hidden inline-flex items-center justify-center rounded-md h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer" aria-label="Menu">
                <MenuIcon className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] sm:w-80 border-l border-primary/10">
                <div className="mb-8 mt-2">
                  <SheetTitle className="text-2xl font-heading font-bold text-primary flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-green-600 dark:text-green-500">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                    <div className="flex items-center gap-1.5">
                      <span className="leading-none">Deensafira</span>
                      <span className="text-[10px] font-bold text-primary/70 uppercase tracking-widest leading-none">
                        beta
                      </span>
                    </div>
                  </SheetTitle>
                </div>
                <nav className="flex flex-col gap-2.5">
                  {navLinks.map((link) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-primary/15 text-primary shadow-sm ring-1 ring-primary/20 translate-x-1"
                            : "text-muted-foreground hover:bg-accent/50 hover:text-foreground hover:translate-x-1"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}

                  {/* Support Us — mobile */}
                  <button
                    onClick={() => {
                      setOpen(false);
                      setSupportOpen(true);
                    }}
                    className="flex items-center gap-2 px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all duration-200 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 hover:translate-x-1 cursor-pointer"
                  >
                    <HeartIcon className="h-4 w-4" />
                    Support Us
                  </button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Support Us Dialog */}
      <SupportDialog open={supportOpen} onOpenChange={setSupportOpen} />
    </>
  );
}
