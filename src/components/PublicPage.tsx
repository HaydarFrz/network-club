"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

type PageKind =
  | "events"
  | "jobs"
  | "universities"
  | "about"
  | "contact"
  | "members";

type Row = Record<string, unknown> & { id: string };

const configs: Record<PageKind, { label: string; title: string; description: string }> = {
  events: {
    label: "NETWORK CLUB / ETKİNLİKLER",
    title: "Bir sonraki buluşmada yerini al.",
    description: "Yeni insanlarla tanış, fikirlerini paylaş ve topluluğumuzun etkinliklerini keşfet.",
  },
  jobs: {
    label: "NETWORK CLUB / KARİYER",
    title: "Geleceğine yön verecek fırsatlar.",
    description: "İş, staj ve kariyer fırsatlarını keşfet. Yeni deneyimlere ilk adımını at.",
  },
  universities: {
    label: "NETWORK CLUB / ÜNİVERSİTELER",
    title: "Üniversiteler arasında güçlü bağlantılar.",
    description: "Farklı üniversitelerden öğrencileri aynı toplulukta buluşturuyoruz.",
  },
  about: {
    label: "NETWORK CLUB / HAKKIMIZDA",
    title: "Bağlantılar kuruyor, birlikte gelişiyoruz.",
    description: "Network Club, üniversite öğrencilerini, fikirleri ve yeni fırsatları bir araya getiren bir topluluktur.",
  },
  contact: {
    label: "NETWORK CLUB / İLETİŞİM",
    title: "Birlikte konuşalım.",
    description: "Sorularını, önerilerini ve iş birliği fikirlerini bizimle paylaş.",
  },
  members: {
    label: "NETWORK CLUB / TOPLULUK",
    title: "Güçlü bir topluluğun parçası ol.",
    description: "Farklı alanlardan öğrencilerle tanış, deneyimlerini paylaş ve yeni bağlantılar kur.",
  },
};

function getText(value: unknown) {
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : "";
}

