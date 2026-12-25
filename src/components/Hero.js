import Link from "next/link";
import Image from "next/image";
import { siteImages } from "@/data/images";

export default function Hero() {
  return (
    <section className="hero-v2" aria-labelledby="hero-title">
      <div className="container hero-v2__grid">
        <div className="hero-v2__content fade-in">
          <span className="hero-v2__rule" aria-hidden="true" />
          <h1 id="hero-title" className="hero-v2__title">
            Presso
          </h1>
          <p className="hero-v2__tagline">Premium coffee</p>
          <p className="hero-v2__subtitle">
            قهوة مختارة بعناية، ومكان هادي يستاهل تقعد فيه وقت أطول.
          </p>
          <div className="hero-v2__actions">
            <Link href="/menu" className="button button--primary">
              انظر المنيو
            </Link>
            <Link href="/about" className="button button--ghost">
              عن Presso
            </Link>
          </div>
        </div>

        <div className="media-frame media-frame--arch">
          <Image
            src={siteImages.hero.src}
            alt={siteImages.hero.alt}
            fill
            priority
            sizes="(max-width: 767px) 280px, 380px"
          />
        </div>
      </div>
    </section>
  );
}