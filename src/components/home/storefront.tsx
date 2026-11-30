"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/products";

export function Rail({
  title,
  products,
  tag,
  id,
  href = "/urunler",
}: {
  title: string;
  products: Product[];
  tag?: string;
  id?: string;
  href?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  return (
    <section id={id} className="py-[clamp(56px,6vw,90px)]">
      <div className="favian-wrap">
        <div className="mb-7 flex items-end justify-between gap-5">
          <h2 className="font-serif text-[clamp(32px,3.4vw,50px)] leading-none">
            {title}
          </h2>
          <Link className="favian-link" href={href}>
            Tümünü gör
          </Link>
        </div>
        <div
          ref={ref}
          onScroll={() => {
            const e = ref.current;
            if (e)
              setStep(
                Math.round(
                  (e.scrollLeft / Math.max(1, e.scrollWidth - e.clientWidth)) *
                    3,
                ),
              );
          }}
          className="favian-rail"
        >
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              tag={tag || (p.featured ? "Çok satan" : undefined)}
            />
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <button
              aria-label={`${i + 1}. bölüm`}
              key={i}
              onClick={() => {
                const e = ref.current;
                if (e)
                  e.scrollTo({
                    left: ((e.scrollWidth - e.clientWidth) * i) / 3,
                    behavior: "smooth",
                  });
              }}
              className={`h-0.5 w-12 ${step === i ? "bg-[var(--ink)]" : "bg-[var(--line)]"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export function Tile({
  data,
  fallbackImage,
  count,
}: {
  data: Record<string, string>;
  fallbackImage?: string;
  count?: number;
}) {
  const subtitle = (data.subtitle || "").replace("{adet}", String(count || 0));
  return (
    <Link
      href={data.buttonUrl || "/urunler"}
      className="group relative overflow-hidden bg-[#3a2f26] text-white"
    >
      <img
        src={data.image || fallbackImage || "/images/hero.png"}
        alt=""
        className="aspect-[4/3.4] h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 grid justify-items-start gap-2 p-[clamp(20px,3vw,40px)]">
        <h3 className="font-serif text-[clamp(32px,3.4vw,48px)] leading-none text-white">
          {data.title}
        </h3>
        {subtitle && <p>{subtitle}</p>}
        <span className="favian-pill mt-1">
          {data.buttonText || "Şimdi incele"}
        </span>
      </div>
    </Link>
  );
}
