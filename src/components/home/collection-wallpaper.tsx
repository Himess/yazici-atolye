import Image from "next/image";
import Link from "next/link";

export function CollectionWallpaper({ image }: { image?: string }) {
  const stickyImage = image || "/images/kuyumcu-1.jpeg";
  return (
    <div style={{ height: "200vh" }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {stickyImage.startsWith("http") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={stickyImage}
            alt="Favian Jewellery Koleksiyon"
            className="object-cover w-full h-full"
          />
        ) : (
          <Image
            src={stickyImage}
            alt="Favian Jewellery Koleksiyon"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        )}
        {/* CTA Butonu */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <Link
            href="/urunler?kategori=kolye"
            className="rounded-full bg-gold text-white px-10 py-4 text-sm md:text-base tracking-[0.2em] uppercase font-sans font-bold shadow-lg hover:bg-dark transition-colors md:translate-x-80 lg:translate-x-[28rem] xl:translate-x-[40rem]"
          >
            Koleksiyonları Keşfet
          </Link>
        </div>
        {/* Aşağı kaydırma oku */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-white/80 text-xs font-sans tracking-widest uppercase mb-2">Kaydır</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
