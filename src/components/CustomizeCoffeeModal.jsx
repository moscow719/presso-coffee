"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  EXTRA_OPTIONS,
  MILK_OPTIONS,
  SIZE_OPTIONS,
  SUGAR_OPTIONS,
  calculateItemUnitPrice,
  useOrder,
} from "@/context/OrderContext";

function CustomizeCoffeeModalContent({ product, onClose }) {
  const { addToCart } = useOrder();

  const [size, setSize] = useState("Medium");
  const [milk, setMilk] = useState("Regular Milk");
  const [sugarLevel, setSugarLevel] = useState("100%");
  const [extras, setExtras] = useState([]);
  const [specialRequest, setSpecialRequest] = useState("");
  const [readyNotice, setReadyNotice] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const breakdown = useMemo(() => {
    const base = product.basePrice;
    const sizeDelta = SIZE_OPTIONS.find((s) => s.id === size)?.delta ?? 0;
    const milkDelta = MILK_OPTIONS.find((m) => m.id === milk)?.delta ?? 0;
    const extrasDelta = extras.reduce((sum, id) => {
      const found = EXTRA_OPTIONS.find((e) => e.id === id);
      return sum + (found?.delta ?? 0);
    }, 0);
    const unitPrice = calculateItemUnitPrice({
      basePrice: base,
      size,
      milk,
      extras,
    });
    return { base, sizeDelta, milkDelta, extrasDelta, unitPrice };
  }, [product.basePrice, size, milk, extras]);

  const toggleExtra = (id) => {
    setExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomized = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size,
      milk,
      sugarLevel,
      extras,
      specialRequest: specialRequest.trim(),
      unitPrice: breakdown.unitPrice,
      qty: 1,
    });
    setReadyNotice(true);
    window.setTimeout(() => {
      onClose?.();
    }, 1150);
  };

  return (
    <div
      className="co-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="co-modal-sheet">
        <div className="co-modal-hero">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 767px) 100vw, 560px"
          />
          <button
            type="button"
            className="co-modal-close"
            onClick={onClose}
            aria-label="Close customization modal"
          >
            ✕
          </button>
        </div>

        <div className="co-modal-body">
          <div className="co-modal-head">
            <div>
              <h2 id="customize-title">{product.name}</h2>
              <p>{product.description}</p>
            </div>
            <strong className="co-modal-base">
              Base ${product.basePrice.toFixed(2)}
            </strong>
          </div>

          {/* Cup Size */}
          <section className="co-custom-group" aria-labelledby="size-label">
            <h3 id="size-label">Cup Size</h3>
            <div className="co-option-grid co-option-grid--3">
              {SIZE_OPTIONS.map((opt) => {
                const active = size === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`co-option-card ${active ? "is-selected" : ""}`}
                    onClick={() => setSize(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <small>
                      {opt.oz} · {opt.delta > 0 ? `+$${opt.delta.toFixed(2)}` : "Included"}
                    </small>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Milk Selection */}
          <section className="co-custom-group" aria-labelledby="milk-label">
            <h3 id="milk-label">Milk Selection</h3>
            <div className="co-option-grid co-option-grid--2">
              {MILK_OPTIONS.map((opt) => {
                const active = milk === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`co-option-card ${active ? "is-selected" : ""}`}
                    onClick={() => setMilk(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <small>
                      {opt.delta > 0 ? `+$${opt.delta.toFixed(2)}` : "Free"}
                    </small>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Sugar Level */}
          <section className="co-custom-group" aria-labelledby="sugar-label">
            <h3 id="sugar-label">Sugar Level</h3>
            <div className="co-sugar-row" role="radiogroup" aria-label="Sugar level">
              {SUGAR_OPTIONS.map((opt) => {
                const active = sugarLevel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`co-sugar-pill ${active ? "is-selected" : ""}`}
                    onClick={() => setSugarLevel(opt.id)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Extra Toppings & Add-ons */}
          <section className="co-custom-group" aria-labelledby="extras-label">
            <h3 id="extras-label">Extra Toppings &amp; Add-ons</h3>
            <div className="co-option-grid co-option-grid--2">
              {EXTRA_OPTIONS.map((opt) => {
                const active = extras.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    className={`co-option-card ${active ? "is-selected" : ""}`}
                    onClick={() => toggleExtra(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <small>+${opt.delta.toFixed(2)}</small>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Special Instructions */}
          <section className="co-custom-group">
            <label htmlFor="special-requests-input" className="co-custom-label">
              Any special requests?
            </label>
            <input
              id="special-requests-input"
              type="text"
              className="co-special-input"
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              placeholder="Less ice, extra hot, cup sleeve..."
            />
          </section>

          {/* Live Breakdown */}
          <div className="co-price-breakdown">
            <div>
              <span>Base: ${breakdown.base.toFixed(2)}</span>
              <span>Size: +${breakdown.sizeDelta.toFixed(2)}</span>
              <span>Milk: +${breakdown.milkDelta.toFixed(2)}</span>
              <span>Add-ons: +${breakdown.extrasDelta.toFixed(2)}</span>
            </div>
            <strong>${breakdown.unitPrice.toFixed(2)}</strong>
          </div>

          {readyNotice && (
            <div className="co-ready-toast" role="status">
              ✓ Your coffee is ready to order!
            </div>
          )}
        </div>

        <div className="co-modal-footer">
          <button
            type="button"
            className="co-primary-btn co-primary-btn--wide"
            onClick={handleAddCustomized}
          >
            <span>Add to Cart – ${breakdown.unitPrice.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CustomizeCoffeeModal({ product, onClose }) {
  if (!product) return null;
  return (
    <CustomizeCoffeeModalContent
      key={product.id}
      product={product}
      onClose={onClose}
    />
  );
}