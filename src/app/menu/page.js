import Image from "next/image";
import Link from "next/link";
import { menuCategories } from "@/data/menu";
import { menuImages, siteImages } from "@/data/images";

export const metadata = {
  title: "المنيو",
  description:
    "منيو Presso: القهوة الساخنة والمشروبات الباردة والحلويات والوجبات الخفيفة.",
};

export default function MenuPage() {
  const bannerImage = siteImages.atmosphere?.[0] || siteImages.hero;

  return (
    <main>
      <section className="page-hero" aria-labelledby="menu-title">
        <div className="container">
          <span className="section-eyebrow">PRESSO MENU</span>
          <h1 id="menu-title" className="page-hero__title">
            المنيو
          </h1>
          <p className="page-hero__text">
            الأسعار هتتحدد قريباً، واختار من الأقسام التالية.
          </p>
        </div>
      </section>

      <nav className="category-nav" aria-label="أقسام المنيو">
        <div className="container">
          <ul className="chip-list">
            {menuCategories.map((category, index) => (
              <li key={category.id}>
                <a
                  href={`#${category.id}`}
                  className={index === 0 ? "chip is-active" : "chip"}
                >
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {menuCategories.map((category, categoryIndex) => (
        <section
          key={category.id}
          id={category.id}
          className={
            categoryIndex % 2 === 1
              ? "section section--deep menu-section"
              : "section menu-section"
          }
          aria-labelledby={`${category.id}-title`}
        >
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">قسم #{categoryIndex + 1}</span>
                <h2 id={`${category.id}-title`} className="section__title">
                  {category.title}
                </h2>
              </div>
              <Link href="/contact" className="text-link">
                استفسر عن الطلب ←
              </Link>
            </div>

            <ul className="menu-grid">
              {category.items.map((item, index) => {
                const image = item.image || menuImages[item.id];

                return (
                  <li key={item.id} className="menu-card">
                    {image?.src && (
                      <div className="menu-card__image">
                        <Image
                          src={image.src}
                          alt={image.alt || item.name}
                          fill
                          priority={category.id === "hot-coffee" && index === 0}
                          sizes="(max-width: 767px) 50vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="menu-card__header">
                      <h3 className="menu-card__name">{item.name}</h3>
                      <span className="menu-card__price">
                        <span aria-hidden="true">{item.price}</span>
                        <span className="sr-only">السعر لم يُحدد بعد</span>
                      </span>
                    </div>
                    <p className="menu-card__description">{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="section section--deep" aria-label="دعوة لزيارة Presso">
        <div className="container">
          <div className="hf-banner">
            <Image
              src={bannerImage.src}
              alt={bannerImage.alt}
              fill
              sizes="100vw"
            />
            <div className="hf-banner__overlay" />
            <div className="hf-banner__content">
              <span className="hf-banner__eyebrow">FRESHLY CRAFTED</span>
              <h2 className="hf-banner__title">اختار فنجانك المفضل.</h2>
              <p className="hf-banner__text">
                تحضير طازج وإضاءة هادية تناسب القعدة الطويلة.
              </p>
              <Link href="/about" className="button button--primary">
                تعرّف على قصتنا
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}