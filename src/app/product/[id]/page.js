"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  COFFEE_PRODUCTS,
  EXTRA_OPTIONS,
  MILK_OPTIONS,
  SIZE_OPTIONS,
  useOrder,
} from "@/context/OrderContext";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { favorites, toggleFavorite, addToCart } = useOrder();

  const product = useMemo(
    () =>
      COFFEE_PRODUCTS.find((item) => item.id === params?.id) ||
      COFFEE_PRODUCTS[0],
    [params?.id]
  );

  const [size, setSize] = useState("M");
  const [milk, setMilk] = useState("Dairy Milk");
  const [extras, setExtras] = useState([]);
  const [qty, setQty] = useState(1);

  const isFav = favorites.includes(product.id);

  const toggleExtra = (extraId) => {
    setExtras((prev) =>
      prev.includes(extraId)
        ? prev.filter((id) => id !== extraId)
        : [...prev, extraId]
    );
  };

  const unitPrice = useMemo(() => {
    const sizeObj = SIZE_OPTIONS.find((s) => s.id === size) || SIZE_OPTIONS[1];
    const milkObj =
      MILK_OPTIONS.find((m) => m.id === milk) || MILK_OPTIONS[0];
    const extrasTotal = extras.reduce((sum, extraId) => {
      const found = EXTRA_OPTIONS.find((e) => e.id === extraId);
      return sum + (found ? found.delta : 0);
    }, 0);

    return Math.max(1.5, product.basePrice + sizeObj.delta + milkObj.delta + extrasTotal);
  }, [product.basePrice, size, milk, extras]);

  const totalPrice = unitPrice * qty;

  const handleAddToCart = () => {
    const extraLabels = extras
      .map((id) => EXTRA_OPTIONS.find((e) => e.id === id)?.label)
      .filter(Boolean);

    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size,
      milk,
      extras: extraLabels,
      unitPrice,
      qty,
    });

    router.push("/cart");
  };

  return (
    <section className="co-screen co-product">
      {/* Top Bar */}
      <div className="co-topbar">
        <Link href="/home" className="co-icon-btn" aria-label="Back to Home">
          ←
        </Link>
        <span className="co-topbar__title">Details</span>
        <button
          type="button"
          className={`co-icon-btn ${isFav ? "is-active" : ""}`}
          onClick={() => toggleFavorite(product.id)}
          aria-label="Toggle favorite"
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>

      {/* Product Image */}
      <div className="co-product__hero">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 767px) 100vw, 520px"
        />
      </div>

      {/* Info & Customization */}
      <div className="co-product__body">
        <div className="co-product__head">
          <div>
            <h1>{product.name}</h1>
            <p className="co-rating">
              ★ {product.rating} <span>({product.reviews} reviews)</span>
            </p>
          </div>
          <strong className="co-product__price">${unitPrice.toFixed(2)}</strong>
        </div>

        <p className="co-product__desc">{product.description}</p>

        {/* Size */}
        <div className="co-group">
          <div className="co-group__head">
            <h2>Size</h2>
            <span>Required</span>
          </div>
          <div className="co-size-grid">
            {SIZE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`co-size-btn ${size === opt.id ? "is-selected" : ""}`}
                onClick={() => setSize(opt.id)}
              >
                <strong>{opt.label}</strong>
                <small>{opt.oz}</small>
              </button>
            ))}
          </div>
        </div>

        {/* Milk */}
        <div className="co-group">
          <div className="co-group__head">
            <h2>Milk</h2>
            <span>Choose one</span>
          </div>
          <div className="co-option-row">
            {MILK_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`co-option-btn ${milk === opt.id ? "is-selected" : ""}`}
                onClick={() => setMilk(opt.id)}
              >
                <span>{opt.label}</span>
                <small>
                  {opt.delta === 0 ? "Included" : `+$${opt.delta.toFixed(2)}`}
                </small>
              </button>
            ))}
          </div>
        </div>

        {/* Extras */}
        <div className="co-group">
          <div className="co-group__head">
            <h2>Add Extras</h2>
            <span>Optional</span>
          </div>
          <div className="co-extras-list">
            {EXTRA_OPTIONS.map((opt) => {
              const checked = extras.includes(opt.id);
              return (
                <label
                  key={opt.id}
                  className={`co-extra-item ${checked ? "is-selected" : ""}`}
                >
                  <div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleExtra(opt.id)}
                    />
                    <span>{opt.label}</span>
                  </div>
                  <strong>+${opt.delta.toFixed(2)}</strong>
                </label>
              );
            })}
          </div>
        </div>

        {/* Quantity + Add to Cart */}
        <div className="co-product__cta-bar">
          <div className="co-qty-box" aria-label="Quantity selector">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span>{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="co-primary-btn co-primary-btn--grow"
            onClick={handleAddToCart}
          >
            <span>Add to Cart</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </button>
        </div>
      </div>
    </section>
  );
}