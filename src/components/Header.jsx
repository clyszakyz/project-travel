import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Hotel", "#hotel"], ["Destinasi", "#destinasi"], ["Promo", "#promo"], ["Pusat Bantuan", "#footer"]];
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6 lg:px-8">
        <a href="#home" 
        className="text-xl font-black tracking-tight text-blue-900">jelajah<span className="text-orange-500">.</span></a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="text-xs font-semibold text-slate-600 transition hover:text-orange-500">{label}</a>)}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="#footer" className="mr-2 text-xs font-semibold text-blue-900">Daftarkan properti</a>
          <button className="rounded-full border border-blue-900 px-5 py-2 text-xs font-bold text-blue-900 hover:bg-blue-50">Masuk</button>
          <button className="rounded-full bg-blue-800 px-5 py-2 text-xs font-bold text-white hover:bg-blue-900">Buat akun</button>
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-blue-900 md:hidden" aria-label="Buka menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="grid gap-1 border-t border-slate-100 bg-white px-5 py-3 md:hidden">{links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">{label}</a>)}</nav>}
    </header>
  );
}
 