import { Plane } from "lucide-react";

export default function Promo() {
  return (
    <section id="promo" className="bg-slate-50 px-5 pb-14 lg:px-8">
      <div className="relative mx-auto flex max-w-6xl items-center overflow-hidden rounded-3xl bg-orange-500 px-7 py-10 text-white sm:px-12">
        <div className="absolute -right-5 -top-24 h-80 w-80 rounded-full border-[28px] border-white/10"/>
        <div className="absolute right-20 top-16 h-56 w-56 rounded-full bg-orange-400/40"/>
        <div className="relative max-w-xl"><p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-orange-100">Penawaran terbatas</p>
        <h2 className="mt-2 text-3xl font-black leading-tight">Liburan lebih hemat,<br/>cerita lebih banyak.</h2>
        <p className="mt-3 text-xs leading-5 text-white/85">Nikmati promo pilihan untuk hotel favorit. Rencanakan perjalanan Anda mulai hari ini.</p><a href="#hotel" className="mt-5 inline-block rounded-lg bg-white px-5 py-3 text-xs font-bold text-orange-600 hover:bg-orange-50">Jelajahi promo</a></div>
        <Plane className="absolute bottom-8 right-12 hidden h-16 w-16 -rotate-12 text-white/50 sm:block"/>
      </div>
    </section>
  );
}