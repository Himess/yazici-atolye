import Link from "next/link";
import { Rail, Tile } from "./storefront";
import type { Product } from "@/lib/products";

type Content = Record<string, Record<string, string>>;
const defaults: Content = {
  degerler: {
    title: "Değerlerimiz, Vizyonumuz",
    p1: "Takıyı bir gün için değil, bir ömür için yapıyoruz.",
    p2: "Her parça atölyemizde **usta ellerde** şekilleniyor; tasarım, döküm, mıhlama ve cila aynı çatı altında.",
    p3: "Taşlarımızı tek tek seçiyoruz: **sertifikalı doğal taşlar**, **14 ayar altın**.",
    p4: "Sade çizgi, ince işçilik.\nHer gün takılsın diye.",
  },
  editoryal: {
    title: "Işığı Taşıyan, İnce Zincirler",
    p1: "Tek bir taş, ince bir zincir. Gün boyu takılsın diye hafif tasarladık; taşın ışığı ise akşama kadar sizinle.",
    buttonText: "Kolyeleri keşfet",
    buttonUrl: "/urunler?kategori=kolye",
  },
};

function rich(text: string) {
  return text.split(/(\*\*.*?\*\*)/g).map((x, i) =>
    x.startsWith("**") ? (
      <b key={i} className="font-normal border-b border-[var(--gold)]">
        {x.slice(2, -2)}
      </b>
    ) : (
      x.split("\n").map((s, j) => (
        <span key={`${i}-${j}`}>
          {j > 0 && <br />}
          {s}
        </span>
      ))
    ),
  );
}
// Yeni tasarımın ana sayfada şu an gösterilmeyen bölümleri.
export function EditorialSections({ content, image, others }: {
  content: Content;
  image: (slug: string, index?: number) => string | undefined;
  others: Product[];
}) {
  const vision = { ...defaults.degerler, ...content.degerler };
  const editorial = { ...defaults.editoryal, ...content.editoryal };
  const trust = (() => {
    try {
      return JSON.parse(content.guven?.items || "[]");
    } catch {
      return [];
    }
  })();
  const trustItems = trust.length
    ? trust
    : [
        {
          icon: "El yapımı",
          title: "Atölye üretimi",
          description:
            "Her parça kendi atölyemizde, ustalarımızın elinde üretilir.",
        },
        {
          icon: "Anti alerjik",
          title: "Hafif ve rahat",
          description: "Gün boyu rahat takılsın diye cilde dost malzemeler.",
        },
        {
          icon: "Sertifika",
          title: "Doğal taşlar",
          description: "Taşlarımız sertifikasıyla birlikte teslim edilir.",
        },
      ];
  return (
    <>
      <section className="pb-[clamp(56px,6vw,90px)] text-center">
        <div className="mx-auto grid w-full min-w-0 max-w-[900px] justify-items-center gap-5 overflow-hidden px-6">
          <span className="favian-cap">Favian · El yapımı mücevher</span>
          <h2 className="w-full font-serif text-[30px] sm:text-[clamp(34px,3.6vw,52px)]">
            {vision.title}
          </h2>
          {[vision.p1, vision.p2, vision.p3, vision.p4]
            .filter(Boolean)
            .map((x, i) => (
              <p key={i} className="m-0 w-full font-serif text-xl leading-relaxed">
                {rich(x)}
              </p>
            ))}
        </div>
      </section>
      <section className="grid bg-[var(--shell)] md:grid-cols-2">
        <img
          src={
            editorial.image || image("ruby-kalp-kolye-") || "/images/hero.png"
          }
          alt=""
          className="h-full min-h-[420px] max-h-[780px] w-full object-cover"
        />
        <div className="grid content-center gap-5 p-[clamp(40px,6vw,96px)]">
          <h2 className="font-serif text-[clamp(40px,5vw,76px)] leading-none">
            {editorial.title}
          </h2>
          <p className="max-w-[44ch] font-serif text-lg leading-relaxed">
            {editorial.p1}
          </p>
          <Link
            href={editorial.buttonUrl}
            className="favian-link justify-self-start"
          >
            {editorial.buttonText}
          </Link>
        </div>
      </section>
      <section className="bg-[#f3e9e1]">
        <div className="favian-wrap grid gap-10 py-16 text-center md:grid-cols-3">
          {trustItems
            .slice(0, 3)
            .map((x: { icon?: string; title: string; description: string }) => (
              <div key={x.title} className="grid justify-items-center gap-3">
                <span className="grid h-[76px] w-[76px] place-items-center rounded-full bg-[var(--gold)] px-2 text-[10px] uppercase tracking-[.12em] text-white">
                  {x.icon || x.title}
                </span>
                <h3 className="font-serif text-2xl">{x.title}</h3>
                <p className="text-sm text-[var(--muted-text)]">
                  {x.description}
                </p>
              </div>
            ))}
        </div>
      </section>
      <div className="bg-[var(--shell)]">
        <Rail
          title="Kolye, Küpe ve Bileklik"
          products={others}
          href="/urunler"
        />
      </div>
      <section className="grid gap-1 md:grid-cols-3">
        {[
          {
            key: "one_cikan_1",
            title: "Rohan Yüzük",
            image: image("rohan-yuzuk"),
            url: "/urun/rohan-yuzuk",
            button: "Yüzüğü incele",
          },
          {
            key: "one_cikan_2",
            title: "Platinium by Favian",
            image: image("platin-alyans", 0),
            url: "/urun/platin-alyans",
            button: "Haber ver",
            cap: "Yakında · Pt950",
          },
          {
            key: "one_cikan_3",
            title: "Özel Tasarım",
            image: "/images/atolye-usta-1.png",
            url: "/hakkimizda",
            button: "Bize yazın",
          },
        ].map((x) => (
          <Tile
            key={x.key}
            data={{
              title: x.title,
              image: x.image || "",
              buttonUrl: x.url,
              buttonText: x.button,
              cap: x.cap || "",
              ...content[x.key],
            }}
          />
        ))}
      </section>
    </>
  );
}
