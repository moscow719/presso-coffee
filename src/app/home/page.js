"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import Image from "next/image";
import {
  COFFEE_PRODUCTS,
  CURRENCY_CONFIG,
  useOrder,
} from "@/context/OrderContext";
import HomeHeader from "@/components/HomeHeader";
import CustomizeCoffeeModal from "@/components/CustomizeCoffeeModal";

const CATEGORIES = ["All", "classic", "iced", "indulgent"];
const emptySubscribe = () => () => {};

function formatPrice(product) {
  const raw = product?.price ?? product?.basePrice ?? 0;
  const numeric = Number(raw) * (CURRENCY_CONFIG?.rate ?? 1);
  if (CURRENCY_CONFIG?.code === "EGP") {
    return `${numeric.toFixed(0)} EGP`;
  }
  return `${CURRENCY_CONFIG?.symbol ?? "$"}${numeric.toFixed(2)}`;
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

function truncateWords(text = "", maxWords = 14) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text;
  return `${words.slice(0, maxWords).join(" ")}…`;
}

function getProductMetaLine(product) {
  const parts = [product?.origin, product?.roastLevel].filter(Boolean);
  if (parts.length > 0) return parts.join(" · ");
  return truncateWords(product?.description || "", 12);
}

function RevealSection({ children, className = "", labelledBy }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`co-reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  );
}

export default function HomePage() {
  const { favorites, toggleFavorite, addToCart, discountRate } = useOrder();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [justAddedId, setJustAddedId] = useState(null);
  const [customizingProduct, setCustomizingProduct] = useState(null);

  const favSet = useMemo(
    () => new Set(Array.isArray(favorites) ? favorites : []),
    [favorites]
  );

  const greeting = useSyncExternalStore(
    emptySubscribe,
    () => getTimeGreeting(),
    () => "Welcome"
  );

  const dayKey = useSyncExternalStore(
    emptySubscribe,
    () => Math.floor(Date.now() / 86400000),
    () => 0
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COFFEE_PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  const popularProducts = useMemo(() => {
    const sig = filteredProducts.filter((p) => p.signature);
    return (sig.length >= 2 ? sig : filteredProducts).slice(0, 2);
  }, [filteredProducts]);

  const signatureProducts = useMemo(() => {
    const excluded = new Set(popularProducts.map((p) => p.id));
    const base = filteredProducts.filter(
      (p) => p.signature && !excluded.has(p.id)
    );
    return (base.length > 0 ? base : filteredProducts.filter((p) => !excluded.has(p.id))).slice(0, 3);
  }, [filteredProducts, popularProducts]);

  const roastOfTheDay = useMemo(() => {
    const pool = COFFEE_PRODUCTS.filter((p) => p.featuredOfDay);
    const activePool = pool.length > 0 ? pool : COFFEE_PRODUCTS;
    if (!activePool.length) return null;
    return activePool[dayKey % activePool.length];
  }, [dayKey]);

  const categorySections = useMemo(
    () =>
      [
        {
          id: "pulled-heading",
          title: "Pulled this morning",
          items: filteredProducts.filter((p) => p.category === "classic"),
        },
        {
          id: "iced-heading",
          title: "Iced",
          items: filteredProducts.filter((p) => p.category === "iced"),
        },
        {
          id: "indulgent-heading",
          title: "Sweet & indulgent",
          items: filteredProducts.filter((p) => p.category === "indulgent"),
        },
      ].filter((sec) => sec.items.length > 0),
    [filteredProducts]
  );

  const tryNewProducts = useMemo(() => {
    const shown = new Set([
      ...popularProducts.map((p) => p.id),
      ...signatureProducts.map((p) => p.id),
      roastOfTheDay?.id,
    ]);
    const unseen = COFFEE_PRODUCTS.filter((p) => !shown.has(p.id));
    return (unseen.length >= 2 ? unseen : COFFEE_PRODUCTS).slice(0, 4);
  }, [popularProducts, signatureProducts, roastOfTheDay]);

  const handleQuickAdd = (product) => {
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size: "Medium",
      milk: "Regular Milk",
      sugarLevel: "100%",
      extras: [],
      specialRequest: "",
      unitPrice: product.price ?? product.basePrice ?? 0,
      qty: 1,
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 950);
  };

  const hasActivePromo = Number(discountRate || 0) > 0;

  return (
    <section className="co-screen co-home co-home--spaced">
      <HomeHeader greeting={greeting} subtitle="What would you like today?" />

      {/* Original Hero */}
      <section className="co-hero co-hero--bleed" aria-label="Featured coffee hero">
        <div className="co-hero__media">
          <Image
            src="/images/Hero.jpg"
            alt="Presso espresso extraction with crema and roasted beans"
            fill
            priority
            sizes="100vw"
            className="co-hero__img co-photo-grade"
          />
          <div className="co-hero__scrim" aria-hidden="true" />
        </div>

        <div className="co-hero__content">
          <div className="co-hero__copy">
            <span className="co-hero__eyebrow">PRESSO ROASTERY</span>
            <h1 className="co-hero__title">Crafted to wake every sense.</h1>
            <p className="co-hero__subtitle">
              Velvety espresso shots, tailored milk, and signature blends.
            </p>
          </div>
          <div className="co-hero__actions">
            <Link href="/order" className="co-hero__btn co-hero__btn--primary">
              Order your coffee
            </Link>
            <span className="co-hero__craft-note">
              Single-origin &amp; house blends
            </span>
          </div>
        </div>
      </section>

      {/* Search */}
      <div className="co-search-box">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your favorite coffee..."
          aria-label="Search coffee products"
        />
      </div>

      {/* Category Filter Tabs */}
      <div className="co-filters" role="tablist" aria-label="Coffee categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`co-filter-btn ${activeCategory === category ? "is-active" : ""}`}
            onClick={() => setActiveCategory(category)}
          >
            {category === "All"
              ? "All"
              : category === "classic"
                ? "Pulled this morning"
                : category === "iced"
                  ? "Iced"
                  : "Sweet & indulgent"}
          </button>
        ))}
      </div>

      {/* Popular Now */}
      <RevealSection className="co-section" labelledBy="popular-heading">
        <div className="co-section__head">
          <h2 id="popular-heading">Popular Now</h2>
          <Link href="/order">View cart</Link>
        </div>

        <div className="co-popular-grid">
          {popularProducts.map((product) => {
            const isFav = favSet.has(product.id);
            const added = justAddedId === product.id;

            return (
              <article key={product.id} className="co-product-card co-card-motion">
                <div className="co-product-card__media co-media--4x5">
                  <Link href={`/product/${product.id}`} className="co-product-card__img">
                    <Image
                      src={product.image}
                      alt={product.alt || product.name}
                      fill
                      sizes="(max-width: 767px) 50vw, 260px"
                      className="co-photo-grade"
                    />
                    <span className="co-photo-warm-overlay" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className={`co-fav-btn ${isFav ? "is-active" : ""}`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={`Favorite ${product.name}`}
                  >
                    {isFav ? "♥" : "♡"}
                  </button>
                </div>

                <div className="co-product-card__body">
                  <Link href={`/product/${product.id}`}>
                    <h3>{product.name}</h3>
                    <p className="co-card-note">{getProductMetaLine(product)}</p>
                  </Link>
                  <div className="co-product-card__footer">
                    <strong className="co-price-tag">{formatPrice(product)}</strong>
                    <div className="co-product-card__actions">
                      <button
                        type="button"
                        className="co-link-sm"
                        onClick={() => setCustomizingProduct(product)}
                      >
                        Customize
                      </button>
                      <button
                        type="button"
                        className={`co-add-btn ${added ? "is-added" : ""}`}
                        onClick={() => handleQuickAdd(product)}
                        aria-label={`Add ${product.name} to cart`}
                      >
                        {added ? "✓" : "+"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </RevealSection>

      {/* Special For You */}
      {signatureProducts.length > 0 && (
        <RevealSection className="co-section" labelledBy="special-heading">
          <div className="co-section__head">
            <h2 id="special-heading">Special For You</h2>
            <span className="co-section__count">{signatureProducts.length} items</span>
          </div>

          <div className="co-special-editorial-list">
            {signatureProducts.map((product) => {
              const isFav = favSet.has(product.id);
              const added = justAddedId === product.id;

              return (
                <article key={product.id} className="co-special-editorial co-card-motion">
                  <Link
                    href={`/product/${product.id}`}
                    className="co-special-editorial__media co-media--4x5"
                  >
                    <Image
                      src={product.image}
                      alt={product.alt || product.name}
                      fill
                      sizes="120px"
                      className="co-photo-grade"
                    />
                    <span className="co-photo-warm-overlay" aria-hidden="true" />
                  </Link>

                  <div className="co-special-editorial__body">
                    <div className="co-special-editorial__top">
                      <div>
                        <div className="co-special-editorial__badges">
                          {product.signature && (
                            <span className="co-tag-pill">Signature</span>
                          )}
                          {hasActivePromo && (
                            <span className="co-promo-pill">
                              {Math.round(discountRate * 100)}% OFF
                            </span>
                          )}
                        </div>
                        <Link href={`/product/${product.id}`}>
                          <h3>{product.name}</h3>
                        </Link>
                      </div>
                      <button
                        type="button"
                        className={`co-fav-btn co-fav-btn--inline ${isFav ? "is-active" : ""}`}
                        onClick={() => toggleFavorite(product.id)}
                        aria-label={`Favorite ${product.name}`}
                      >
                        {isFav ? "♥" : "♡"}
                      </button>
                    </div>

                    <p className="co-special-editorial__desc">
                      {truncateWords(product.description, 14)}
                    </p>

                    <div className="co-special-editorial__bottom">
                      <strong className="co-price-lg">{formatPrice(product)}</strong>
                      <div className="co-special-editorial__btns">
                        <button
                          type="button"
                          className="co-link-sm"
                          onClick={() => setCustomizingProduct(product)}
                        >
                          Customize
                        </button>
                        <button
                          type="button"
                          className={`co-add-cart-btn ${added ? "is-added" : ""}`}
                          onClick={() => handleQuickAdd(product)}
                        >
                          {added ? "Added ✓" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </RevealSection>
      )}

      {/* Today's Special / Roast of the day */}
      {roastOfTheDay && (
        <RevealSection className="co-section" labelledBy="today-heading">
          <div className="co-section__head">
            <h2 id="today-heading">Today&apos;s Special</h2>
            <span>Roast of the day</span>
          </div>

          <article className="co-today-banner co-card-motion">
            <div className="co-today-banner__media">
              <Image
                src={roastOfTheDay.image}
                alt={roastOfTheDay.alt || roastOfTheDay.name}
                fill
                sizes="(max-width: 767px) 100vw, 680px"
                className="co-photo-grade"
              />
            </div>
            <div className="co-today-banner__content">
              <span className="co-today-banner__eyebrow">DAILY FEATURE</span>
              <h3 className="co-today-banner__title">{roastOfTheDay.name}</h3>
              <p className="co-today-banner__desc">
                {truncateWords(roastOfTheDay.description, 14)}
              </p>
              <div className="co-today-banner__footer">
                <strong className="co-today-banner__price">
                  {formatPrice(roastOfTheDay)}
                </strong>
                <div className="co-today-banner__actions">
                  <button
                    type="button"
                    className="co-link-sm co-link-sm--light"
                    onClick={() => setCustomizingProduct(roastOfTheDay)}
                  >
                    Customize
                  </button>
                  <button
                    type="button"
                    className="co-today-btn"
                    onClick={() => handleQuickAdd(roastOfTheDay)}
                  >
                    {justAddedId === roastOfTheDay.id ? "Added ✓" : "Order Now"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </RevealSection>
      )}

      {/* Added Category Sections */}
      {categorySections.map((sec) => (
        <RevealSection key={sec.id} className="co-section" labelledBy={sec.id}>
          <div className="co-section__head">
            <h2 id={sec.id}>{sec.title}</h2>
            <span>{sec.items.length} items</span>
          </div>
          <div className="co-popular-grid">
            {sec.items.map((product) => {
              const isFav = favSet.has(product.id);
              const added = justAddedId === product.id;

              return (
                <article key={product.id} className="co-product-card co-card-motion">
                  <div className="co-product-card__media co-media--4x5">
                    <Link href={`/product/${product.id}`} className="co-product-card__img">
                      <Image
                        src={product.image}
                        alt={product.alt || product.name}
                        fill
                        sizes="(max-width: 767px) 50vw, 260px"
                        className="co-photo-grade"
                      />
                      <span className="co-photo-warm-overlay" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      className={`co-fav-btn ${isFav ? "is-active" : ""}`}
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={`Favorite ${product.name}`}
                    >
                      {isFav ? "♥" : "♡"}
                    </button>
                  </div>
                  <div className="co-product-card__body">
                    <Link href={`/product/${product.id}`}>
                      <h3>{product.name}</h3>
                      <p className="co-card-note">{getProductMetaLine(product)}</p>
                    </Link>
                    <div className="co-product-card__footer">
                      <strong className="co-price-tag">{formatPrice(product)}</strong>
                      <div className="co-product-card__actions">
                        <button
                          type="button"
                          className="co-link-sm"
                          onClick={() => setCustomizingProduct(product)}
                        >
                          Customize
                        </button>
                        <button
                          type="button"
                          className={`co-add-btn ${added ? "is-added" : ""}`}
                          onClick={() => handleQuickAdd(product)}
                          aria-label={`Add ${product.name} to cart`}
                        >
                          {added ? "✓" : "+"}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </RevealSection>
      ))}

      {/* Try Something New */}
      {tryNewProducts.length > 0 && (
        <RevealSection className="co-section" labelledBy="try-heading">
          <div className="co-section__head">
            <h2 id="try-heading">Try Something New</h2>
            <span>Fresh picks</span>
          </div>

          <div className="co-try-strip">
            {tryNewProducts.map((product) => {
              const added = justAddedId === product.id;
              return (
                <div key={product.id} className="co-try-pill co-card-motion">
                  <Link href={`/product/${product.id}`} className="co-try-pill__link">
                    <span className="co-try-pill__thumb">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="44px"
                        className="co-photo-grade"
                      />
                    </span>
                    <span>
                      <strong>{product.name}</strong>
                      <small>{formatPrice(product)}</small>
                    </span>
                  </Link>
                  <button
                    type="button"
                    className={`co-try-pill__btn ${added ? "is-added" : ""}`}
                    onClick={() => handleQuickAdd(product)}
                    aria-label={`Try ${product.name}`}
                  >
                    {added ? "✓" : "+"}
                  </button>
                </div>
              );
            })}
          </div>
        </RevealSection>
      )}

      <CustomizeCoffeeModal
        product={customizingProduct}
        onClose={() => setCustomizingProduct(null)}
      />
    </section>
  );
}