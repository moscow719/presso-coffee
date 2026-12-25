"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useOrder } from "@/context/OrderContext";

const STAGES = [
  "Order Confirmed",
  "Preparing Your Order",
  "On the Way",
  "Delivered",
];

export default function OrderTrackingPage() {
  const params = useParams();
  const { orders } = useOrder();
  const [manualStep, setManualStep] = useState(null);
  const [supportOpen, setSupportOpen] = useState(false);

  const order = useMemo(() => {
    if (!orders || orders.length === 0) return null;
    return orders.find((o) => o.id === params?.orderId) || orders[0];
  }, [orders, params?.orderId]);

  if (!order) {
    return (
      <section className="co-screen co-tracking">
        <div className="co-topbar">
          <Link href="/home" className="co-icon-btn" aria-label="Back to Home">
            ←
          </Link>
          <h1 className="co-topbar__title">Order Tracking</h1>
          <span className="co-topbar__spacer" />
        </div>

        <div className="co-empty-card">
          <h2>No active order found</h2>
          <p>Place an order from your cart to track it here.</p>
          <Link href="/home" className="co-primary-btn">
            <span>Browse Coffee</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    );
  }

  const activeStep = Math.min(
    STAGES.length,
    Math.max(1, manualStep ?? order.statusStep ?? 1)
  );

  const progressPercent = ((activeStep - 1) / (STAGES.length - 1)) * 100;

  return (
    <section className="co-screen co-tracking">
      {/* Top Bar */}
      <div className="co-topbar">
        <Link href="/home" className="co-icon-btn" aria-label="Back to Home">
          ←
        </Link>
        <h1 className="co-topbar__title">Order Tracking</h1>
        <span className="co-order-id">#{order.id}</span>
      </div>

      {/* ETA Hero Card */}
      <div className="co-eta-card">
        <div>
          <span className="co-eta-label">Estimated Delivery</span>
          <strong className="co-eta-time">{order.estimatedWindow}</strong>
          <p className="co-eta-sub">
            Delivering to {order.address?.label || "Home"}
          </p>
        </div>
        <div className="co-eta-badge" aria-hidden="true">
          🛵
        </div>
      </div>

      {/* 4-Stage Timeline */}
      <div className="co-card-block">
        <div className="co-timeline-bar" aria-hidden="true">
          <div
            className="co-timeline-bar__fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <ol className="co-timeline-steps">
          {STAGES.map((label, idx) => {
            const stepNum = idx + 1;
            const done = stepNum <= activeStep;
            const current = stepNum === activeStep;
            return (
              <li
                key={label}
                className={`co-timeline-step ${done ? "is-done" : ""} ${
                  current ? "is-current" : ""
                }`}
              >
                <span className="co-timeline-dot">{done ? "✓" : stepNum}</span>
                <small>{label}</small>
              </li>
            );
          })}
        </ol>

        <div className="co-sim-row">
          <button
            type="button"
            className="co-secondary-btn"
            onClick={() =>
              setManualStep((prev) => {
                const curr = prev ?? order.statusStep ?? 1;
                return curr >= STAGES.length ? 1 : curr + 1;
              })
            }
          >
            Advance Status (Demo)
          </button>
        </div>
      </div>

      {/* Order Details */}
      <div className="co-card-block">
        <div className="co-card-block__head">
          <h2>Order Details</h2>
          <span>{order.items?.length || 0} items</span>
        </div>

        <ul className="co-order-items">
          {(order.items || []).map((item) => (
            <li key={item.uid} className="co-order-item">
              <div className="co-order-item__img">
                <Image src={item.image} alt={item.name} fill sizes="56px" />
              </div>
              <div className="co-order-item__meta">
                <strong>{item.name}</strong>
                <small>
                  {[item.size, item.milk, ...(item.extras || [])]
                    .filter(Boolean)
                    .join(" • ")}{" "}
                  × {item.qty}
                </small>
              </div>
              <strong>${(item.unitPrice * item.qty).toFixed(2)}</strong>
            </li>
          ))}
        </ul>

        <div className="co-summary-divider" />
        <div className="co-summary-row co-summary-row--total">
          <span>Total Paid</span>
          <strong>${Number(order.total || 0).toFixed(2)}</strong>
        </div>
      </div>

      {/* Customer Support */}
      <div className="co-support-card">
        <div>
          <h2>Need Help?</h2>
          <p>Contact our support team — we&apos;re here to help you.</p>
        </div>
        <button
          type="button"
          className="co-secondary-btn"
          onClick={() => setSupportOpen((v) => !v)}
        >
          {supportOpen ? "Hide" : "Support"}
        </button>
      </div>

      {supportOpen && (
        <div className="co-support-note">
          Order reference <strong>#{order.id}</strong> is active. Reach us at{" "}
          <span>support@presso.coffee</span> for live rider assistance.
        </div>
      )}
    </section>
  );
}