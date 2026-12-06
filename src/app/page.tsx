	
"use client";


import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

type NewsItem = {
  id: string;
  category: string;
  date: string;
  title: string;
  description: string;
  image: string;
};

type TeamItem = {
  id: string;
  role: string;
  title: string;
  name: string;
  initials: string;
  description: string;
  color: string;
  image: string;
};

type JobItem = {
  id: string;
  type: string;
  company: string;
  title: string;
  location: string;
  detail: string;
  color: string;
};

type EventItem = {
  id: string;
  day: string;
  month: string;
  category: string;
  title: string;
  location: string;
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-bold tracking-[.2em] text-blue-700">
      {children}
    </span>
  );
}

function Arrow() {
  return (
    <span className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [team, setTeam] = useState<TeamItem[]>([]);
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    let active = true;

    async function loadHomeContent() {
      const supabase = createClient();

      const [newsResult, teamResult, jobsResult, eventsResult] =
        await Promise.all([
          supabase
            .from("news")
            .select("*")
            .eq("status", "published")
            .order("created_at", { ascending: false })
            .limit(3),

          supabase
            .from("team_members")
            .select("*")
            .order("sort_order", { ascending: true }),

          supabase
            .from("jobs")
            .select("*")
            .eq("status", "published")
            .order("created_at", { ascending: false })
            .limit(3),

          supabase
            .from("events")
            .select("*")
            .eq("status", "published")
            .order("event_date", { ascending: true })
            .limit(3),
        ]);

      if (!active) return;

      if (!newsResult.error) {
        setNews((newsResult.data ?? []).map((item) => ({
          id: item.id,
          category: item.category || "NETWORK CLUB",
          date: item.created_at
            ? new Date(item.created_at).toLocaleDateString("tr-TR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              }).toLocaleUpperCase("tr-TR")
            : "",
          title: item.title || "",
          description: item.description || "",
          image: item.image_url || "",
        })));
      }

      if (!teamResult.error) {
        setTeam((teamResult.data ?? []).map((person) => ({
          id: person.id,
          role: "NETWORK CLUB",
          title: person.position || "Yönetim Ekibi",
          name: person.full_name || "",
          initials: (person.full_name || "NC")
            .split(" ")
            .map((part: string) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
          description: person.description || "",
          color: "from-blue-600 to-indigo-800",
          image: person.image_url || "",
        })));
      }

      if (!jobsResult.error) {
        setJobs((jobsResult.data ?? []).map((job) => ({
          id: job.id,
          type: job.category || "FIRSAT",
          company: job.company || "Network Club",
          title: job.title || "",
          location: "Başvuru ve detaylar için incele",
          detail: job.description || "",
          color: "bg-blue-50 text-blue-700",
        })));
      }

      if (!eventsResult.error) {
        setEvents((eventsResult.data ?? []).map((event) => {
          const date = new Date(event.event_date);
          return {
            id: event.id,
            day: date.toLocaleDateString("tr-TR", { day: "2-digit" }),
            month: date.toLocaleDateString("tr-TR", { month: "short" }).toLocaleUpperCase("tr-TR"),
            category: "ETKİNLİK",
            title: event.title || "",
            location: event.location || "Detaylar için incele",
          };
        }));
      }
    }

    loadHomeContent();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] text-[#14243d]">

      {/* NAVİGASYON */}



      {/* ANA BANNER */}

      <section id="anasayfa" className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-100/70 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-cyan-100/60 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-28">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-800">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
              GELECEĞİN NETWORK TOPLULUĞU
            </div>

            <h1 className="mt-8 max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] text-[#14243d] sm:text-6xl lg:text-[72px]">
              Birlikte daha
              <span className="block bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
                güçlü bir gelecek.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
              Fikirlerin, yeteneklerin ve fırsatların buluştuğu yeni nesil
              öğrenci ağı. Üniversiteler arasında bağlantılar kur, kendini
              geliştir ve geleceğini birlikte şekillendir.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="/kayit"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#142e4e] px-6 py-4 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Topluluğa katıl <Arrow />
              </a>
              <a
                href="#topluluk"
                className="rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold transition hover:bg-blue-50"
              >
                Bizi tanı →
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-slate-100 pt-8">
              <div>
                <p className="text-2xl font-bold">Network</p>
                <p className="mt-1 text-xs text-slate-400">Yeni bağlantılar</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-2xl font-bold">Career</p>
                <p className="mt-1 text-xs text-slate-400">Yeni fırsatlar</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-2xl font-bold">Community</p>
                <p className="mt-1 text-xs text-slate-400">Ortak gelecek</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-blue-200/50 to-cyan-100/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-3 shadow-2xl">
              <div className="relative overflow-hidden rounded-[21px]">
                <img
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200"
                  alt="Üniversite öğrencileri"
                  className="h-[330px] w-full object-cover sm:h-[430px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10233e]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  <p className="text-xs font-bold tracking-[.2em] text-cyan-200">
                    NETWORK CLUB
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold">
                    Bağlantılarla büyü.
                  </h2>
                  <p className="mt-2 text-sm text-slate-200">
                    Fikirlerin buluştuğu yer.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-3 text-center">
                {["Keşfet", "Bağlan", "Geliş"].map((item, i) => (
                  <div key={item} className="rounded-xl bg-slate-50 p-3">
                    <p className="text-lg font-bold text-[#142e4e]">0{i + 1}</p>
                    <p className="mt-1 text-[10px] text-slate-500">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YÖNETİM EKİBİ */}

      <section id="yonetim" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Label>NETWORK CLUB / LEADERSHIP</Label>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Yönetim ekibimiz.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Ortak hedeflerimiz doğrultusunda topluluğumuza yön veren
              akademik danışmanımız ve yönetim ekibimiz.
            </p>
          </div>
          <span className="text-xs font-semibold tracking-wider text-slate-400">
            NETWORK CLUB LEADERSHIP
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {team.map((person, index) => (
            <article
              key={person.id}
              className="group rounded-[22px] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
            >
              {person.image ? (
                <img
                  src={person.image}
                  alt={person.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />
              ) : (
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${person.color} text-xl font-bold text-white shadow-lg`}>
                  {person.initials}
                </div>
              )}

              <p className="mt-6 text-[10px] font-bold tracking-[.17em] text-blue-700">
                {person.role}
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#14243d]">
                {person.name}
              </h3>

              <p className="mt-1 text-sm font-medium text-slate-500">
                {person.title}
              </p>

              <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-500">
                {person.description}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-wider text-slate-400">
                  NETWORK CLUB
                </span>
                <span className="text-blue-600 transition group-hover:translate-x-1">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HABERLER */}

      <section id="haberler" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Label>NETWORK CLUB / NEWSROOM</Label>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Gündemden haberin olsun.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
              Topluluğumuzdan gelişmeler, üniversite dünyasından haberler
              ve yeni fırsatlar.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {news.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000"}
                  alt={item.title}
                  className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-lg bg-white/95 px-3 py-2 text-[10px] font-bold tracking-wider text-blue-800">
                  {item.category}
                </span>
              </div>

              <div className="p-6">
                <p className="text-[10px] font-semibold tracking-wider text-slate-400">
                  {item.date}
                </p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#14243d] transition group-hover:text-blue-700">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
                <a
                  href="/haberler"
                  className="group mt-5 inline-flex items-center gap-2 text-xs font-bold text-blue-700"
                >
                  Devamını oku <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <a
            href="/haberler"
            className="group inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-[#142e4e] transition hover:border-blue-200 hover:bg-blue-50"
          >
            Tüm haberleri gör <Arrow />
          </a>
        </div>
      </section>

      {/* FIRSATLAR */}

      <section id="firsatlar" className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#0b1830] px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-20">

        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-blue-500/20 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-[80px]" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold tracking-[.18em] text-blue-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              NETWORK CLUB / CAREER
            </span>

            <h2 className="mt-7 max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Geleceğin için
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                yeni fırsatlar.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              Kendini geliştir, yeni insanlarla tanış ve kariyer yolculuğunda
              sana ilham verecek fırsatları keşfet.
            </p>

            <a
              href="/firsatlar"
              className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#10213c] transition hover:-translate-y-1 hover:bg-cyan-100"
            >
              Fırsatları keşfet <Arrow />
            </a>
          </div>

          <div className="career-float relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-blue-500/20 to-cyan-400/10 blur-2xl" />

            <div className="relative rounded-[26px] border border-white/15 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs text-slate-400">KARİYER YOLCULUĞU</p>
                  <p className="mt-1 text-lg font-semibold">Kendine yatırım yap.</p>
                </div>
                <div className="rounded-xl bg-cyan-300/10 p-3 text-cyan-300">↗</div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="text-2xl">✦</div>
                  <p className="mt-4 font-semibold">Gelişim</p>
                  <p className="mt-1 text-xs text-slate-400">Yeni beceriler kazan.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="text-2xl">⌘</div>
                  <p className="mt-4 font-semibold">Bağlantılar</p>
                  <p className="mt-1 text-xs text-slate-400">Yeni insanlarla tanış.</p>
                </div>
                <div className="col-span-2 rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-400/10 p-4">
                  <p className="text-xs text-cyan-200">BİR SONRAKİ ADIMIN</p>
                  <p className="mt-2 text-lg font-semibold">Potansiyelini keşfet.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* İŞ VE STAJ İLANLARI */}

      <section id="ilanlar" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Label>NETWORK CLUB / CAREER OPPORTUNITIES</Label>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Kariyerine ilk adımı at.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Staj ve iş fırsatlarını keşfet. Yeni deneyimler kazan,
              yeteneklerini geliştir ve profesyonel hayatına hazırlan.
            </p>
          </div>

          <a href="/ilanlar" className="group mb-1 inline-flex items-center gap-2 text-sm font-bold text-blue-700">
            Tüm ilanlar <Arrow />
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="group rounded-[22px] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-lg px-3 py-2 text-[10px] font-bold tracking-wider ${job.color}`}>
                  {job.type}
                </span>
                <span className="text-xl text-slate-300 transition group-hover:text-blue-600">↗</span>
              </div>

              <p className="mt-6 text-xs font-semibold text-slate-400">
                {job.company}
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#14243d] transition group-hover:text-blue-700">
                {job.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {job.detail}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="text-xs text-slate-500">
                  <span className="mr-1">⌖</span> {job.location}
                </span>
                <a href="/ilanlar" className="text-xs font-bold text-blue-700">
                  İncele →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-[#14243d]">
              Yeni bir fırsat mı arıyorsun?
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Kariyer yolculuğunda sana uygun ilanları keşfet.
            </p>
          </div>
          <a href="/ilanlar" className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700 sm:mt-0">
            İlanları keşfet <Arrow />
          </a>
        </div>
      </section>

      {/* ETKİNLİKLER */}

      <section id="etkinlikler" className="mx-auto mt-4 max-w-7xl overflow-hidden rounded-[28px] border border-slate-200 bg-[#f5f8fc] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">

        <div className="relative grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <Label>NETWORK CLUB / EVENTS</Label>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#14243d] sm:text-5xl">
              Bir sonraki buluşma
              <span className="block text-blue-700">seni bekliyor.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              Fikirlerin paylaşıldığı, yeni bağlantıların kurulduğu ve
              unutulmaz deneyimlerin yaşandığı etkinliklerde yerini al.
            </p>

            <a href="/etkinlikler" className="group mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#173b65]">
              Tüm etkinlikleri gör <Arrow />
            </a>
          </div>

          <div className="relative rounded-[26px] border border-slate-200/80 bg-white p-5 shadow-[0_20px_70px_-35px_rgba(20,45,80,.3)] sm:p-7">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-blue-50 px-3 py-2 text-[11px] font-bold tracking-wider text-blue-700">
                ETKİNLİK TAKVİMİ
              </span>
              <span className="text-xs text-slate-400">NETWORK CLUB</span>
            </div>

            <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#173b65] to-blue-600 text-white shadow-lg">
                <span className="text-4xl font-bold">18</span>
                <span className="mt-1 text-xs font-semibold tracking-widest">ARALIK</span>
              </div>

              <div className="flex-1">
                <p className="text-xs font-semibold tracking-wider text-blue-700">
                  NETWORK BULUŞMASI
                </p>
                <h3 className="mt-2 text-xl font-bold text-[#172b46]">
                  Yeni bağlantılar, yeni başlangıçlar.
                </h3>
                <p className="mt-3 text-sm text-slate-500">İstanbul · 14.00</p>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
              <span className="text-xs text-slate-400">Birlikte daha güçlüyüz.</span>
              <a href="/etkinlikler" className="rounded-xl bg-[#142c4c] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700">
                Detayları gör →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 border-t border-slate-200 pt-8 md:grid-cols-3">
          {events.map((event) => (
            <a
              href="/etkinlikler"
              key={event.id}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                  <span className="text-xl font-bold">{event.day}</span>
                  <span className="text-[9px] font-bold">{event.month}</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-blue-700">
                    {event.category}
                  </p>
                  <h3 className="mt-1 font-semibold text-[#14243d] group-hover:text-blue-700">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{event.location}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* TOPLULUK */}

      <section id="topluluk" className="relative isolate mx-auto mt-8 max-w-7xl overflow-hidden rounded-[28px] bg-[#eaf1f8] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">

        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-300/30 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-cyan-300/30 blur-[90px]" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_.9fr]">
          <div>
            <Label>NETWORK CLUB / COMMUNITY</Label>

            <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.13] tracking-tight text-[#142b43] sm:text-5xl lg:text-6xl">
              Üniversiteler arasında
              <span className="block text-blue-700">yeni bir köprü.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
              Farklı üniversitelerden öğrencileri aynı çatı altında
              buluşturuyor, ortak fikirlerle daha güçlü bir gelecek
              inşa ediyoruz.
            </p>

            <a href="/kayit" className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#142e4e] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700">
              Topluluğa katıl <Arrow />
            </a>
          </div>

          <div className="community-float relative rounded-[26px] border border-white/80 bg-white/70 p-6 shadow-[0_25px_70px_-35px_rgba(30,60,100,.25)] backdrop-blur-xl sm:p-8">

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-blue-800">
                BÜYÜYEN BİR AĞ
              </span>
              <span className="flex items-center gap-2 text-xs text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Aktif topluluk
              </span>
            </div>

            <div className="relative my-8 flex h-36 items-center justify-center">
              <div className="absolute h-32 w-32 rounded-full border border-dashed border-blue-300" />
              <div className="absolute h-24 w-24 rounded-full border border-blue-200" />
              <div className="absolute h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-xl" />
              <div className="absolute text-2xl font-bold text-white">N</div>
              <span className="absolute left-[12%] top-[18%] h-4 w-4 rounded-full border-4 border-white bg-blue-500 shadow-md" />
              <span className="absolute right-[13%] top-[22%] h-4 w-4 rounded-full border-4 border-white bg-cyan-500 shadow-md" />
              <span className="absolute bottom-[8%] left-[28%] h-4 w-4 rounded-full border-4 border-white bg-indigo-500 shadow-md" />
              <span className="absolute bottom-[10%] right-[25%] h-4 w-4 rounded-full border-4 border-white bg-sky-500 shadow-md" />
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-slate-200 pt-6 text-center">
              <div>
                <p className="text-2xl font-bold text-[#173b65]">12+</p>
                <p className="mt-1 text-[11px] text-slate-500">Üniversite</p>
              </div>
              <div className="border-x border-slate-200">
                <p className="text-2xl font-bold text-[#173b65]">500+</p>
                <p className="mt-1 text-[11px] text-slate-500">Öğrenci</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#173b65]">30+</p>
                <p className="mt-1 text-[11px] text-slate-500">Etkinlik</p>
              </div>
            </div>
            <p className="mt-5 text-center text-[10px] text-slate-400">
              Örnek gösterim değerleri
            </p>
          </div>
        </div>
      </section>

      {/* ALT ÇAĞRI */}

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-[28px] bg-[#142e4e] px-7 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-blue-400/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-[90px]" />

          <div className="relative mx-auto max-w-2xl">
            <Label>YOUR NETWORK STARTS HERE</Label>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Geleceğini birlikte şekillendirelim.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Yeni insanlarla tanışmak, fikirlerini paylaşmak ve fırsatları
              keşfetmek için Network Club ailesine katıl.
            </p>
            <a href="/kayit" className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#142e4e] transition hover:-translate-y-1 hover:bg-cyan-100">
              Hemen topluluğa katıl <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}


    </main>
  );
}

