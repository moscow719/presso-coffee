"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOrder } from "@/context/OrderContext";

export default function AppBottomNav() {
  const pathname = usePathname();
  const { cartCount } = useOrder();

  const items = [
    { href: "/home", label: "Home", match: (p) => p === "/" || p.startsWith("/home") || p.startsWith("/product") },
    { href: "/cart", label: cartCount > 0 ? `Order (${cartCount})` : "Order", match: (p) => p.startsWith("/cart") || p.startsWith("/checkout") || p.startsWith("/tracking") },
    { href: "/rewards", label: "Rewards", match: (p) => p.startsWith("/rewards") },
    { href: "/profile", label: "Profile", match: (p) => p.startsWith("/profile") },
  ];

  return (
    <nav className="co-bottom-nav" aria-label="Bottom Navigation">
      {items.map((item) => {
        const active = item.match(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={active ? "is-active" : undefined}
          >
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}