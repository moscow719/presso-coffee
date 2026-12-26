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

function ProductCard({
  product,
  isFav,
  added,
  onToggleFav,
  onCustomize,
  onQuickAdd,
}) {
  return (
    <article className="co-product-card co-card-motion">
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
          onClick={() => onToggleFav(product.id)}
          aria-label={`Favorite ${product.name}`}
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>

      <div className="co-product-card__body">
        <Link href={`/product/${product.id}`}>
          {product.signature && <span className="co-tag-pill">Signature</span>}
          <h3>{product.name}</h3>
          <p className="co-card-note">{getProductMetaLine(product)}</p>
        </Link>
        <div className="co-product-card__footer">
          <strong className="co-price-tag">{formatPrice(product)}</strong>
          <div className="co-product-card__actions">
            <button
              type="button"
              className="co-link-sm"
              onClick={() => onCustomize(product)}
            >
              Customize
            </button>
            <button
              type="button"
              className={`co-add-btn ${added ? "is-added" : ""}`}
              onClick={() => onQuickAdd(product)}
              aria-label={`Add ${product.name} to cart`}
            >
              {added ? "✓" : "+"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const { favorites, toggleFavorite, addToCart } = useOrder();
  const [query, setQuery] = useState("");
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
    if (!q) return COFFEE_PRODUCTS;
    return COFFEE_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q) ||
        (item.origin || "").toLowerCase().includes(q) ||
        (item.roastLevel || "").toLowerCase().includes(q)
    );
  }, [query]);

  // 1. Roast of the day (featuredOfDay pool, falls back to all products; safe if empty)
  const roastOfTheDay = useMemo(() => {
    const pool = COFFEE_PRODUCTS.filter((p) => p.featuredOfDay);
    const activePool = pool.length > 0 ? pool : COFFEE_PRODUCTS;
    if (activePool.length === 0) return null;
    return activePool[dayKey % activePool.length];
  }, [dayKey]);

  // 2. Category sections (strictly driven by `category` field, no duplication across sections)
  const classicProducts = useMemo(
    () => filteredProducts.filter((p) => p.category === "classic"),
    [filteredProducts]
  );

  const icedProducts = useMemo(
    () => filteredProducts.filter((p) => p.category === "iced"),
    [filteredProducts]
  );

  const indulgentProducts = useMemo(
    () => filteredProducts.filter((p) => p.category === "indulgent"),
    [filteredProducts]
  );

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

  return (
    <section className="co-screen co-home co-home--spaced">
      <HomeHeader greeting={greeting} subtitle="Small-batch pours, dialed in." />

      {/* 1. Roast of the day (Hero-like first section) */}
      {roastOfTheDay && (
        <section className="co-hero co-hero--bleed" aria-label="Roast of the day">
          <div className="co-hero__media">
            <Image
              src={roastOfTheDay.image}
              alt={roastOfTheDay.alt || roastOfTheDay.name}
              fill
              priority
              sizes="100vw"
              className="co-hero__img co-photo-grade"
            />
            <div className="co-hero__scrim" aria-hidden="true" />
          </div>

          <div className="co-hero__content">
            <div className="co-hero__copy">
              <span className="co-hero__eyebrow">ROAST OF THE DAY</span>
              <h1 className="co-hero__title">{roastOfTheDay.name}</h1>
              <p className="co-hero__subtitle">
                {getProductMetaLine(roastOfTheDay)}
              </p>
            </div>
            <div className="co-hero__actions">
              <button
                type="button"
                className="co-hero__btn co-hero__btn--primary"
                onClick={() => handleQuickAdd(roastOfTheDay)}
              >
                {justAddedId === roastOfTheDay.id
                  ? "Added ✓"
                  : `Order · ${formatPrice(roastOfTheDay)}`}
              </button>
              <Link href="/order" className="co-hero__craft-note">
                Explore full menu
              </Link>
            </div>
          </div>
        </section>
      )}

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

      {/* 2. Pulled this morning (classic) */}
      {classicProducts.length > 0 && (
        <RevealSection className="co-section" labelledBy="pulled-heading">
          <div className="co-section__head">
            <h2 id="pulled-heading">Pulled this morning</h2>
            <span>{classicProducts.length} items</span>
          </div>
          <div className="co-popular-grid">
            {classicProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFav={favorites.includes(product.id)}
                added={justAddedId === product.id}
                onToggleFav={toggleFavorite}
                onCustomize={setCustomizingProduct}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        </RevealSection>
      )}

      {/* 3. Iced (iced) */}
      {icedProducts.length > 0 && (
        <RevealSection className="co-section" labelledBy="iced-heading">
          <div className="co-section__head">
            <h2 id="iced-heading">Iced</h2>
            <span>{icedProducts.length} items</span>
          </div>
          <div className="co-popular-grid">
            {icedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFav={favorites.includes(product.id)}
                added={justAddedId === product.id}
                onToggleFav={toggleFavorite}
                onCustomize={setCustomizingProduct}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        </RevealSection>
      )}

      {/* 4. Sweet & indulgent (indulgent) */}
      {indulgentProducts.length > 0 && (
        <RevealSection className="co-section" labelledBy="indulgent-heading">
          <div className="co-section__head">
            <h2 id="indulgent-heading">Sweet &amp; indulgent</h2>
            <span>{indulgentProducts.length} items</span>
          </div>
          <div className="co-popular-grid">
            {indulgentProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFav={favorites.includes(product.id)}
                added={justAddedId === product.id}
                onToggleFav={toggleFavorite}
                onCustomize={setCustomizingProduct}
                onQuickAdd={handleQuickAdd}
              />
            ))}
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