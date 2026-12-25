"use client";

import Link from "next/link";
import Image from "next/image";
import { useOrder } from "@/context/OrderContext";

function getTimeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

export default function HomeHeader({
  userName = "",
  avatarSrc = "/icons/apple-touch-icon.png",
  branchLabel,
  onSelectBranch,
}) {
  const { cartCount, address } = useOrder();
  const greeting = getTimeGreeting();
  const locationText = branchLabel || address?.label || "Presso Roastery";

  return (
    <header className="co-home-header">
      <div className="co-home-header__bar">
        <div className="co-home-header__left">
          <Link
            href="/profile"
            className="co-avatar-btn"
            aria-label={userName ? `${userName} profile` : "Open profile"}
          >
            <Image
              src={avatarSrc}
              alt={userName || "Default profile avatar"}
              width={40}
              height={40}
              className="co-avatar-btn__img"
            />
          </Link>

          {typeof onSelectBranch === "function" ? (
            <button
              type="button"
              className="co-location-pill"
              onClick={onSelectBranch}
              aria-label={`Current branch: ${locationText}`}
            >
              <span className="co-location-pill__pin" aria-hidden="true">
                ⌖
              </span>
              <span className="co-location-pill__text">{locationText}</span>
            </button>
          ) : (
            <div
              className="co-location-pill"
              aria-label={`Current branch: ${locationText}`}
              data-branch-selectable="future"
            >
              <span className="co-location-pill__pin" aria-hidden="true">
                ⌖
              </span>
              <span className="co-location-pill__text">{locationText}</span>
            </div>
          )}
        </div>

        <Link
          href="/cart"
          className="co-cart-btn"
          aria-label={`Shopping cart with ${cartCount} items`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          {cartCount > 0 && (
            <span className="co-cart-badge" aria-hidden="true">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      <div className="co-greeting">
        <h1 className="co-greeting__title">{greeting}</h1>
        <p className="co-greeting__subtitle">What would you like today?</p>
      </div>
    </header>
  );
}