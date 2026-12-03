import destinations from "../data/destinations";
import SectionTitle from "./SectionTitle";

export default function Destinations({ onSelect }) {
  return (
    <section id="destinasi" className="bg-slate-50 px-5 py-14 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Jelajahi Indonesia" title="Destinasi populer" description="Temukan tempat menarik untuk perjalanan berikutnya." action={<button onClick={() => onSelect("")} className="text-xs font-bold text-blue-800 hover:text-orange-500">Lihat semua-</button>}/>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {destinations.map((destination) => <button key={destination.id} onClick={() => onSelect(destination.name)} className="group relative h-44 overflow-hidden rounded-2xl text-left shadow-sm sm:h-52">
            <img src={destination.image} alt={destination.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110"/>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/10 to-transparent"/>
            {destination.tag && <span className="absolute right-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-[9px] font-bold text-white">{destination.tag}</span>}
            <div className="absolute bottom-4 left-4 text-white"><h3 className="text-lg font-extrabold">{destination.name}</h3><p className="text-[10px] text-white/80">{destination.count}</p></div>
          </button>)}
        </div>
      </div>
    </section>
  );
}
