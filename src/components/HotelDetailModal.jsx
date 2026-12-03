import { MapPin, Star, Wifi, X } from "lucide-react";
import formatCurrency from "../utils/formatCurrency";

export default function HotelDetailModal({ hotel, onClose }) {
  if (!hotel) return null;
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="my-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative h-64"><img src={hotel.image} alt={hotel.name} className="h-full w-full object-cover"/><button onClick={onClose} aria-label="Tutup" className="absolute right-4 top-4 rounded-full bg-white p-2 text-slate-800 shadow"><X size={19}/></button></div>
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500"><span className="rounded bg-blue-900 px-2 py-1 text-white">{hotel.rating}</span><Star size={14} className="fill-amber-400 text-amber-400"/>{hotel.ratingText} · {hotel.reviews} ulasan</div>
          <h2 className="mt-3 text-2xl font-black text-slate-900">{hotel.name}</h2>
          <p className="mt-2 flex items-center gap-1 text-sm text-slate-500"><MapPin size={15}/>{hotel.area}</p>
          <p className="mt-5 text-sm leading-6 text-slate-600">{hotel.description}</p>
          <h3 className="mt-5 font-extrabold text-slate-900">Fasilitas unggulan</h3>
          <div className="mt-3 flex flex-wrap gap-2">{hotel.facilities.map((item) => <span key={item} className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-900"><Wifi size={13}/>{item}</span>)}</div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5"><div><p className="text-xs text-slate-500">Harga mulai dari</p><p className="text-xl font-black text-slate-900">{formatCurrency(hotel.price)}</p><p className="text-[10px] text-slate-400">per malam · data simulasi</p></div><button onClick={() => alert("")} className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600">Pesan sekarang</button></div>
        </div>
      </div>
    </div>
  );
}
