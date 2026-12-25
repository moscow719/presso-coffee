import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";

export const metadata = {
  title: "من نحن",
  description: "تعرّف على Presso: فلسفتنا في الجودة والضيافة وتجربة الفنجان.",
};

export default function AboutPage() {
  const archImage = siteImages.about?.[0] || siteImages.hero;
  const bannerImage = siteImages.atmosphere?.[2] || siteImages.hero;

  return (
    <main>
      <section className="page-hero" aria-labelledby="about-title">
        <div className="container">
          <span className="section-eyebrow">OUR STORY</span>
          <h1 id="about-title" className="page-hero__title">
            من نحن
          </h1>
          <p className="page-hero__text">Presso، قهوة فاخرة وتجربة تستحق وقتك.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="philosophy-title">
        <div className="container hf-specials">
          <div className="hf-specials__arch">
            <Image
              src={archImage.src}
              alt={archImage.alt}
              fill
              priority
              sizes="(max-width: 991px) 100vw, 38vw"
            />
          </div>

          <div className="hf-specials__body narrow">
            <span className="section-eyebrow">فلسفتنا</span>
            <h2 id="philosophy-title" className="section__title">
              تفاصيل <span className="section__title-accent">تفرق</span>
            </h2>
            <p className="section__text">
              نؤمن أن القهوة الجيدة تبدأ من التفاصيل: اختيار المكونات بعناية،
              وتحضير كل مشروب بصبر، وتقديمه بطريقة تحترم وقت الزبون.
            </p>
            <p className="section__text" style={{ marginTop: "var(--space-4)" }}>
              في Presso، الضيافة جزء من المشروب نفسه. نريد أن يشعر كل زائر أنه
              في مكان مريح، يستحق أن يجلس فيه ويستمتع بلحظته.
            </p>
            <div style={{ marginTop: "var(--space-6)" }}>
              <Link href="/menu" className="button button--primary">
                استكشف المنيو ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="story-title">
        <div className="container narrow">
          <span className="section-eyebrow">قصتنا</span>
          <h2 id="story-title" className="section__title">
            معلومات <span className="section__title-accent">البداية</span>
          </h2>
          <p className="section__text">
            نكتب هنا قصة Presso الحقيقية، وتفاصيلها تُضاف بعد توفرها:
          </p>
          <ul className="story-list">
            <li>
              سنة التأسيس:{" "}
              <span className="placeholder">[سنة التأسيس — بانتظار المعلومات]</span>
            </li>
            <li>
              المؤسس:{" "}
              <span className="placeholder">[اسم المؤسس — بانتظار المعلومات]</span>
            </li>
            <li>
              الموقع:{" "}
              <span className="placeholder">[الموقع — بانتظار المعلومات]</span>
            </li>
          </ul>

          <div className="gallery">
            {siteImages.about.map((image) => (
              <div key={image.src} className="media-frame">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 767px) 50vw, 360px"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container narrow">
          <span className="section-eyebrow">قيمنا</span>
          <h2 id="values-title" className="section__title">
            ما <span className="section__title-accent">نهتم به</span>
          </h2>
          <ul className="story-list">
            <li>الجودة في كل خطوة، من المكونات إلى التقديم.</li>
            <li>ضيافة دافئة تحسّس الزائر إنه في بيته.</li>
            <li>مكان هادئ يستحق تقعد فيه بعيد عن زحمة اليوم.</li>
          </ul>

          <div className="hf-banner" style={{ marginTop: "var(--space-8)" }}>
            <Image
              src={bannerImage.src}
              alt={bannerImage.alt}
              fill
              sizes="100vw"
            />
            <div className="hf-banner__overlay" />
            <div className="hf-banner__content">
              <span className="hf-banner__eyebrow">VISIT PRESSO</span>
              <h3 className="hf-banner__title">مستنيين زيارتك.</h3>
              <p className="hf-banner__text">
                تواصل معنا لأي استفسار أو ترتيب زيارة.
              </p>
              <Link href="/contact" className="button button--primary">
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}