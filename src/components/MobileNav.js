"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "الرئيسية", icon: "⌂" },
  { href: "/menu", label: "المنيو", icon: "☕" },
  { href: "/about", label: "من نحن", icon: "✦" },
  { href: "/contact", label: "تواصل", icon: "✉" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="mobile-bottom-nav" aria-label="التنقل على الموبايل">
      {items.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={active ? "is-active" : undefined}
          >
            <span aria-hidden="true" style={{ fontSize: "1.1rem" }}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}