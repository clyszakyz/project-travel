import { CalendarDays, MapPin, Users, Search } from "lucide-react";

export default function SearchPanel({ search, setSearch, onSearch }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSearch(); }} className="relative z-10 mx-auto -mt-7 grid max-w-6xl gap-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl shadow-slate-900/10 md:grid-cols-[1.4fr_1fr_1fr_1.1fr_auto] md:items-end md:p-4">
      <label className="flex min-w-0 flex-col gap-2 rounded-xl px-3 py-2">
        <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wide text-slate-500"><MapPin size={13}/> Destinasi / nama hotel</span>
        <input value={search.destination} onChange={(e) => setSearch({...search, destination: e.target.value})} placeholder="Bali, Indonesia" className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:font-normal"/>
      </label>
      <label className="flex flex-col gap-2 rounded-xl px-3 py-2">
        <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wide text-slate-500"><CalendarDays size={13}/> Check-in</span>
        <input type="date" 
        value={search.checkIn} onChange={(e) => setSearch({...search, checkIn: e.target.value})} className="w-full bg-transparent text-xs text-slate-700 outline-none"/>
      </label>
      <label className="flex flex-col gap-2 rounded-xl px-3 py-2">
        <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wide text-slate-500"><CalendarDays size={13}/> Check-out</span>
        <input type="date" value={search.checkOut} onChange={(e) => setSearch({...search, checkOut: e.target.value})} className="w-full bg-transparent text-xs text-slate-700 outline-none"/>
      </label>
      <label className="flex flex-col gap-2 rounded-xl px-3 py-2">
        <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wide text-slate-500"><Users size={13}/> Tamu & kamar</span>
        <select value={search.guests} onChange={(e) => setSearch({...search, guests: e.target.value})} className="w-full bg-transparent text-xs text-slate-700 outline-none"><option>2 Dewasa, 1 Kamar</option><option>1 Dewasa, 1 Kamar</option><option>3 Dewasa, 1 Kamar</option><option>4 Dewasa, 2 Kamar</option></select>
      </label>
      <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"><Search size={16}/> Cari</button>
    </form>
  );
}
