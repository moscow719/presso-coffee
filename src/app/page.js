import Image from "next/image";
import Link from "next/link";
import { siteImages, menuImages } from "@/data/images";
import { menuCategories } from "@/data/menu";
import MobileAppView from "@/components/MobileAppView";

const pillars = [
  {
    title: "قهوة مختصة",
    icon: "☕",
    href: "/menu#hot-coffee",
  },
  {
    title: "تحميص متوازن",
    icon: "✦",
    href: "/about",
  },
  {
    title: "مشروبات باردة",
    icon: "🧊",
    href: "/menu#cold-drinks",
  },
  {
    title: "مكونات مختارة",
    icon: "🌿",
    href: "/menu",
  },
];

const specials = [
  {
    id: "espresso",
    name: "إسبريسو",
    note: "تحميص داكن متوازن",
    price: "—",
    image: menuImages.espresso,
  },
  {
    id: "cappuccino",
    name: "كابتشينو",
    note: "رغوة حليب ناعمة",
    price: "—",
    image: menuImages.cappuccino,
  },
  {
    id: "cold-brew",
    name: "كولد برو",
    note: "تخمير بارد ببطء",
    price: "—",
    image: menuImages["cold-brew"],
  },
  {
    id: "mocha",
    name: "موكا",
    note: "إسبريسو وشوكولاتة",
    price: "—",
    image: menuImages.mocha,
  },
];

export default function HomePage() {
  const experienceImage = siteImages.atmosphere?.[0] || siteImages.hero;
  const archImage = siteImages.atmosphere?.[1] || siteImages.hero;

  return (
    <main>
      <div className="mobile-only">
        <MobileAppView categories={menuCategories} images={menuImages} />
      </div>

      <div className="desktop-only">
        {/* 1. Editorial Hero */}
        <section className="hf-hero" aria-labelledby="hero-title">
          <div className="container">
            <div className="hf-hero__card">
              <div className="hf-hero__media" aria-hidden="true">
                <Image
                  src={siteImages.hero.src}
                  alt={siteImages.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 1200px"
                />
                <div className="hf-hero__overlay" />
              </div>

              <div className="hf-hero__inner fade-in">
                <span className="hf-hero__eyebrow">PRESSO • PREMIUM COFFEE</span>
                <h1 id="hero-title" className="hf-hero__title">
                  Presso
                  <span>قهوة فاخرة</span>
                </h1>
                <span className="hf-hero__rule" aria-hidden="true" />
                <p className="hf-hero__subtitle">
                  تحميص بعناية. لحظات هادئة. مكان يستاهل تقعد فيه وقت أطول.
                </p>
                <div className="hf-hero__actions">
                  <Link href="/menu" className="button button--primary">
                    استكشف المنيو ←
                  </Link>
                  <Link href="/about" className="button button--ghost">
                    قصتنا
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 4-Column Pillars Strip */}
        <section className="hf-pillars" aria-label="مميزات Presso">
          <div className="container">
            <ul className="hf-pillars__grid">
              {pillars.map((pillar) => (
                <li key={pillar.title} className="hf-pillars__item">
                  <Link href={pillar.href} className="hf-pillars__link">
                    <span className="hf-pillars__icon" aria-hidden="true">
                      {pillar.icon}
                    </span>
                    <span className="hf-pillars__label">{pillar.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Specials: Arch Image + Favorites Grid */}
        <section className="section" aria-labelledby="specials-title">
          <div className="container hf-specials">
            <div className="hf-specials__arch">
              <Image
                src={archImage.src}
                alt={archImage.alt}
                fill
                sizes="(max-width: 991px) 100vw, 38vw"
              />
            </div>

            <div className="hf-specials__body">
              <div className="section-head">
                <div>
                  <span className="section-eyebrow">اختياراتنا</span>
                  <h2 id="specials-title" className="section__title">
                    مفضلات <span className="section__title-accent">Presso</span>
                  </h2>
                </div>
                <Link href="/menu" className="text-link">
                  كل المنيو ←
                </Link>
              </div>

              <ul className="fav-grid hf-specials__grid">
                {specials.map((item) => (
                  <li key={item.id} className="fav-card">
                    <div className="fav-card__image">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 767px) 50vw, 240px"
                      />
                    </div>
                    <div className="fav-card__content">
                      <h3 className="fav-card__name">{item.name}</h3>
                      <p className="fav-card__note">{item.note}</p>
                      <div className="fav-card__footer">
                        <span className="fav-card__price">{item.price}</span>
                        <Link
                          href="/menu"
                          className="fav-card__btn"
                          aria-label={`تفاصيل ${item.name}`}
                        >
                          +
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Cafe Experience Banner */}
        <section className="section section--deep" aria-labelledby="experience-title">
          <div className="container">
            <div className="hf-banner">
              <Image
                src={experienceImage.src}
                alt={experienceImage.alt}
                fill
                sizes="(max-width: 767px) 100vw, 1200px"
              />
              <div className="hf-banner__overlay" />
              <div className="hf-banner__content">
                <span className="hf-banner__eyebrow">THE CAFÉ EXPERIENCE</span>
                <h2 id="experience-title" className="hf-banner__title">
                  فنجان أروق، أيام أحلى.
                </h2>
                <p className="hf-banner__text">
                  إضاءة دافئة وتفاصيل بسيطة تخلي كل زيارة مختلفة.
                </p>
                <Link href="/contact" className="button button--primary">
                  تواصل معنا
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}