"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { COFFEE_PRODUCTS, useOrder } from "@/context/OrderContext";
import HomeHeader from "@/components/HomeHeader";
import CustomizeCoffeeModal from "@/components/CustomizeCoffeeModal";

const CATEGORIES = ["All", "Cappuccino", "Latte", "Espresso", "Americano"];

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

  const popularProducts = useMemo(() => {
    const base = filteredProducts.filter((item) => item.popular);
    return base.length > 0 ? base : filteredProducts.slice(0, 2);
  }, [filteredProducts]);

  const usedIdsPopular = useMemo(
    () => new Set(popularProducts.map((p) => p.id)),
    [popularProducts]
  );

  const specialProducts = useMemo(() => {
    const base = filteredProducts.filter(
      (item) => item.special && !usedIdsPopular.has(item.id)
    );
    return base.length > 0 ? base : filteredProducts.slice(0, 1);
  }, [filteredProducts, usedIdsPopular]);

  const todaysSpecial = useMemo(() => {
    const excluded = new Set([
      ...popularProducts.map((p) => p.id),
      ...specialProducts.map((p) => p.id),
    ]);
    return (
      COFFEE_PRODUCTS.find(
        (item) => item.id === "espresso" && !excluded.has(item.id)
      ) ||
      COFFEE_PRODUCTS.find((item) => !excluded.has(item.id)) ||
      COFFEE_PRODUCTS[0]
    );
  }, [popularProducts, specialProducts]);

  const recommendedProducts = useMemo(() => {
    const excluded = new Set([
      ...popularProducts.map((p) => p.id),
      ...specialProducts.map((p) => p.id),
      todaysSpecial?.id,
    ]);
    const remaining = COFFEE_PRODUCTS.filter((item) => !excluded.has(item.id));
    if (remaining.length > 0) return remaining;
    return COFFEE_PRODUCTS.filter((item) => favorites.includes(item.id)).slice(
      0,
      2
    );
  }, [popularProducts, specialProducts, todaysSpecial, favorites]);

  const orderedProductIds = useMemo(() => {
    const ids = new Set();
    for (const order of orders) {
      for (const item of order.items || []) {
        if (item.productId) ids.add(item.productId);
      }
    }
    return ids;
  }, [orders]);

  const trySomethingNewItems = useMemo(() => {
    const unseen = COFFEE_PRODUCTS.filter(
      (item) => !favorites.includes(item.id) && !orderedProductIds.has(item.id)
    );
    return unseen.length > 0 ? unseen.slice(0, 3) : COFFEE_PRODUCTS.slice(-2);
  }, [favorites, orderedProductIds]);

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
      <HomeHeader />

      {/* Full-Width Hero Section */}
      <section className="co-hero co-hero--bleed" aria-label="Featured coffee hero">
        <div className="co-hero__media">
          <Image
            src="/images/Hero.jpg"
            alt="Cinematic coffee splash with roasted beans"
            fill
            priority
            sizes="100vw"
            className="co-hero__img"
          />
          <div className="co-hero__scrim" aria-hidden="true" />
        </div>

        <div className="co-hero__content">
          <div>
            <span className="co-hero__eyebrow">PRESSO ROASTERY</span>
            <h2 className="co-hero__title">Crafted to wake every sense.</h2>
            <p className="co-hero__subtitle">
              Velvety espresso shots, tailored milk, and signature blends.
            </p>
          </div>
          <div className="co-hero__actions">
            <button
              type="button"
              className="co-hero__btn co-hero__btn--primary"
              onClick={() => setCustomizingProduct(COFFEE_PRODUCTS[0])}
            >
              Customize Coffee
            </button>
            <Link href="/cart" className="co-hero__btn co-hero__btn--ghost">
              View Cart
            </Link>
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

      {/* Popular Now */}
      <RevealSection className="co-section" labelledBy="popular-heading">
        <div className="co-section__head">
          <h2 id="popular-heading">Popular Now</h2>
          <Link href="/cart">View cart</Link>
        </div>

        <div className="co-popular-grid">
          {popularProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            const added = justAddedId === product.id;

            return (
              <article key={product.id} className="co-product-card co-card-motion">
                <div className="co-product-card__media">
                  <Link
                    href={`/product/${product.id}`}
                    className="co-product-card__img"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 767px) 50vw, 260px"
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
                    <p>{product.subtitle}</p>
                  </Link>
                  <div className="co-product-card__footer">
                    <strong>${product.basePrice.toFixed(2)}</strong>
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
      <RevealSection className="co-section" labelledBy="special-heading">
        <div className="co-section__head">
          <h2 id="special-heading">Special For You</h2>
          <span>{specialProducts.length} items</span>
        </div>

        {specialProducts.length === 0 ? (
          <p className="co-empty">No coffee matches your search.</p>
        ) : (
          <div className="co-special-editorial-list">
            {specialProducts.map((product) => {
              const isFav = favorites.includes(product.id);
              const added = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="co-special-editorial co-card-motion"
                >
                  <Link
                    href={`/product/${product.id}`}
                    className="co-special-editorial__media"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="112px"
                    />
                  </Link>

                  <div className="co-special-editorial__body">
                    <div className="co-special-editorial__top">
                      <div>
                        <div className="co-special-editorial__badges">
                          <span className="co-tag-pill">Signature</span>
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
                        className={`co-fav-btn ${isFav ? "is-active" : ""}`}
                        onClick={() => toggleFavorite(product.id)}
                        aria-label={`Favorite ${product.name}`}
                      >
                        {isFav ? "♥" : "♡"}
                      </button>
                    </div>

                    <p className="co-special-editorial__desc">
                      {product.description}
                    </p>

                    <div className="co-special-editorial__bottom">
                      <strong className="co-price-lg">
                        ${product.basePrice.toFixed(2)}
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

      {/* Today's Special Banner */}
      {todaysSpecial && (
        <RevealSection className="co-section" labelledBy="todays-special-heading">
          <div className="co-section__head">
            <h2 id="todays-special-heading">Today&apos;s Special</h2>
            <span>Roaster&apos;s Pick</span>
          </div>

          <article className="co-today-banner co-card-motion">
            <div className="co-today-banner__media">
              <Image
                src={todaysSpecial.image}
                alt={todaysSpecial.name}
                fill
                sizes="(max-width: 767px) 100vw, 680px"
              />
            </div>
            <div className="co-today-banner__content">
              <span className="co-today-banner__eyebrow">Daily Feature</span>
              <h3>{todaysSpecial.name}</h3>
              <p>{todaysSpecial.description}</p>
              <div className="co-today-banner__footer">
                <strong>${todaysSpecial.basePrice.toFixed(2)}</strong>
                <div className="co-today-banner__actions">
                  <button
                    type="button"
                    className="co-link-sm co-link-sm--light"
                    onClick={() => setCustomizingProduct(todaysSpecial)}
                  >
                    Customize
                  </button>
                  <button
                    type="button"
                    className="co-today-btn"
                    onClick={() => handleQuickAdd(todaysSpecial)}
                  >
                    {justAddedId === todaysSpecial.id ? "Added ✓" : "Order Now"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </RevealSection>
      )}

      {/* Recommended For You */}
      {recommendedProducts.length > 0 && (
        <RevealSection className="co-section" labelledBy="recommended-heading">
          <div className="co-section__head">
            <h2 id="recommended-heading">Recommended For You</h2>
            <Link href="/product/americano">Explore</Link>
          </div>

          <div className="co-rec-grid">
            {recommendedProducts.map((product) => {
              const added = justAddedId === product.id;
              return (
                <article key={product.id} className="co-rec-card co-card-motion">
                  <Link
                    href={`/product/${product.id}`}
                    className="co-rec-card__img"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="72px"
                    />
                  </Link>
                  <div className="co-rec-card__info">
                    <Link href={`/product/${product.id}`}>
                      <h3>{product.name}</h3>
                    </Link>
                    <strong>${product.basePrice.toFixed(2)}</strong>
                  </div>
                  <button
                    type="button"
                    className={`co-add-btn ${added ? "is-added" : ""}`}
                    onClick={() => handleQuickAdd(product)}
                    aria-label={`Quick add ${product.name}`}
                  >
                    {added ? "✓" : "+"}
                  </button>
                </article>
              );
            })}
          </div>
        </RevealSection>
      )}

      {/* Try Something New */}
      <RevealSection className="co-section" labelledBy="try-new-heading">
        <div className="co-section__head">
          <h2 id="try-new-heading">Try Something New</h2>
          <span>
            {favorites.length === 0 && orderedProductIds.size === 0
              ? "Starter picks"
              : "Fresh picks"}
          </span>
        </div>

        <div className="co-try-strip">
          {trySomethingNewItems.map((product) => {
            const added = justAddedId === product.id;
            return (
              <div key={product.id} className="co-try-pill co-card-motion">
                <Link href={`/product/${product.id}`} className="co-try-pill__link">
                  <span className="co-try-pill__thumb">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="40px"
                    />
                  </span>
                  <span>
                    <strong>{product.name}</strong>
                    <small>${product.basePrice.toFixed(2)}</small>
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

      <CustomizeCoffeeModal
        product={customizingProduct}
        onClose={() => setCustomizingProduct(null)}
      />
    </section>
  );
}