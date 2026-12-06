
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const news = [
  {
    id: 1,
    category: "NETWORK CLUB",
    date: "06 ARALIK 2026",
    title: "Üniversiteler arasında yeni bir bağlantı dönemi başlıyor",
    description:
      "Farklı üniversitelerden öğrencileri bir araya getiren yeni nesil networking deneyimi.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200",
    featured: true,
  },
  {
    id: 2,
    category: "TEKNOLOJİ",
    date: "05 ARALIK 2026",
    title: "Teknoloji dünyasında gençlerin yükselen rolü",
    description:
      "Yeni nesil teknolojiler genç yetenekler için farklı fırsatlar oluşturuyor.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    featured: false,
  },
  {
    id: 3,
    category: "KARİYER",
    date: "04 ARALIK 2026",
    title: "Kariyer yolculuğunda güçlü bağlantıların önemi",
    description:
      "Profesyonel çevreni genişlet ve yeni fırsatlarla tanış.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
    featured: false,
  },
  {
    id: 4,
    category: "ETKİNLİK",
    date: "03 ARALIK 2026",
    title: "Yeni nesil öğrenci toplulukları bir araya geliyor",
    description:
      "Fikir alışverişi, iş birlikleri ve yeni projeler için güçlü bir buluşma.",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=900",
    featured: false,
  },
  {
    id: 5,
    category: "NETWORK CLUB",
    date: "02 ARALIK 2026",
    title: "Birlikte üretmenin ve öğrenmenin gücü",
    description:
      "Ortak hedefler etrafında birleşen öğrenciler geleceği birlikte şekillendiriyor.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=900",
    featured: false,
  },
  {
    id: 6,
    category: "KARİYER",
    date: "01 ARALIK 2026",
    title: "Genç yetenekler için yeni kariyer fırsatları",
    description:
      "Kendini geliştirmek ve profesyonel dünyaya hazırlanmak için yeni adımlar.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900",
    featured: false,
  },
];

const categories = [
  "Tümü",
  "NETWORK CLUB",
  "TEKNOLOJİ",
  "KARİYER",
  "ETKİNLİK",
];

