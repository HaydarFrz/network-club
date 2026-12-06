
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
};

type Section = {
  id: string;
  label: string;
  icon: string;
  table: string;
  fields: Field[];
};

type RecordItem = Record<string, unknown> & { id: string };

const sections: Section[] = [
  {
    id: "news",
    label: "Haberler",
    icon: "▤",
    table: "news",
    fields: [
      { name: "title", label: "Haber başlığı", required: true },
      { name: "description", label: "Açıklama", type: "textarea" },
      { name: "category", label: "Kategori" },
      { name: "image_url", label: "Fotoğraf URL", type: "url" },
      { name: "status", label: "Durum", type: "status" },
    ],
  },
  {
    id: "events",
    label: "Etkinlikler",
    icon: "▦",
    table: "events",
    fields: [
      { name: "title", label: "Etkinlik adı", required: true },
      { name: "description", label: "Açıklama", type: "textarea" },
      { name: "image_url", label: "Fotoğraf URL", type: "url" },
      { name: "event_date", label: "Etkinlik tarihi", type: "datetime-local" },
      { name: "location", label: "Konum" },
      { name: "status", label: "Durum", type: "status" },
    ],
  },
  {
    id: "jobs",
    label: "İş ve Staj Fırsatları",
    icon: "▣",
    table: "jobs",
    fields: [
      { name: "title", label: "İlan başlığı", required: true },
      { name: "company", label: "Şirket" },
      { name: "description", label: "Açıklama", type: "textarea" },
      { name: "category", label: "Kategori" },
      { name: "logo_url", label: "Şirket logosu URL", type: "url" },
      { name: "application_url", label: "Başvuru bağlantısı", type: "url" },
      { name: "deadline", label: "Son başvuru tarihi", type: "date" },
      { name: "status", label: "Durum", type: "status" },
    ],
  },
  {
    id: "team_members",
    label: "Yönetim Ekibi",
    icon: "♙",
    table: "team_members",
    fields: [
      { name: "full_name", label: "Ad soyad", required: true },
      { name: "position", label: "Görev / Pozisyon" },
      { name: "description", label: "Açıklama", type: "textarea" },
      { name: "image_url", label: "Fotoğraf URL", type: "url" },
      { name: "sort_order", label: "Sıralama", type: "number" },
    ],
  },
  {
    id: "universities",
    label: "Üniversiteler",
    icon: "⌂",
    table: "universities",
    fields: [
      { name: "name", label: "Üniversite adı", required: true },
      { name: "description", label: "Açıklama", type: "textarea" },
      { name: "logo_url", label: "Logo URL", type: "url" },
      { name: "website_url", label: "Web sitesi", type: "url" },
    ],
  },
  {
    id: "members",
    label: "Üyeler",
    icon: "♧",
    table: "members",
    fields: [
      { name: "full_name", label: "Ad soyad", required: true },
      { name: "email", label: "E-posta", type: "email" },
      { name: "university", label: "Üniversite" },
      { name: "status", label: "Üyelik durumu", type: "member-status" },
    ],
  },
  {
    id: "site_content",
    label: "Site İçerikleri",
    icon: "▧",
    table: "site_content",
    fields: [
      { name: "section_key", label: "Bölüm anahtarı", required: true },
      { name: "title", label: "Başlık" },
      { name: "description", label: "Açıklama", type: "textarea" },
      { name: "image_url", label: "Fotoğraf URL", type: "url" },
    ],
  },
  {
    id: "partnerships",
    label: "İş Birlikleri",
    icon: "⇄",
    table: "partnerships",
    fields: [
      { name: "university_id", label: "Üniversite ID", required: true },
      { name: "title", label: "İş birliği başlığı", required: true },
      { name: "description", label: "Açıklama", type: "textarea" },
    ],
  },
];

const menu = [
  { id: "overview", label: "Genel Bakış", icon: "◫" },
  ...sections,
];

const emptyForm = (section: Section) =>
  Object.fromEntries(section.fields.map((field) => [field.name, ""]));

