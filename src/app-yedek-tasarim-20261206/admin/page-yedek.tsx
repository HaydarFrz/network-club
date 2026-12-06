
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type News = {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  image_url: string | null;
  status: string | null;
  created_at: string;
};

const menu = [
  { id: "overview", label: "Genel Bakış", icon: "◫" },
  { id: "news", label: "Haberler", icon: "▤" },
  { id: "events", label: "Etkinlikler", icon: "▦" },
  { id: "gallery", label: "Fotoğraf Galerisi", icon: "▧" },
  { id: "users", label: "Kullanıcılar", icon: "♙" },
  { id: "settings", label: "Ayarlar", icon: "⚙" },
];

export default function AdminPage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [active, setActive] = useState("overview");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [news, setNews] = useState<News[]>([]);
  const [newsLoading, setNewsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [editing, setEditing] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Duyuru");
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("draft");

  useEffect(() => {
    let mounted = true;

    async function checkAccess() {
      try {
        const { data: { user }, error } =
          await supabase.auth.getUser();

        if (error || !user) {
          router.replace("/admin/login");
          return;
        }

        const { data: profile, error: profileError } =
          await supabase
            .from("admin_profiles")
            .select("role")
            .eq("id", user.id)
            .maybeSingle();

        if (profileError) throw profileError;

        if (!profile || !["owner", "admin"].includes(profile.role)) {
          await supabase.auth.signOut();
          router.replace("/admin/login");
          return;
        }

        if (mounted) {
          setUserEmail(user.email || "");
          setAuthorized(true);
        }
      } catch (error) {
        console.error(error);
        router.replace("/admin/login");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    checkAccess();

    return () => {
      mounted = false;
    };
  }, [router, supabase]);

  async function loadNews() {
    setNewsLoading(true);

    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Haberler yüklenemedi: " + error.message);
    } else {
      setNews((data || []) as News[]);
    }

    setNewsLoading(false);
  }

  useEffect(() => {
    if (authorized && active === "news") {
      loadNews();
    }
  }, [authorized, active]);

  function resetForm() {
    setTitle("");
    setDescription("");
    setCategory("Duyuru");
    setImageUrl("");
    setStatus("draft");
    setEditing(null);
    setFormOpen(false);
    setMessage("");
  }

  function startEdit(item: News) {
    setEditing(item.id);
    setTitle(item.title);
    setDescription(item.description || "");
    setCategory(item.category || "Duyuru");
    setImageUrl(item.image_url || "");
    setStatus(item.status || "draft");
    setFormOpen(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveNews(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim()) {
      setMessage("Haber başlığı zorunludur.");
      return;
    }

    setSaving(true);
    setMessage("");

    const payload = {
      title: title.trim(),
      description: description.trim() || null,
      category,
      image_url: imageUrl.trim() || null,
      status,
    };

    const result = editing
      ? await supabase.from("news").update(payload).eq("id", editing)
      : await supabase.from("news").insert(payload);

    if (result.error) {
      setMessage("Kaydetme hatası: " + result.error.message);
    } else {
      setMessage(editing ? "Haber güncellendi." : "Haber eklendi.");
      resetForm();
      await loadNews();
    }

    setSaving(false);
  }

  async function deleteNews(id: string) {
    if (!window.confirm("Bu haberi silmek istediğine emin misin?")) return;

    const { error } = await supabase
      .from("news")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Silme hatası: " + error.message);
    } else {
      setMessage("Haber silindi.");
      await loadNews();
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  const current = menu.find((item) => item.id === active);

  const filteredNews = news.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080d19] flex items-center justify-center text-white">
        Yönetim sistemi hazırlanıyor...
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-[#080d19] text-white flex">

      {mobileMenu && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside className={`fixed md:sticky top-0 left-0 z-50 h-screen w-[260px] bg-[#0d1423] border-r border-white/[0.07] flex flex-col transition-transform duration-300 ${
        mobileMenu ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}>

        <div className="h-20 px-6 flex items-center gap-3 border-b border-white/[0.07]">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-lg">
            N
          </div>
          <div>
            <p className="font-black tracking-wide">NETWORK CLUB</p>
            <p className="text-[10px] text-slate-500 tracking-[2px]">
              ADMINISTRATION
            </p>
          </div>
        </div>

        <div className="px-5 pt-8 pb-3 text-[10px] font-bold tracking-[2px] text-slate-500">
          YÖNETİM MENÜSÜ
        </div>

        <nav className="px-3 space-y-1 flex-1">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActive(item.id);
                setMobileMenu(false);
                setMessage("");
              }}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition ${
                active === item.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span className="text-lg w-5">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/[0.07]">
          <div className="bg-white/[0.04] rounded-xl p-3">
            <p className="text-sm font-semibold">Haydar</p>
            <p className="text-[10px] text-slate-500 truncate">
              {userEmail}
            </p>
            <p className="text-[9px] text-blue-400 mt-2 font-bold">
              ADMINISTRATOR
            </p>
          </div>

          <button
            onClick={logout}
            className="w-full mt-3 text-left px-3 py-3 text-sm text-slate-400 hover:text-red-400"
          >
            ↪ Çıkış yap
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">

        <header className="h-20 border-b border-white/[0.07] flex items-center justify-between px-5 md:px-10 bg-[#0b1220]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="md:hidden text-xl p-2"
            >
              ☰
            </button>
            <div>
              <p className="text-xs text-slate-500">NETWORK CLUB / ADMIN</p>
              <p className="font-semibold text-sm mt-1">
                {current?.label}
              </p>
            </div>
          </div>
          <span className="text-xs text-slate-400 hidden sm:block">
            Yönetim merkezi
          </span>
        </header>

        <div className="p-5 md:p-10 max-w-[1400px] mx-auto">

          <div className="mb-9">
            <p className="text-blue-400 text-xs font-bold tracking-[2px] mb-3">
              YÖNETİM MERKEZİ
            </p>
            <h1 className="text-3xl md:text-4xl font-bold">
              {active === "overview" ? "Hoş geldin, Haydar." : current?.label}
            </h1>
            <p className="text-slate-400 text-sm mt-3">
              Network Club platformunun yönetim paneli.
            </p>
          </div>

          {active === "overview" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                { label: "Toplam Haber", value: news.length, icon: "▤" },
                { label: "Yayınlanan", value: news.filter(n => n.status === "published").length, icon: "✓" },
                { label: "Taslak", value: news.filter(n => n.status === "draft").length, icon: "◷" },
                { label: "Yönetici", value: "Aktif", icon: "♙" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-6">
                  <div className="flex justify-between mb-6">
                    <p className="text-sm text-slate-400">{stat.label}</p>
                    <span className="text-blue-400 text-xl">{stat.icon}</span>
                  </div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              ))}

              <div className="sm:col-span-2 xl:col-span-4 bg-[#111b2d] border border-white/[0.07] rounded-2xl p-7">
                <h2 className="text-xl font-bold">İçerik yönetimi</h2>
                <p className="text-sm text-slate-400 mt-2">
                  Haberlerini tek merkezden yönetebilirsin.
                </p>
                <button
                  onClick={() => setActive("news")}
                  className="mt-5 bg-blue-600 hover:bg-blue-500 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  Haberleri yönet →
                </button>
              </div>
            </div>
          )}

          {active === "news" && (
            <div className="space-y-6">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">Haber yönetimi</h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Haberlerini ekle, düzenle ve yayınla.
                  </p>
                </div>

                <button
                  onClick={() => {
                    resetForm();
                    setFormOpen(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-500 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  + Yeni haber ekle
                </button>
              </div>

              {message && (
                <div className="bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-xl p-4 text-sm">
                  {message}
                </div>
              )}

              {formOpen && (
                <form
                  onSubmit={saveNews}
                  className="bg-[#111b2d] border border-white/[0.08] rounded-2xl p-6 md:p-8 space-y-5"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold">
                      {editing ? "Haberi düzenle" : "Yeni haber oluştur"}
                    </h3>
                    <button type="button" onClick={resetForm} className="text-slate-400">
                      ✕
                    </button>
                  </div>

                  <div>
                    <label className="text-sm text-slate-300 block mb-2">
                      Haber başlığı *
                    </label>
                    <input
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Haber başlığını yaz..."
                      className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-slate-300 block mb-2">
                      Açıklama
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={5}
                      placeholder="Haber içeriğini yaz..."
                      className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 resize-y"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-300 block mb-2">
                        Kategori
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3"
                      >
                        <option>Duyuru</option>
                        <option>Etkinlik</option>
                        <option>Haber</option>
                        <option>İş Birliği</option>
                        <option>Teknoloji</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm text-slate-300 block mb-2">
                        Yayın durumu
                      </label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3"
                      >
                        <option value="draft">Taslak</option>
                        <option value="published">Yayınlandı</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-slate-300 block mb-2">
                      Fotoğraf URL
                    </label>
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                    />
                    <p className="text-xs text-slate-500 mt-2">
                      Şimdilik görsel bağlantısı girilebilir. Dosya yükleme sistemini sonraki adımda Storage'a bağlayacağız.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      disabled={saving}
                      className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl px-6 py-3 text-sm font-semibold"
                    >
                      {saving ? "Kaydediliyor..." : editing ? "Değişiklikleri kaydet" : "Haberi oluştur"}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="bg-white/5 hover:bg-white/10 rounded-xl px-6 py-3 text-sm"
                    >
                      İptal
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-5 flex flex-col sm:flex-row gap-3">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Haber ara..."
                  className="flex-1 bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                />

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 text-sm"
                >
                  <option value="all">Tüm haberler</option>
                  <option value="published">Yayınlananlar</option>
                  <option value="draft">Taslaklar</option>
                </select>
              </div>

              <div className="space-y-3">
                {newsLoading ? (
                  <p className="text-center text-slate-400 py-10">
                    Haberler yükleniyor...
                  </p>
                ) : filteredNews.length === 0 ? (
                  <div className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-10 text-center">
                    <p className="text-3xl mb-4">▤</p>
                    <h3 className="font-bold">Henüz haber bulunmuyor</h3>
                    <p className="text-sm text-slate-500 mt-2">
                      İlk haberini ekleyerek başlayabilirsin.
                    </p>
                  </div>
                ) : (
                  filteredNews.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-5 flex flex-col sm:flex-row gap-5"
                    >
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full sm:w-36 h-28 object-cover rounded-xl"
                        />
                      ) : (
                        <div className="w-full sm:w-36 h-28 bg-white/5 rounded-xl flex items-center justify-center text-3xl">
                          ▧
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span className="text-xs text-blue-400">
                            {item.category || "Genel"}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-md ${
                            item.status === "published"
                              ? "bg-green-500/10 text-green-400"
                              : "bg-amber-500/10 text-amber-400"
                          }`}>
                            {item.status === "published" ? "Yayınlandı" : "Taslak"}
                          </span>
                        </div>

                        <h3 className="font-bold text-lg">{item.title}</h3>
                        <p className="text-xs text-slate-500 mt-2">
                          {new Date(item.created_at).toLocaleDateString("tr-TR")}
                        </p>

                        <div className="flex flex-wrap gap-3 mt-4">
                          <button
                            onClick={() => startEdit(item)}
                            className="text-xs text-blue-400 hover:text-blue-300"
                          >
                            ✎ Düzenle
                          </button>
                          <button
                            onClick={() => deleteNews(item.id)}
                            className="text-xs text-red-400 hover:text-red-300"
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {active !== "overview" && active !== "news" && (
            <div className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-8">
              <h2 className="text-2xl font-bold">{current?.label}</h2>
              <p className="text-slate-400 text-sm mt-3">
                Bu bölüm sonraki geliştirme aşamasında hazırlanacak.
              </p>
            </div>
          )}

          <footer className="mt-12 border-t border-white/[0.07] pt-6 text-center text-xs text-slate-600">
            NETWORK CLUB · MANAGEMENT SYSTEM
          </footer>
        </div>
      </main>
    </div>
  );
}