function Arrow() {
  return (
    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Ana Sayfa", "/"],
    ["Topluluk", "/#topluluk"],
    ["Etkinlikler", "/etkinlikler"],
    ["Fırsatlar", "/firsatlar"],
    ["Haberler", "/haberler"],
    ["Yönetim", "/#yonetim"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142e4e] text-lg font-bold text-white">
            N
          </div>
          <div>
            <p className="text-[17px] font-bold tracking-tight text-[#14243d]">
              NETWORK<span className="text-blue-600">CLUB</span>
            </p>
            <p className="text-[9px] font-semibold tracking-[.22em] text-slate-400">
              STUDENT NETWORK
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className={`text-[13px] font-semibold transition ${
                label === "Haberler"
                  ? "text-blue-700"
                  : "text-slate-600 hover:text-blue-700"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/kayit"
          className="hidden rounded-xl bg-[#142e4e] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 lg:block"
        >
          Topluluğa katıl →
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menüyü aç veya kapat"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-xl text-[#14243d] lg:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/kayit"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-xl bg-[#142e4e] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Topluluğa katıl →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142e4e] font-bold text-white">
              N
            </div>
            <div>
              <p className="font-bold text-[#14243d]">
                NETWORK<span className="text-blue-600">CLUB</span>
              </p>
              <p className="text-[9px] font-semibold tracking-[.2em] text-slate-400">
                STUDENT NETWORK
              </p>
            </div>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
            Üniversiteler arasında bağlantılar kuran, genç yetenekleri ve yeni
            fikirleri buluşturan öğrenci topluluğu.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#14243d]">Keşfet</h3>
          <div className="mt-5 flex flex-col gap-3">
            <Link href="/etkinlikler" className="text-sm text-slate-500 hover:text-blue-700">Etkinlikler</Link>
            <Link href="/firsatlar" className="text-sm text-slate-500 hover:text-blue-700">Fırsatlar</Link>
            <Link href="/haberler" className="text-sm text-slate-500 hover:text-blue-700">Haberler</Link>
            <Link href="/universiteler" className="text-sm text-slate-500 hover:text-blue-700">Üniversiteler</Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#14243d]">Hesap</h3>
          <div className="mt-5 flex flex-col gap-3">
            <Link href="/giris" className="text-sm text-slate-500 hover:text-blue-700">Giriş yap</Link>
            <Link href="/kayit" className="text-sm text-slate-500 hover:text-blue-700">Kayıt ol</Link>
            <Link href="/iletisim" className="text-sm text-slate-500 hover:text-blue-700">İletişim</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 text-xs text-slate-400 sm:px-8 md:flex-row">
          <p>© 2026 Network Club. Tüm hakları saklıdır.</p>
          <p>Birlikte daha güçlü bir gelecek.</p>
        </div>
      </div>
    </footer>
  );
}

export default function HaberlerPage() {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [search, setSearch] = useState("");

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const categoryMatch =
        activeCategory === "Tümü" || item.category === activeCategory;

      const searchMatch =
        item.title.toLocaleLowerCase("tr-TR").includes(search.toLocaleLowerCase("tr-TR")) ||
        item.description.toLocaleLowerCase("tr-TR").includes(search.toLocaleLowerCase("tr-TR"));

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const featured = news[0];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] text-[#14243d]">
      <Header />

      {/* SAYFA BAŞLIĞI */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-100/70 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-cyan-100/60 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-800">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
            NETWORK CLUB / NEWSROOM
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_.6fr] lg:items-end">
            <div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] text-[#14243d] sm:text-6xl lg:text-[68px]">
                Dünyadan ve
                <span className="block bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
                  topluluğumuzdan haberler.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
                Network Club dünyasından gelişmeleri, teknoloji haberlerini,
                etkinlikleri ve kariyer fırsatlarını takip et.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-blue-950/5">
              <p className="text-xs font-bold tracking-[.16em] text-blue-700">
                NETWORK CLUB
              </p>
              <p className="mt-3 text-2xl font-bold text-[#14243d]">
                Her bağlantı yeni bir başlangıç.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Gündemi takip et, topluluğun bir parçası ol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ÖNE ÇIKAN HABER */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[.2em] text-blue-700">
              EDITOR'S CHOICE
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Öne çıkan haber
            </h2>
          </div>
          <span className="hidden text-xs font-semibold text-slate-400 sm:block">
            NETWORK CLUB / 01
          </span>
        </div>

        <article className="group grid overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative min-h-[260px] overflow-hidden sm:min-h-[360px]">
            <img
              src={featured.image}
              alt={featured.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10233e]/35 to-transparent" />
            <span className="absolute left-5 top-5 rounded-lg bg-white/95 px-3 py-2 text-[10px] font-bold tracking-wider text-blue-800">
              {featured.category}
            </span>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold tracking-wider text-slate-400">
              {featured.date}
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#14243d] sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">
              {featured.description}
            </p>
            <div className="mt-8">
              <span className="inline-flex items-center gap-3 rounded-xl bg-[#142e4e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-700">
                Haberi incele <Arrow />
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* TÜM HABERLER */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[.2em] text-blue-700">
              NETWORK CLUB / LATEST
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Son gelişmeler.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Topluluğumuzdan en güncel haberleri keşfet.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Haberlerde ara..."
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
            <span className="pointer-events-none absolute right-4 top-3.5 text-slate-400">
              ⌕
            </span>
          </div>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-xl px-5 py-3 text-xs font-semibold transition ${
                activeCategory === category
                  ? "bg-[#142e4e] text-white shadow-lg shadow-blue-950/10"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-[22px] border border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-lg bg-white/95 px-3 py-2 text-[10px] font-bold tracking-wider text-blue-800">
                  {item.category}
                </span>
              </div>

              <div className="p-6">
                <p className="text-[10px] font-semibold tracking-wider text-slate-400">
                  {item.date}
                </p>
                <h3 className="mt-3 text-xl font-bold leading-snug text-[#14243d] transition group-hover:text-blue-700">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-[10px] font-semibold tracking-wider text-slate-400">
                    NETWORK CLUB
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-blue-700">
                    Devamını oku <Arrow />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-3xl">⌕</p>
            <h3 className="mt-4 font-bold text-[#14243d]">
              Aradığın haber bulunamadı.
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Farklı bir kelime veya kategori deneyebilirsin.
            </p>
          </div>
        )}
      </section>

      {/* ALT ÇAĞRI */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#142e4e] px-7 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-blue-400/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-[90px]" />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-bold tracking-[.2em] text-cyan-200">
              NETWORK CLUB / COMMUNITY
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              Sen de bu hikâyenin parçası ol.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300">
              Yeni insanlarla tanış, fikirlerini paylaş ve geleceğini birlikte
              şekillendirecek topluluğa katıl.
            </p>
            <Link
              href="/kayit"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#142e4e] transition hover:-translate-y-1 hover:bg-cyan-100"
            >
              Topluluğa katıl <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