function formatDate(value: unknown) {
  const raw = getText(value);
  if (!raw) return "";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function PublicPage({ kind }: { kind: PageKind }) {
  const [items, setItems] = useState<Row[]>([]);
  const [loading, setLoading] = useState(
    kind === "events" || kind === "jobs" || kind === "universities"
  );
  const [error, setError] = useState("");

  useEffect(() => {
    if (kind !== "events" && kind !== "jobs" && kind !== "universities") {
      setLoading(false);
      return;
    }

    let active = true;

    async function load() {
      setLoading(true);
      setError("");

      const supabase = createClient();
      let result;

      if (kind === "events") {
        result = await supabase
          .from("events")
          .select("*")
          .eq("status", "published")
          .order("event_date", { ascending: true });
      } else if (kind === "jobs") {
        result = await supabase
          .from("jobs")
          .select("*")
          .eq("status", "published");
      } else {
        result = await supabase
          .from("universities")
          .select("*")
          .order("name", { ascending: true });
      }

      if (!active) return;

      if (result.error) {
        setError("İçerikler şu anda yüklenemedi. Lütfen daha sonra tekrar dene.");
        setItems([]);
      } else {
        setItems((result.data ?? []) as Row[]);
      }

      setLoading(false);
    }

    load();

    return () => {
      active = false;
    };
  }, [kind]);

  const config = configs[kind];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] text-[#14243d]">
      <section className="relative overflow-hidden border-b border-slate-100 bg-white">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-blue-100/70 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-cyan-100/60 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold tracking-wide text-blue-800">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            {config.label}
          </span>

          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-[-.045em] sm:text-5xl lg:text-7xl">
            {config.title}
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            {config.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/kayit"
              className="rounded-xl bg-[#142e4e] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Topluluğa katıl →
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
            >
              Ana sayfa
            </Link>
          </div>
        </div>
      </section>

      {(kind === "events" || kind === "jobs" || kind === "universities") && (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="mb-9">
            <p className="text-xs font-bold tracking-[.2em] text-blue-700">
              NETWORK CLUB / KEŞFET
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {kind === "events"
                ? "Yaklaşan etkinlikler"
                : kind === "jobs"
                  ? "Yayınlanan fırsatlar"
                  : "Üniversite ağımız"}
            </h2>
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-64 animate-pulse rounded-2xl bg-slate-200" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-100 bg-white p-8 text-center text-sm text-red-600">
              {error}
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <div className="text-4xl">✦</div>
              <h3 className="mt-4 text-xl font-bold">Henüz yayınlanmış içerik yok.</h3>
              <p className="mt-2 text-sm text-slate-500">
                Yeni içerikler yayınlandığında burada görüntülenecek.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => {
                const title = getText(
                  kind === "universities" ? item.name : item.title
                );
                const description = getText(item.description);
                const image = getText(
                  kind === "jobs"
                    ? item.logo_url
                    : kind === "universities"
                      ? item.logo_url
                      : item.image_url
                );
                const date = formatDate(
                  kind === "events" ? item.event_date : item.deadline
                );

                return (
                  <article
                    key={item.id}
                    className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
                  >
                    {image ? (
                      <div className="flex h-48 items-center justify-center overflow-hidden bg-slate-50">
                        <img
                          src={image}
                          alt={title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#142e4e] to-blue-700 text-4xl font-bold text-white">
                        {title.charAt(0) || "N"}
                      </div>
                    )}

                    <div className="p-6">
                      {kind === "events" && (
                        <p className="text-xs font-bold text-blue-700">
                          {date || getText(item.location)}
                        </p>
                      )}
                      {kind === "jobs" && (
                        <p className="text-xs font-bold text-blue-700">
                          {getText(item.company)}
                        </p>
                      )}
                      <h3 className="mt-3 text-xl font-bold leading-snug">
                        {title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                        {description}
                      </p>
                      {kind === "events" && getText(item.location) && (
                        <p className="mt-4 text-xs font-semibold text-slate-500">
                          Konum: {getText(item.location)}
                        </p>
                      )}
                      {kind === "jobs" && getText(item.application_url) && (
                        <a
                          href={getText(item.application_url)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex rounded-xl bg-[#142e4e] px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                        >
                          Başvuru bağlantısı →
                        </a>
                      )}
                      {kind === "universities" && getText(item.website_url) && (
                        <a
                          href={getText(item.website_url)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900"
                        >
                          Web sitesini ziyaret et →
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {kind === "about" && (
        <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-3">
          {[
            ["Bağlantı", "Farklı üniversitelerden öğrencileri ortak bir ağda buluşturuyoruz."],
            ["Gelişim", "Öğrenmeyi, deneyim paylaşımını ve kişisel gelişimi destekliyoruz."],
            ["İş birliği", "Yeni fikirlerin ve ortak projelerin hayata geçmesine alan açıyoruz."],
          ].map(([title, description]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-8">
              <div className="mb-6 h-1.5 w-12 rounded-full bg-blue-600" />
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
            </article>
          ))}
        </section>
      )}

      {kind === "members" && (
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 sm:p-12">
            <p className="text-xs font-bold tracking-[.2em] text-blue-700">BİRLİKTE DAHA GÜÇLÜ</p>
            <h2 className="mt-4 text-3xl font-semibold">Topluluğa katıl, bağlantılarını güçlendir.</h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-500">
              Network Club; farklı üniversitelerden öğrencilerin tanışabileceği,
              birlikte üretebileceği ve yeni fırsatları keşfedebileceği bir ortam sunar.
              Üyelerimizin kişisel bilgileri herkese açık şekilde paylaşılmaz.
            </p>
            <Link href="/kayit" className="mt-8 inline-flex rounded-xl bg-[#142e4e] px-6 py-4 text-sm font-bold text-white hover:bg-blue-700">
              Üyelik başvurusu yap →
            </Link>
          </div>
        </section>
      )}

      {kind === "contact" && (
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-[#142e4e] p-8 text-white sm:p-10">
              <p className="text-xs font-bold tracking-[.2em] text-cyan-200">BİZE ULAŞ</p>
              <h2 className="mt-5 text-3xl font-semibold">Fikrini bizimle paylaş.</h2>
              <p className="mt-5 text-sm leading-7 text-slate-300">
                Topluluğa katılmak, etkinliklerimiz hakkında bilgi almak veya
                iş birliği yapmak için kayıt sayfamızdan bize ulaşabilirsin.
              </p>
              <Link href="/kayit" className="mt-8 inline-flex rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#142e4e] hover:bg-cyan-100">
                İletişime geç →
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <h3 className="text-xl font-bold">Network Club</h3>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                Üniversiteler arasında bağlantılar kuran, genç yetenekleri ve
                yeni fikirleri buluşturan öğrenci topluluğu.
              </p>
              <Link href="/" className="mt-6 inline-flex text-sm font-bold text-blue-700">
                Ana sayfayı ziyaret et →
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="rounded-[26px] bg-[#142e4e] px-7 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Sen de Network Club topluluğuna katıl.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
            Yeni bağlantılar kurmak ve fırsatları keşfetmek için ilk adımını at.
          </p>
          <Link href="/kayit" className="mt-7 inline-flex rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#142e4e] hover:bg-cyan-100">
            Hemen katıl →
          </Link>
        </div>
      </section>
    </main>
  );
}
