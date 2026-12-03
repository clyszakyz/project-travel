import { Heart, MapPin, Star, Wifi } from "lucide-react";
import { useState } from "react";
import formatCurrency from "../utils/formatCurrency";

export default function HotelCard({ hotel, onDetail }) {
  const [favorite, setFavorite] = useState(false);
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden">
        <img src={hotel.image} alt={hotel.name} className="h-full w-full object-cover transition duration-500 hover:scale-105"/>
        <span className="absolute left-3 top-3 rounded-md bg-orange-500 px-3 py-1.5 text-[9px] font-extrabold text-white">{hotel.badge}</span>
        <button onClick={() => setFavorite(!favorite)} aria-label="Simpan favorit" className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-500 shadow hover:text-rose-500"><Heart size={15} fill={favorite ? "currentColor" : "none"} className={favorite ? "text-rose-500" : ""}/></button>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center gap-1 text-amber-400"><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/></div>
        <h3 className="min-h-10 text-sm font-extrabold leading-5 text-slate-900">{hotel.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-500"><MapPin size={12}/>{hotel.area}</p>
        <div className="mt-3 flex flex-wrap gap-2">{hotel.facilities.slice(0, 3).map((item) => <span key={item} className="flex items-center gap-1 text-[9px] text-slate-500"><Wifi size={10}/>{item}</span>)}</div>
        <div className="mt-4 flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
          <div><span className="rounded bg-blue-900 px-2 py-1 text-[10px] font-bold text-white">{hotel.rating}</span><p className="mt-1 text-[9px] text-slate-500">{hotel.ratingText}</p></div>
          <div className="text-right"><p className="text-sm font-black text-slate-900">{formatCurrency(hotel.price)}</p><p className="text-[9px] text-slate-400">per malam</p></div>
        </div>
        <button onClick={() => onDetail(hotel)} className="mt-4 w-full rounded-lg border border-blue-200 py-2.5 text-xs font-bold text-blue-900 transition hover:bg-blue-900 hover:text-white">Lihat Detail</button>
      </div>
    </article>
  );
}
