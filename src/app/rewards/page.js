"use client";

import Link from "next/link";
import { useOrder } from "@/context/OrderContext";

const REWARDS = [
  { id: "r1", title: "Free Extra Shot", points: 120, note: "Applied automatically on Espresso & Latte" },
  { id: "r2", title: "Oat Milk Upgrade", points: 180, note: "Smooth plant-based foam at zero extra cost" },
  { id: "r3", title: "10% Off Next Order", points: 250, note: "Use promo code PRESSO10 at Cart" },
];

export default function RewardsPage() {
  const { orders, favorites } = useOrder();
  const points = 240 + orders.length * 45 + favorites.length * 10;

  return (
    <section className="co-screen co-rewards">
      <div className="co-topbar">
        <Link href="/home" className="co-icon-btn" aria-label="Back to Home">
          ←
        </Link>
        <h1 className="co-topbar__title">Rewards</h1>
        <span className="co-order-id">{points} pts</span>
      </div>

      <div className="co-eta-card">
        <div>
          <span className="co-eta-label">Presso Gold Tier</span>
          <strong className="co-eta-time">{points} Points</strong>
          <p className="co-eta-sub">Earn 45 pts on every completed order.</p>
        </div>
        <div className="co-eta-badge" aria-hidden="true">
          ★
        </div>
      </div>

      <div className="co-card-block">
        <div className="co-card-block__head">
          <h2>Available Perks</h2>
          <Link href="/cart" className="co-text-btn">
            Use in Cart
          </Link>
        </div>

        <ul className="co-order-items">
          {REWARDS.map((perk) => {
            const unlocked = points >= perk.points;
            return (
              <li key={perk.id} className="co-order-item">
                <div className="co-order-item__meta">
                  <strong>{perk.title}</strong>
                  <small>{perk.note}</small>
                </div>
                <span className={`co-perk-pill ${unlocked ? "is-ready" : ""}`}>
                  {unlocked ? "Unlocked" : `${perk.points} pts`}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}