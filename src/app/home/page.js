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
import { COFFEE_PRODUCTS, useOrder } from "@/context/OrderContext";
import HomeHeader from "@/components/HomeHeader";
import CustomizeCoffeeModal from "@/components/CustomizeCoffeeModal";

const CATEGORIES = ["All", "Cappuccino", "Latte", "Espresso", "Americano"];

// Single currency config value so prices can be switched to EGP later.
const CURRENCY_CONFIG = {
  code: "USD", // Change to "EGP" and update symbol/rate when switching to Egyptian Pound.
  symbol: "$",
  rate: 1,
};

const emptySubscribe = () => () => {};

function formatPrice(amount) {
  const numeric = Number(amount || 0) * CURRENCY_CONFIG.rate;
  if (CURRENCY_CONFIG.code === "EGP") {
    return `${numeric.toFixed(0)} EGP`;
  }
  return `${CURRENCY_CONFIG.symbol}${numeric.toFixed(2)}`;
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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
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
  const { favorites, toggleFavorite, addToCart, discountRate, orders } =
    useOrder();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [justAddedId, setJustAddedId] = useState(null);
  const [customizingProduct, setCustomizingProduct] = useState(null);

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
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  // 1. Pulled this morning (top 2 best-selling, prioritizing Cappuccino & Caramel Latte)
  const pulledMorningProducts = useMemo(() => {
    const preferredOrder = ["cappuccino", "caramel-latte"];
    const prioritized = [...filteredProducts].sort((a, b) => {
      const ai = preferredOrder.indexOf(a.id);
      const bi = preferredOrder.indexOf(b.id);
      if (ai !== -1 && bi !== -1) return ai - bi;
      if (ai !== -1) return -1;
      if (bi !== -1) return 1;
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    });
    const base = prioritized.filter((item) => item.popular);
    return (base.length > 0 ? base : prioritized).slice(0, 2);
  }, [filteredProducts]);

  // 2. Roast of the day (rotates daily, distinct from Pulled this morning when possible)
  const roastOfTheDay = useMemo(() => {
    const excludedIds = new Set(pulledMorningProducts.map((p) => p.id));
    const candidates = COFFEE_PRODUCTS.filter((p) => !excludedIds.has(p.id));
    const pool = candidates.length > 0 ? candidates : COFFEE_PRODUCTS;
    const dayIndex = dayKey % pool.length;
    return pool[dayIndex];
  }, [pulledMorningProducts, dayKey]);

  // 3. Our signatures (avoid repeating Pulled this morning items)
  const signatureProducts = useMemo(() => {
    const excluded = new Set(pulledMorningProducts.map((p) => p.id));
    const base = filteredProducts.filter(
      (item) => item.special && !excluded.has(item.id)
    );
    if (base.length > 0) return base.slice(0, 3);
    const fallback = filteredProducts.filter((item) => !excluded.has(item.id));
    return fallback.slice(0, 2);
  }, [filteredProducts, pulledMorningProducts]);

  // Track appearance count across sections (max 2 per product on home page)
  const appearanceCounts = useMemo(() => {
    const counts = new Map();
    const bump = (id) => {
      if (!id) return false;
      const current = counts.get(id) || 0;
      if (current >= 2) return false;
      counts.set(id, current + 1);
      return true;
    };
    pulledMorningProducts.forEach((p) => bump(p.id));
    signatureProducts.forEach((p) => bump(p.id));
    if (roastOfTheDay) bump(roastOfTheDay.id);
    return counts;
  }, [pulledMorningProducts, signatureProducts, roastOfTheDay]);

  const orderedProductIds = useMemo(() => {
    const ids = new Set();
    for (const order of orders) {
      for (const item of order.items || []) {
        if (item.productId) ids.add(item.productId);
      }
    }
    return ids;
  }, [orders]);

  // 4. Find your cup (only items not already shown above; hide if none unique)
  const findYourCupItems = useMemo(() => {
    const shownIds = new Set([
      ...pulledMorningProducts.map((p) => p.id),
      ...signatureProducts.map((p) => p.id),
      roastOfTheDay?.id,
    ]);

    const unseen = COFFEE_PRODUCTS.filter(
      (item) =>
        !shownIds.has(item.id) &&
        !favorites.includes(item.id) &&
        !orderedProductIds.has(item.id) &&
        (appearanceCounts.get(item.id) || 0) < 2
    );

    if (unseen.length >= 2) return unseen.slice(0, 4);

    const anyUnused = COFFEE_PRODUCTS.filter(
      (item) =>
        !shownIds.has(item.id) && (appearanceCounts.get(item.id) || 0) < 2
    );
    return anyUnused.slice(0, 4);
  }, [
    pulledMorningProducts,
    signatureProducts,
    roastOfTheDay,
    favorites,
    orderedProductIds,
    appearanceCounts,
  ]);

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
      unitPrice: product.basePrice,
      qty: 1,
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 950);
  };

  const hasActivePromo = discountRate > 0;

  return (
    <section className="co-screen co-home co-home--spaced">
      <HomeHeader greeting={greeting} subtitle="Small-batch pours, dialed in." />

      {/* Full-Width Hero Section */}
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
              Medium-dark washed lots roasted weekly for syrupy crema.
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

      {/* Category Filters */}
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
            {category}
          </button>
        ))}
      </div>

      {/* Pulled this morning */}
      <RevealSection className="co-section" labelledBy="pulled-heading">
        <div className="co-section__head">
          <h2 id="pulled-heading">Pulled this morning</h2>
          <span>House favorites</span>
        </div>

        <div className="co-popular-grid">
          {pulledMorningProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            const added = justAddedId === product.id;

            return (
              <article key={product.id} className="co-product-card co-card-motion">
                <div className="co-product-card__media co-media--4x5">
                  <Link
                    href={`/product/${product.id}`}
                    className="co-product-card__img"
                  >
                    <Image
                      src={product.image}
                      alt={`${product.name} in ceramic cup`}
                      fill
                      sizes="(max-width: 767px) 50vw, 260px"
                      className="co-photo-grade"
                    />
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
                    <strong className="co-price-tag">
                      {formatPrice(product.basePrice)}
                    </strong>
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

      {/* Our signatures */}
      <RevealSection className="co-section" labelledBy="signatures-heading">
        <div className="co-section__head">
          <h2 id="signatures-heading">Our signatures</h2>
          <span className="co-section__count">
            {signatureProducts.length} items
          </span>
        </div>

        {signatureProducts.length === 0 ? (
          <p className="co-empty">No coffee matches your search.</p>
        ) : (
          <div className="co-special-editorial-list">
            {signatureProducts.map((product) => {
              const isFav = favorites.includes(product.id);
              const added = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="co-special-editorial co-card-motion"
                >
                  <Link
                    href={`/product/${product.id}`}
                    className="co-special-editorial__media co-media--4x5"
                  >
                    <Image
                      src={product.image}
                      alt={`${product.name} signature pour`}
                      fill
                      sizes="120px"
                      className="co-photo-grade"
                    />
                  </Link>

                  <div className="co-special-editorial__body">
                    <div className="co-special-editorial__top">
                      <div>
                        <div className="co-special-editorial__badges">
                          {product.special && (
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
                      <strong className="co-price-lg">
                        {formatPrice(product.basePrice)}
                      </strong>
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
        )}
      </RevealSection>

      {/* Roast of the day */}
      {roastOfTheDay && (
        <RevealSection className="co-section" labelledBy="roast-heading">
          <div className="co-section__head">
            <h2 id="roast-heading">Roast of the day</h2>
            <span>Daily feature</span>
          </div>

          <article className="co-today-banner co-card-motion">
            <div className="co-today-banner__media">
              <Image
                src={roastOfTheDay.image}
                alt={`${roastOfTheDay.name} daily roast feature`}
                fill
                sizes="(max-width: 767px) 100vw, 680px"
                className="co-photo-grade"
              />
            </div>
            <div className="co-today-banner__content">
              <span className="co-today-banner__eyebrow">Daily feature</span>
              <h3 className="co-today-banner__title">{roastOfTheDay.name}</h3>
              <p className="co-today-banner__desc">
                {truncateWords(roastOfTheDay.description, 14)}
              </p>
              <div className="co-today-banner__footer">
                <strong className="co-today-banner__price">
                  {formatPrice(roastOfTheDay.basePrice)}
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

      {/* Find your cup */}
      {findYourCupItems.length >= 2 && (
        <RevealSection className="co-section" labelledBy="find-cup-heading">
          <div className="co-section__head">
            <h2 id="find-cup-heading">Find your cup</h2>
            <span>Unseen pours</span>
          </div>

          <div className="co-try-strip">
            {findYourCupItems.map((product) => {
              const added = justAddedId === product.id;
              return (
                <div key={product.id} className="co-try-pill co-card-motion">
                  <Link
                    href={`/product/${product.id}`}
                    className="co-try-pill__link"
                  >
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
                      <small>{formatPrice(product.basePrice)}</small>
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