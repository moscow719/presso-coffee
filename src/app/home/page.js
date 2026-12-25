"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { COFFEE_PRODUCTS, useOrder } from "@/context/OrderContext";

const CATEGORIES = ["All", "Cappuccino", "Latte", "Espresso", "Americano"];

export default function HomePage() {
  const { favorites, toggleFavorite, addToCart, cartCount } = useOrder();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [justAddedId, setJustAddedId] = useState(null);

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

  const specialProducts = useMemo(() => {
    const base = filteredProducts.filter((item) => item.special);
    return base.length > 0 ? base : filteredProducts;
  }, [filteredProducts]);

  const handleQuickAdd = (product) => {
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size: "M",
      milk: "Dairy Milk",
      extras: [],
      unitPrice: product.basePrice,
      qty: 1,
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 900);
  };

  return (
    <section className="co-screen co-home">
      {/* Top Bar */}
      <header className="co-home__header">
        <div>
          <span className="co-location">Presso Roastery • Ready</span>
          <h1 className="co-home__greeting">Good Morning</h1>
        </div>
        <div className="co-home__actions">
          <Link href="/welcome" className="co-chip-link">
            Welcome
          </Link>
          <Link href="/cart" className="co-cart-badge">
            Cart ({cartCount})
          </Link>
        </div>
      </header>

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
      <section className="co-section" aria-labelledby="popular-heading">
        <div className="co-section__head">
          <h2 id="popular-heading">Popular Now</h2>
          <Link href="/cart">View cart</Link>
        </div>

        <div className="co-popular-grid">
          {popularProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            const added = justAddedId === product.id;

            return (
              <article key={product.id} className="co-product-card">
                <div className="co-product-card__media">
                  <Link href={`/product/${product.id}`} className="co-product-card__img">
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
                    <button
                      type="button"
                      className="co-add-btn"
                      onClick={() => handleQuickAdd(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      {added ? "✓" : "+"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Special For You */}
      <section className="co-section" aria-labelledby="special-heading">
        <div className="co-section__head">
          <h2 id="special-heading">Special For You</h2>
          <span>{specialProducts.length} items</span>
        </div>

        {specialProducts.length === 0 ? (
          <p className="co-empty">No coffee matches your search.</p>
        ) : (
          <div className="co-special-list">
            {specialProducts.map((product) => {
              const isFav = favorites.includes(product.id);
              const added = justAddedId === product.id;

              return (
                <article key={product.id} className="co-special-card">
                  <Link href={`/product/${product.id}`} className="co-special-card__img">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="88px"
                    />
                  </Link>

                  <div className="co-special-card__content">
                    <div className="co-special-card__top">
                      <Link href={`/product/${product.id}`}>
                        <h3>{product.name}</h3>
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
                    <p>{product.description}</p>
                    <div className="co-special-card__bottom">
                      <strong>${product.basePrice.toFixed(2)}</strong>
                      <div className="co-special-card__btns">
                        <Link href={`/product/${product.id}`} className="co-link-sm">
                          Customize
                        </Link>
                        <button
                          type="button"
                          className="co-add-btn"
                          onClick={() => handleQuickAdd(product)}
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
        )}
      </section>
    </section>
  );
}