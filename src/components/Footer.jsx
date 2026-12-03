export default function Footer() {
  return (
    <footer id="footer" className="bg-blue-950 px-5 py-12 text-white lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-9 sm:grid-cols-2 lg:grid-cols-4">
        <div><h2 className="text-xl font-black">jelajah<span className="text-orange-400">.</span></h2><p className="mt-3 max-w-xs text-xs leading-6 text-blue-100/60">Tempat perjalanan untuk menemukan penginapan yang tepat, nyaman, dan sesuai anggaran.</p></div>
        <div><h3 className="text-sm font-extrabold">Jelajahi</h3><div className="mt-4 grid gap-3 text-xs text-blue-100/60"><a href="#hotel" className="hover:text-white">Hotel Indonesia</a><a href="#promo" className="hover:text-white">Promo hotel</a><a href="#destinasi" className="hover:text-white">Destinasi populer</a></div></div>
        <div><h3 className="text-sm font-extrabold">Bantuan</h3><div className="mt-4 grid gap-3 text-xs text-blue-100/60"><a href="#footer" className="hover:text-white">Pusat bantuan</a><a href="#footer" className="hover:text-white">Cara pemesanan</a><a href="#footer" className="hover:text-white">Kebijakan pembatalan</a></div></div>
        <div><h3 className="text-sm font-extrabold">Hubungi kami</h3><p className="mt-4 text-xs text-blue-100/60">Senin–Minggu, 24 jam</p><p className="mt-1 text-sm font-bold">0800-123-456</p></div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-5 text-center text-[10px] text-blue-100/40">© 2026 Jelajah. Demo Front End untuk pembelajaran.</div>
    </footer>
  );
}