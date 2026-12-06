
"use client";

import { useState } from "react";

const navigation = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Topluluk", href: "/#topluluk" },
  { label: "Etkinlikler", href: "/etkinlikler" },
  { label: "Fırsatlar", href: "/firsatlar" },
  { label: "Haberler", href: "/haberler" },
  { label: "Yönetim", href: "/#yonetim" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">

        <a href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142e4e] text-lg font-bold text-white">
            N
          </div>

          <div>
            <p className="text-[17px] font-bold tracking-tight">
              NETWORK<span className="text-blue-600">CLUB</span>
            </p>
            <p className="text-[9px] font-semibold tracking-[.22em] text-slate-400">
              STUDENT NETWORK
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-semibold text-slate-600 transition hover:text-blue-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="/kayit"
            className="rounded-xl bg-[#142e4e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Topluluğa katıl →
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menüyü aç veya kapat"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-xl lg:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/kayit"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-xl bg-[#142e4e] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Topluluğa katıl →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
