"use client";

import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <nav className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            NETWORK<span className="text-blue-500">.</span>
          </Link>
          <Link href="/" className="text-sm text-slate-400 hover:text-white">
            Ana sayfa
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          NETWORK CLUB
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
          Hakkımızda
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Birlikte öğrenen, üreten ve geleceği şekillendiren topluluk.
        </p>
        <div className="mt-10">
          <Link href="/" className="rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500">
            Ana sayfaya dön
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Network Club. Tüm hakları saklıdır.
      </footer>
    </main>
  );
}
