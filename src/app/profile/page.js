"use client";

import Link from "next/link";
import { COFFEE_PRODUCTS, useOrder } from "@/context/OrderContext";

export default function ProfilePage() {
  const { address, favorites, orders, cartCount } = useOrder();
  const favProducts = COFFEE_PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <section className="co-screen co-profile">
      <div className="co-topbar">
        <Link href="/home" className="co-icon-btn" aria-label="Back to Home">
          ←
        </Link>
        <h1 className="co-topbar__title">Profile</h1>
        <Link href="/welcome" className="co-text-btn">
          Intro
        </Link>
      </div>

      <div className="co-card-block">
        <div className="co-profile-head">
          <div className="co-avatar" aria-hidden="true">
            P
          </div>
          <div>
            <h2>Isha</h2>
            <p>{address?.label || "Home"} • {address?.line}</p>
          </div>
        </div>
      </div>

      <div className="co-stats-grid">
        <div className="co-stat-box">
          <strong>{orders.length}</strong>
          <span>Orders</span>
        </div>
        <div className="co-stat-box">
          <strong>{favorites.length}</strong>
          <span>Favorites</span>
        </div>
        <div className="co-stat-box">
          <strong>{cartCount}</strong>
          <span>In Cart</span>
        </div>
      </div>

      <div className="co-card-block">
        <div className="co-card-block__head">
          <h2>Saved Favorites</h2>
          <Link href="/home" className="co-text-btn">
            Browse
          </Link>
        </div>

        {favProducts.length === 0 ? (
          <p className="co-empty">No saved drinks yet.</p>
        ) : (
          <ul className="co-order-items">
            {favProducts.map((item) => (
              <li key={item.id} className="co-order-item">
                <div className="co-order-item__meta">
                  <strong>{item.name}</strong>
                  <small>{item.subtitle}</small>
                </div>
                <Link href={`/product/${item.id}`} className="co-link-sm">
                  Order
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="co-card-block">
        <div className="co-card-block__head">
          <h2>Recent Orders</h2>
          <Link href="/cart" className="co-text-btn">
            Cart
          </Link>
        </div>

        {orders.length === 0 ? (
          <p className="co-empty">No orders placed yet.</p>
        ) : (
          <ul className="co-order-items">
            {orders.map((order) => (
              <li key={order.id} className="co-order-item">
                <div className="co-order-item__meta">
                  <strong>#{order.id}</strong>
                  <small>{order.estimatedWindow} • {order.items?.length || 0} items</small>
                </div>
                <Link href={`/tracking/${order.id}`} className="co-link-sm">
                  Track
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}