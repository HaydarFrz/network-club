
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">

        <div className="lg:col-span-2">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142e4e] font-bold text-white">
              N
            </div>

            <div>
              <p className="font-bold">
                NETWORK<span className="text-blue-600">CLUB</span>
              </p>
              <p className="text-[9px] font-semibold tracking-[.2em] text-slate-400">
                STUDENT NETWORK
              </p>
            </div>
          </a>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
            Üniversiteler arasında bağlantılar kuran, genç yetenekleri
            ve yeni fikirleri buluşturan öğrenci topluluğu.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold">Keşfet</h3>
          <div className="mt-5 flex flex-col gap-3">
            <a href="/#topluluk" className="text-sm text-slate-500 hover:text-blue-700">Topluluk</a>
            <a href="/etkinlikler" className="text-sm text-slate-500 hover:text-blue-700">Etkinlikler</a>
            <a href="/firsatlar" className="text-sm text-slate-500 hover:text-blue-700">Fırsatlar</a>
            <a href="/haberler" className="text-sm text-slate-500 hover:text-blue-700">Haberler</a>
            <a href="/#yonetim" className="text-sm text-slate-500 hover:text-blue-700">Yönetim</a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold">Kariyer ve hesap</h3>
          <div className="mt-5 flex flex-col gap-3">
            <a href="/ilanlar" className="text-sm text-slate-500 hover:text-blue-700">İş ve staj ilanları</a>
            <a href="/giris" className="text-sm text-slate-500 hover:text-blue-700">Giriş yap</a>
            <a href="/kayit" className="text-sm text-slate-500 hover:text-blue-700">Kayıt ol</a>
            <a href="/iletisim" className="text-sm text-slate-500 hover:text-blue-700">İletişim</a>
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
