"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useOrder } from "@/context/OrderContext";

export default function CartPage() {
  const {
    cart,
    updateQty,
    removeFromCart,
    promoCode,
    discountAmount,
    applyPromoCode,
    subtotal,
    deliveryFee,
    total,
  } = useOrder();

  const [codeInput, setCodeInput] = useState(promoCode || "");
  const [promoStatus, setPromoStatus] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setPromoStatus(res);
  };

  return (
    <section className="co-screen co-cart">
      {/* Top Bar */}
      <div className="co-topbar">
        <Link href="/home" className="co-icon-btn" aria-label="Back to Home">
          ←
        </Link>
        <h1 className="co-topbar__title">My Cart</h1>
        <button
          type="button"
          className="co-text-btn"
          onClick={() => setEditMode((prev) => !prev)}
        >
          {editMode ? "Done" : "Edit"}
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="co-empty-card">
          <h2>Your cart is empty</h2>
          <p>Pick a handcrafted coffee to start your order.</p>
          <Link href="/home" className="co-primary-btn">
            <span>Browse Coffee</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <ul className="co-cart-list">
            {cart.map((item) => {
              const lineTotal = item.unitPrice * item.qty;
              const customMeta = [
                item.size,
                item.milk,
                ...(item.extras || []),
              ]
                .filter(Boolean)
                .join(" • ");

              return (
                <li key={item.uid} className="co-cart-item">
                  <div className="co-cart-item__img">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="76px"
                    />
                  </div>

                  <div className="co-cart-item__info">
                    <div className="co-cart-item__top">
                      <h2>{item.name}</h2>
                      <strong>${lineTotal.toFixed(2)}</strong>
                    </div>
                    <p className="co-cart-item__meta">{customMeta}</p>

                    <div className="co-cart-item__actions">
                      <div className="co-qty-box co-qty-box--sm">
                        <button
                          type="button"
                          onClick={() => updateQty(item.uid, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.uid, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>

                      {editMode && (
                        <button
                          type="button"
                          className="co-remove-btn"
                          onClick={() => removeFromCart(item.uid)}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Promo Code */}
          <form className="co-promo-box" onSubmit={handleApplyPromo}>
            <label htmlFor="promo-input" className="sr-only">
              Promo code
            </label>
            <input
              id="promo-input"
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Have a promo code? (Try PRESSO10)"
            />
            <button type="submit" className="co-secondary-btn">
              Apply
            </button>
          </form>
          {promoStatus && (
            <p
              className={`co-promo-msg ${promoStatus.ok ? "is-ok" : "is-warn"}`}
            >
              {promoStatus.message}
            </p>
          )}

          {/* Summary */}
          <div className="co-summary-card">
            <div className="co-summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            {discountAmount > 0 && (
              <div className="co-summary-row is-discount">
                <span>Discount ({promoCode})</span>
                <strong>−${discountAmount.toFixed(2)}</strong>
              </div>
            )}
            <div className="co-summary-row">
              <span>Delivery Fee</span>
              <strong>${deliveryFee.toFixed(2)}</strong>
            </div>
            <div className="co-summary-divider" />
            <div className="co-summary-row co-summary-row--total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </div>

          {/* Checkout CTA */}
          <Link href="/checkout" className="co-primary-btn co-primary-btn--wide">
            <span>Proceed to Checkout</span>
            <strong>${total.toFixed(2)}</strong>
          </Link>
        </>
      )}
    </section>
  );
}