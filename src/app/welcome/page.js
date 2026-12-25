"use client";

import Link from "next/link";
import Image from "next/image";

export default function WelcomePage() {
  return (
    <section className="co-screen co-welcome">
      <div className="co-welcome__top">
        <span className="co-brand-pill">PRESSO</span>
        <Link href="/home" className="co-skip-link">
          Skip
        </Link>
      </div>

      <div className="co-welcome__copy">
        <h1 className="co-welcome__title">
          Good Coffee,
          <br />
          Good Mood
        </h1>
        <p className="co-welcome__subtitle">
          Discover the best coffee, made for you.
        </p>
      </div>

      <div className="co-welcome__hero-wrap">
        <div className="co-welcome__hero">
          <Image
            src="/images/cappuccino art latte glass golden light.jpg"
            alt="Handcrafted cappuccino in a ceramic cup"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 480px"
          />
        </div>
      </div>

      <div className="co-welcome__dots" aria-hidden="true">
        <span className="is-active" />
        <span />
        <span />
      </div>

      <Link href="/home" className="co-primary-btn">
        <span>Get Started</span>
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}