"use client";

import Link from "next/link";
import { useState } from "react";
import { IslamicDivider, TripleDot } from "@/components/ui/islamic-patterns";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function Footer() {
  const [supportOpen, setSupportOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-primary/10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {/* Brand */}
            <div>
              <h3 className="text-lg font-bold font-heading text-primary">
                Deensafira
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Bekal perjalanan dunia — mendekatkan diri kepada ilmu agama
                melalui Al-Quran, Hadits, dan Fiqh.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-sm font-semibold text-foreground">Navigasi</h4>
              <ul className="mt-2 space-y-1">
                {[
                  { href: "/quran", label: "Al-Quran" },
                  { href: "/hadith", label: "Hadits" },
                  { href: "/fiqh", label: "Fiqh" },
                  { href: "/chat", label: "Tanya Safir" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => setSupportOpen(true)}
                    className="text-sm text-amber-600 dark:text-amber-400 hover:text-amber-500 transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="h-3.5 w-3.5">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    Support Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Info */}
            <div>
              <h4 className="text-sm font-semibold text-foreground">Tentang</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                Deensafira (Deen + Safira) — agama &amp; perjalanan. Platform ini
                dibangun untuk menjadi bekal memperbaiki dan menjaga agama bagi
                setiap musafir di dunia.
              </p>
            </div>
          </div>

          <IslamicDivider className="mt-8" />
          <div className="pt-4">
            <TripleDot className="mb-2" />
            <p className="text-center text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Deensafira. Mendekatkan diri pada ilmu agama, di setiap langkah perjalanan.
            </p>
          </div>
        </div>
      </footer>

      {/* Support Us Dialog */}
      <Dialog open={supportOpen} onOpenChange={setSupportOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="h-5 w-5 text-amber-500">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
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
    </>
  );
}
