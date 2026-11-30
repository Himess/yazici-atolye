"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Rail, Tile } from "@/components/home/storefront";
import { CollectionWallpaper } from "@/components/home/collection-wallpaper";
import { WorkshopSections } from "@/components/home/workshop-sections";
import { Product } from "@/lib/products";

type ApiProduct = Omit<Product, "images"> & {
  slug?: string;
  createdAt?: string;
  isActive?: boolean;
  images: string[] | string;
};
type Slide = {
  image: string;
  mobileImage?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonUrl?: string;
};
type Content = Record<string, Record<string, string>>;
function mapProduct(p: ApiProduct): Product {
  let raw: unknown = p.images;
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      raw = [raw];
    }
  }
  const images = Array.isArray(raw)
    ? raw.filter((item): item is string => typeof item === "string")
    : [];
  return {
    ...p,
    images,
    hoverImage: p.hoverImage || images[1],
    stones: Array.isArray(p.stones) ? p.stones : [],
    colorVariants: Array.isArray(p.colorVariants) ? p.colorVariants : [],
    defaultColor: p.defaultColor || "gold",
  };
}
export default function Home() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [rings, setRings] = useState<Product[]>([]);
  const [bands, setBands] = useState<Product[]>([]);
  const [content, setContent] = useState<Content>({});
  const [slide, setSlide] = useState<Slide | null>(null);
  useEffect(() => {
    Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/products?homepageRing=true").then((r) => r.json()),
      fetch("/api/products?homepageAlyans=true").then((r) => r.json()),
      fetch("/api/content?page=anasayfa").then((r) => r.json()),
      fetch("/api/slides").then((r) => r.json()),
    ])
      .then(([a, r, b, c, s]) => {
        setProducts(Array.isArray(a) ? a : []);
        setRings((Array.isArray(r) ? r : []).map(mapProduct));
        setBands((Array.isArray(b) ? b : []).map(mapProduct));
        setContent(c || {});
        setSlide(Array.isArray(s) && s.length ? s[0] : null);
      })
      .catch(console.error);
  }, []);
  const find = (slug: string) => products.find((p) => p.slug === slug);
  const image = (slug: string, index = 1) => {
    const p = find(slug);
    const a = typeof p?.images === "string" ? [] : p?.images || [];
    return a[index] || a[0];
  };
  const isBand = (p: ApiProduct) =>
    /alyans/i.test(p.name) || /alyans/i.test(p.categoryLabel || "");
  const newer = [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime(),
    )
    .slice(0, 12)
    .map(mapProduct);
  const cats = [
    {
      key: "kategori_1",
      slug: "rohan-yuzuk",
      count: products.filter((p) => p.category === "yuzuk" && !isBand(p))
        .length,
      title: "Yüzükler",
      subtitle: "{adet} model · tektaş, beştaş, su yolu",
      url: "/urunler?kategori=yuzuk",
    },
    {
      key: "kategori_2",
      slug: "dorika-necklace-",
      cover: "/images/kategori-kolyeler.webp",
      count: products.filter((p) => p.category === "kolye").length,
      title: "Kolyeler",
      subtitle: "{adet} model · ince zincirde tek taş",
      url: "/urunler?kategori=kolye",
    },
    {
      key: "kategori_3",
      slug: "platin-alyans",
      cover: "/images/kategori-alyanslar.webp",
      count: products.filter(isBand).length,
      title: "Alyanslar",
      subtitle: "{adet} model · kadın ve erkek",
      url: "/#alyans",
    },
    {
      key: "kategori_4",
      slug: "kupe-3",
      count: products.filter(
        (p) => p.category === "kupe" || p.category === "bileklik",
      ).length,
      title: "Küpeler & Bileklikler",
      subtitle: "{adet} model",
      url: "/urunler?kategori=kupe",
    },
  ];
  const hero = slide || {
    image: "/images/hero.png",
    title: "Her Gün İçin / Pırlanta ve Altın Takılar",
    subtitle:
      "Atölyemizde tek tek işlenen tektaşlar, alyanslar ve ince zincirler.",
    buttonText: "Koleksiyonu keşfet",
    buttonUrl: "#yeni",
  };
  const heroTitle = hero.title || "";
  return (
    <div>
      <section className="relative bg-[#3a2f26] text-white">
        <picture>
          {hero.mobileImage && (
            <source media="(max-width:700px)" srcSet={hero.mobileImage} />
          )}
          <img
            src={hero.image}
            alt=""
            className="h-[clamp(560px,52vw,820px)] w-full object-cover object-[50%_28%]"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/40" />
        <div className="absolute inset-0 grid place-items-center overflow-hidden px-5 pt-32 text-center">
          <div className="grid w-full min-w-0 max-w-4xl justify-items-center gap-5">
            <span className="text-[10px] uppercase tracking-[.18em] sm:text-xs sm:tracking-[.24em]">Pırlanta ve altın · El yapımı</span>
            <h1 className="w-full font-serif text-[32px] leading-[1.08] text-white sm:text-[clamp(40px,5vw,72px)]">
              {heroTitle.split(" / ").map((x, i) => (
                <span key={x}>
                  {i > 0 && <br />}
                  {x}
                </span>
              ))}
            </h1>
            <p className="text-base tracking-[.06em]">{hero.subtitle}</p>
            <Link
              href={hero.buttonUrl || "#yeni"}
              className="favian-pill hover:bg-white hover:text-[var(--ink)]"
            >
              {hero.buttonText || "Koleksiyonu keşfet"}
            </Link>
          </div>
        </div>
      </section>
      <Rail
        id="yeni"
        title="Yeni Gelenler"
        products={newer}
        tag="Yeni"
        href="/urunler?siralama=yeni"
      />
      <section className="grid grid-cols-1 gap-1 md:grid-cols-2">
        {cats.map((c) => (
          <Tile
            key={c.key}
            data={{
              title: c.title,
              subtitle: c.subtitle,
              buttonUrl: c.url,
              buttonText: "Şimdi incele",
              ...content[c.key],
            }}
            fallbackImage={c.cover || image(c.slug)}
            count={c.count}
          />
        ))}
      </section>
      <CollectionWallpaper image={content.sticky?.image} />
      <div className="bg-[var(--shell)]">
        <Rail
          title="Yüzükler"
          products={rings}
          href="/urunler?kategori=yuzuk"
        />
      </div>
      <Rail
        id="alyans"
        title="Alyanslar"
        products={bands}
        href="/urunler?tip=alyans"
      />
      <WorkshopSections content={content} />
    </div>
  );
}
