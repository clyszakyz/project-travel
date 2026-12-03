import SearchPanel from "./SearchPanel";

export default function Hero({ search, setSearch, onSearch }) {
  return (
    <section id="home" className="bg-white px-5 pb-10 pt-5 lg:px-8">
      <div className="relative mx-auto flex min-h-[330px] max-w-6xl items-center overflow-hidden rounded-[26px] bg-slate-900 px-7 py-12 sm:px-12">
        <img src="/assets/bali.jpg" 
        alt="Resort di tepi pantai" 
        className="absolute inset-0 h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/70 to-blue-950/20"/>
        <div className="relative max-w-xl text-white">
          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[10px] font-semibold backdrop-blur">Waktunya liburan, waktunya hemat</span>
          <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">Temukan tempat<br/>istirahat <span className="text-orange-400">terbaik.</span></h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/80">Jelajahi ribuan hotel dan penginapan pilihan untuk perjalanan yang lebih berkesan.</p>
          <div className="mt-5 flex flex-wrap gap-4 text-[10px] font-semibold text-white/90"><span>Harga transparan</span><span>✓ Bantuan 24/7</span><span>Promo setiap hari</span></div>
        </div>
      </div>
      <SearchPanel search={search} setSearch={setSearch} onSearch={onSearch}/>
    </section>
  );
}