export default function AdminPage() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [active, setActive] = useState("overview");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [records, setRecords] = useState<RecordItem[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loadingData, setLoadingData] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const current = useMemo(
    () => menu.find((item) => item.id === active),
    [active]
  );

  const currentSection = sections.find((item) => item.id === active);

  useEffect(() => {
    let mounted = true;

    async function checkAccess() {
      try {
        const { data: { user }, error } = await supabase.auth.getUser();

        if (error || !user) {
          router.replace("/admin/login");
          return;
        }

        const { data: profile, error: profileError } = await supabase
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
        console.error("Yetki kontrolü:", error);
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

  const loadSection = useCallback(async (section: Section) => {
    setLoadingData(true);
    setMessage("");

    const { data, error } = await supabase
      .from(section.table)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Veriler yüklenemedi: " + error.message);
      setRecords([]);
    } else {
      setRecords((data || []) as RecordItem[]);
    }

    setLoadingData(false);
  }, [supabase]);

  const loadCounts = useCallback(async () => {
    const results = await Promise.all(
      sections.map(async (section) => {
        const { count, error } = await supabase
          .from(section.table)
          .select("*", { count: "exact", head: true });

        if (error) {
          console.error(section.table, error.message);
        }

        return [section.id, count || 0] as const;
      })
    );

    setCounts(Object.fromEntries(results));
  }, [supabase]);

  useEffect(() => {
    if (!authorized) return;

    if (active === "overview") {
      loadCounts();
    } else if (currentSection) {
      loadSection(currentSection);
    }
  }, [authorized, active, currentSection, loadCounts, loadSection]);

  function openNewForm() {
    if (!currentSection) return;
    setForm(emptyForm(currentSection));
    setEditing(null);
    setFormOpen(true);
    setMessage("");
  }

  function openEditForm(item: RecordItem) {
    if (!currentSection) return;

    const values = emptyForm(currentSection);

    for (const field of currentSection.fields) {
      const value = item[field.name];
      values[field.name] =
        value === null || value === undefined ? "" : String(value);

      if (field.type === "datetime-local" && values[field.name]) {
        values[field.name] = values[field.name].slice(0, 16);
      }
    }

    setForm(values);
    setEditing(item.id);
    setFormOpen(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeForm() {
    setFormOpen(false);
    setEditing(null);
    setForm({});
  }

  async function saveRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!currentSection) return;

    setSaving(true);
    setMessage("");

    const payload: Record<string, string | number | null> = {};

    for (const field of currentSection.fields) {
      const value = form[field.name]?.trim() || "";

      if (field.required && !value) {
        setMessage(`${field.label} alanı zorunludur.`);
        setSaving(false);
        return;
      }

      if (field.type === "number") {
        payload[field.name] = value ? Number(value) : 0;
      } else if (field.type === "datetime-local" && value) {
        payload[field.name] = new Date(value).toISOString();
      } else {
        payload[field.name] = value || null;
      }
    }

    const result = editing
      ? await supabase
          .from(currentSection.table)
          .update(payload)
          .eq("id", editing)
      : await supabase
          .from(currentSection.table)
          .insert(payload);

    if (result.error) {
      setMessage("Kaydetme hatası: " + result.error.message);
    } else {
      setMessage(editing ? "Kayıt güncellendi." : "Yeni kayıt eklendi.");
      closeForm();
      await loadSection(currentSection);
      await loadCounts();
    }

    setSaving(false);
  }

  async function deleteRecord(id: string) {
    if (!currentSection) return;

    if (!window.confirm("Bu kaydı silmek istediğine emin misin?")) {
      return;
    }

    const { error } = await supabase
      .from(currentSection.table)
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Silme hatası: " + error.message);
    } else {
      setMessage("Kayıt silindi.");
      await loadSection(currentSection);
      await loadCounts();
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  const filteredRecords = records.filter((item) =>
    Object.values(item).some((value) =>
      String(value ?? "").toLocaleLowerCase("tr").includes(search.toLocaleLowerCase("tr"))
    )
  );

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

        <nav className="px-3 space-y-1 flex-1 overflow-y-auto">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActive(item.id);
                setMobileMenu(false);
                setMessage("");
                setSearch("");
                closeForm();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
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
            <p className="text-sm font-semibold">Yönetici</p>
            <p className="text-[10px] text-slate-500 truncate">{userEmail}</p>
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
              <p className="font-semibold text-sm mt-1">{current?.label}</p>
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
              {active === "overview" ? "Hoş geldin." : current?.label}
            </h1>
            <p className="text-slate-400 text-sm mt-3">
              Network Club platformunun yönetim paneli.
            </p>
          </div>

          {message && (
            <div className="mb-6 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-xl p-4 text-sm">
              {message}
            </div>
          )}

          {active === "overview" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActive(section.id)}
                  className="text-left bg-[#111b2d] border border-white/[0.07] rounded-2xl p-6 hover:border-blue-500/50 transition"
                >
                  <div className="flex justify-between mb-6">
                    <p className="text-sm text-slate-400">{section.label}</p>
                    <span className="text-blue-400 text-xl">{section.icon}</span>
                  </div>
                  <p className="text-3xl font-bold">
                    {counts[section.id] ?? "—"}
                  </p>
                  <p className="text-xs text-slate-500 mt-3">
                    Kayıtları yönet →
                  </p>
                </button>
              ))}
            </div>
          )}

          {currentSection && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">{currentSection.label}</h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Kayıt ekle, düzenle ve sil.
                  </p>
                </div>
                <button
                  onClick={openNewForm}
                  className="bg-blue-600 hover:bg-blue-500 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  + Yeni kayıt ekle
                </button>
              </div>

              {formOpen && (
                <form
                  onSubmit={saveRecord}
                  className="bg-[#111b2d] border border-white/[0.08] rounded-2xl p-6 md:p-8 space-y-5"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold">
                      {editing ? "Kaydı düzenle" : "Yeni kayıt oluştur"}
                    </h3>
                    <button type="button" onClick={closeForm} className="text-slate-400">
                      ✕
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {currentSection.fields.map((field) => (
                      <div
                        key={field.name}
                        className={field.type === "textarea" ? "md:col-span-2" : ""}
                      >
                        <label className="text-sm text-slate-300 block mb-2">
                          {field.label}{field.required ? " *" : ""}
                        </label>

                        {field.type === "textarea" ? (
                          <textarea
                            required={field.required}
                            value={form[field.name] || ""}
                            onChange={(e) =>
                              setForm({ ...form, [field.name]: e.target.value })
                            }
                            rows={4}
                            className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                          />
                        ) : field.type === "status" || field.type === "member-status" ? (
                          <select
                            required={field.required}
                            value={form[field.name] || (field.type === "member-status" ? "pending" : "draft")}
                            onChange={(e) =>
                              setForm({ ...form, [field.name]: e.target.value })
                            }
                            className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3"
                          >
                            {field.type === "member-status" ? (
                              <>
                                <option value="pending">Beklemede</option>
                                <option value="approved">Onaylandı</option>
                                <option value="rejected">Reddedildi</option>
                              </>
                            ) : (
                              <>
                                <option value="draft">Taslak</option>
                                <option value="published">Yayınlandı</option>
                              </>
                            )}
                          </select>
                        ) : (
                          <input
                            required={field.required}
                            type={field.type || "text"}
                            value={form[field.name] || ""}
                            onChange={(e) =>
                              setForm({ ...form, [field.name]: e.target.value })
                            }
                            className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      disabled={saving}
                      className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl px-6 py-3 text-sm font-semibold"
                    >
                      {saving ? "Kaydediliyor..." : "Kaydet"}
                    </button>
                    <button
                      type="button"
                      onClick={closeForm}
                      className="bg-white/5 hover:bg-white/10 rounded-xl px-6 py-3 text-sm"
                    >
                      İptal
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-5">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Kayıtlar içinde ara..."
                  className="w-full bg-[#080d19] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                />
              </div>

              {loadingData ? (
                <p className="text-center text-slate-400 py-10">Veriler yükleniyor...</p>
              ) : filteredRecords.length === 0 ? (
                <div className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-10 text-center">
                  <p className="text-3xl mb-4">{currentSection.icon}</p>
                  <h3 className="font-bold">Henüz kayıt bulunmuyor</h3>
                  <p className="text-sm text-slate-500 mt-2">
                    İlk kaydını ekleyerek başlayabilirsin.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredRecords.map((item) => {
                    const titleField =
                      currentSection.fields.find((field) =>
                        ["title", "full_name", "name"].includes(field.name)
                      )?.name || currentSection.fields[0].name;

                    const title = String(item[titleField] ?? "İsimsiz kayıt");
                    const subtitle = String(
                      item.description ?? item.email ?? item.company ?? item.position ?? ""
                    );

                    return (
                      <div
                        key={item.id}
                        className="bg-[#111b2d] border border-white/[0.07] rounded-2xl p-5 flex flex-col sm:flex-row gap-4 sm:items-center"
                      >
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold">{title}</h3>
                          {subtitle && (
                            <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                              {subtitle}
                            </p>
                          )}
                          <div className="flex flex-wrap gap-2 mt-3">
                            {item.status != null && (
                              <span className="text-xs px-2 py-1 rounded-md bg-blue-500/10 text-blue-300">
                                {String(item.status)}
                              </span>
                            )}
                            {item.category != null && (
                              <span className="text-xs text-slate-500">
                                {String(item.category)}
                              </span>
                            )}
                            {item.created_at != null && (
                              <span className="text-xs text-slate-500">
                                {new Date(String(item.created_at)).toLocaleDateString("tr-TR")}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <button
                            onClick={() => openEditForm(item)}
                            className="text-sm text-blue-400 hover:text-blue-300"
                          >
                            ✎ Düzenle
                          </button>
                          <button
                            onClick={() => deleteRecord(item.id)}
                            className="text-sm text-red-400 hover:text-red-300"
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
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
