import { SlidersHorizontal } from "lucide-react";
import HotelCard from "./HotelCard";
import SectionTitle from "./SectionTitle";

export default function HotelList({ hotels, city, sort, setSort, rating, setRating, onDetail }) {
  return (
    <section id="hotel" className="bg-slate-50 px-5 py-14 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Pilihan untuk Anda" title={city ? `Hotel pilihan: ${city}` : "Rekomendasi penginapan"} description="Akomodasi pilihan dengan ulasan dan harga terbaik."/>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3">
          <p className="text-xs font-bold text-slate-700">{hotels.length} penginapan ditemukan</p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <label className="flex items-center gap-2"><SlidersHorizontal size={13}/> Rating <select value={rating} onChange={(e) => setRating(e.target.value)} className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none"><option value="all">Semua</option><option value="9">9 ke atas</option><option value="8">8 ke atas</option></select></label>
            <label className="flex items-center gap-2">
                Urutkan: <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none">
                    <option value="recommended">Rekomendasi</option><option value="low">Harga terendah</option>
                    <option value="high">Harga tertinggi</option><option value="rating">Rating tertinggi</option></select></label>
          </div>
        </div>
        {hotels.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{hotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} onDetail={onDetail}/>)}</div> : <div className="rounded-2xl bg-white px-6 py-16 text-center"><p className="text-lg font-bold text-slate-800">Hotel tidak ditemukan</p><p className="mt-2 text-sm text-slate-500">Coba ubah kata pencarian atau pilih destinasi lainnya.</p></div>}
      </div>
    </section>
  );
}
 