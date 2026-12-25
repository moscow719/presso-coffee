"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOrder } from "@/context/OrderContext";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    address,
    setAddress,
    deliveryMethod,
    setDeliveryMethod,
    paymentMethod,
    setPaymentMethod,
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    placeOrder,
  } = useOrder();

  const [editingAddress, setEditingAddress] = useState(false);
  const [labelInput, setLabelInput] = useState(address.label || "Home");
  const [lineInput, setLineInput] = useState(address.line || "");
  const [customerName, setCustomerName] = useState("");
  const [cardLast4, setCardLast4] = useState("4242");
  const [submitting, setSubmitting] = useState(false);
  const [notifyWarning, setNotifyWarning] = useState("");

  const saveAddress = (e) => {
    e.preventDefault();
    if (!lineInput.trim()) return;
    setAddress({
      label: labelInput.trim() || "Home",
      line: lineInput.trim(),
    });
    setEditingAddress(false);
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);
    setNotifyWarning("");

    try {
      const created = await placeOrder(customerName.trim());
      if (created?.notified === false) {
        setNotifyWarning(
          "Order saved locally, but Telegram notification did not confirm."
        );
      }
      router.push(`/tracking/${created.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="co-screen co-checkout">
      {/* Top Bar */}
      <div className="co-topbar">
        <Link href="/cart" className="co-icon-btn" aria-label="Back to Cart">
          ←
        </Link>
        <h1 className="co-topbar__title">Checkout</h1>
        <span className="co-topbar__spacer" />
      </div>

      {cart.length === 0 ? (
        <div className="co-empty-card">
          <h2>No items to checkout</h2>
          <p>Add coffee to your cart first.</p>
          <Link href="/home" className="co-primary-btn">
            <span>Go to Home</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : (
        <>
          {/* Customer Name */}
          <section className="co-card-block" aria-labelledby="customer-heading">
            <div className="co-card-block__head">
              <h2 id="customer-heading">Customer Name</h2>
            </div>
            <div className="co-address-form">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Optional name for order receipt"
                aria-label="Customer name"
              />
            </div>
          </section>

          {/* Delivery Address */}
          <section className="co-card-block" aria-labelledby="addr-heading">
            <div className="co-card-block__head">
              <h2 id="addr-heading">Delivery Address</h2>
              <button
                type="button"
                className="co-text-btn"
                onClick={() => {
                  setLabelInput(address.label);
                  setLineInput(address.line);
                  setEditingAddress((v) => !v);
                }}
              >
                {editingAddress ? "Cancel" : "Change"}
              </button>
            </div>

            {editingAddress ? (
              <form className="co-address-form" onSubmit={saveAddress}>
                <input
                  type="text"
                  value={labelInput}
                  onChange={(e) => setLabelInput(e.target.value)}
                  placeholder="Label (e.g. Home, Work)"
                  aria-label="Address label"
                />
                <input
                  type="text"
                  value={lineInput}
                  onChange={(e) => setLineInput(e.target.value)}
                  placeholder="Street, building, city"
                  aria-label="Street address"
                  required
                />
                <button type="submit" className="co-secondary-btn">
                  Save Address
                </button>
              </form>
            ) : (
              <div className="co-address-row">
                <span className="co-pin" aria-hidden="true">
                  ⌖
                </span>
                <div>
                  <strong>{address.label}</strong>
                  <p>{address.line}</p>
                </div>
              </div>
            )}
          </section>

          {/* Delivery Options */}
          <section className="co-card-block" aria-labelledby="deliv-heading">
            <h2 id="deliv-heading">Delivery Option</h2>
            <div className="co-choice-list">
              <button
                type="button"
                className={`co-choice-card ${deliveryMethod === "standard" ? "is-selected" : ""}`}
                onClick={() => setDeliveryMethod("standard")}
              >
                <div>
                  <strong>Standard Delivery</strong>
                  <small>25–30 min</small>
                </div>
                <strong>$1.50</strong>
              </button>

              <button
                type="button"
                className={`co-choice-card ${deliveryMethod === "express" ? "is-selected" : ""}`}
                onClick={() => setDeliveryMethod("express")}
              >
                <div>
                  <strong>Express Delivery</strong>
                  <small>10–15 min</small>
                </div>
                <strong>$2.99</strong>
              </button>
            </div>
          </section>

          {/* Payment Methods */}
          <section className="co-card-block" aria-labelledby="pay-heading">
            <h2 id="pay-heading">Payment Method</h2>
            <div className="co-choice-list">
              <button
                type="button"
                className={`co-choice-card ${paymentMethod === "card" ? "is-selected" : ""}`}
                onClick={() => setPaymentMethod("card")}
              >
                <div>
                  <strong>Credit / Debit Card</strong>
                  <small>•••• •••• •••• {cardLast4}</small>
                </div>
                <span className="co-radio" aria-hidden="true" />
              </button>

              {paymentMethod === "card" && (
                <div className="co-card-last4">
                  <label htmlFor="card-last4">Last 4 digits</label>
                  <input
                    id="card-last4"
                    type="text"
                    maxLength={4}
                    value={cardLast4}
                    onChange={(e) =>
                      setCardLast4(
                        e.target.value.replace(/\D/g, "").slice(0, 4) || "4242"
                      )
                    }
                  />
                </div>
              )}

              <button
                type="button"
                className={`co-choice-card ${paymentMethod === "cash" ? "is-selected" : ""}`}
                onClick={() => setPaymentMethod("cash")}
              >
                <div>
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives</small>
                </div>
                <span className="co-radio" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Order Summary */}
          <div className="co-summary-card">
            <div className="co-summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            {discountAmount > 0 && (
              <div className="co-summary-row is-discount">
                <span>Discount</span>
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

          {notifyWarning ? <p className="co-secure-note">{notifyWarning}</p> : null}

          <button
            type="button"
            className="co-primary-btn co-primary-btn--wide"
            onClick={handlePlaceOrder}
            disabled={submitting}
          >
            <span>{submitting ? "Placing Order..." : "Place Order"}</span>
            <strong>${total.toFixed(2)}</strong>
          </button>

          <p className="co-secure-note">Your payment is 100% secure</p>
        </>
      )}
    </section>
  );
}