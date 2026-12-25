"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const SIZES = ["S", "M", "L"];
const MILKS = [
  { id: "dairy", label: "حليب عادي", price: 0 },
  { id: "oat", label: "شوفان", price: 15 },
  { id: "almond", label: "لوز", price: 15 },
];

export default function MobileAppView({ categories = [], images = {} }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);
  const [size, setSize] = useState("M");
  const [milk, setMilk] = useState("dairy");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const allItems = useMemo(() => {
    return categories.flatMap((cat) =>
      (cat.items || []).map((item) => ({
        ...item,
        categoryId: cat.id,
        categoryTitle: cat.title,
        imageSrc: item.image?.src || images[item.id]?.src || "/images/cappuccino art latte glass golden light.jpg",
      }))
    );
  }, [categories, images]);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesCat = activeCategory === "all" || item.categoryId === activeCategory;
      const matchesQuery =
        !query.trim() ||
        item.name.toLowerCase().includes(query.trim().toLowerCase()) ||
        (item.description || "").toLowerCase().includes(query.trim().toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [allItems, activeCategory, query]);

  const popularItems = filteredItems.slice(0, 4);
  const specialItems = filteredItems.slice(4, 8);

  const openItemModal = (item) => {
    setSelectedItem(item);
    setSize("M");
    setMilk("dairy");
  };

  const addToCart = () => {
    if (!selectedItem) return;
    const milkObj = MILKS.find((m) => m.id === milk) || MILKS[0];
    const basePrice = typeof selectedItem.priceNumber === "number" ? selectedItem.priceNumber : 65;
    const sizeDelta = size === "L" ? 15 : size === "S" ? -5 : 0;
    const unitPrice = Math.max(25, basePrice + sizeDelta + milkObj.price);

    setCart((prev) => [
      ...prev,
      {
        uid: `${selectedItem.id}-${size}-${milk}-${Date.now()}`,
        name: selectedItem.name,
        size,
        milk: milkObj.label,
        price: unitPrice,
        imageSrc: selectedItem.imageSrc,
      },
    ]);
    setSelectedItem(null);
    setCartOpen(true);
  };

  const cartTotal = cart.reduce((sum, entry) => sum + entry.price, 0);

  return (
    <div className="m-app">
      {/* Header */}
      <div className="m-app__top">
        <div>
          <span className="m-app__eyebrow">PRESSO • MOBILE</span>
          <h1 className="m-app__greeting">صباح الخير يا فتحي ☕</h1>
        </div>
        <button
          type="button"
          className="m-cart-pill"
          onClick={() => setCartOpen(true)}
          aria-label="فتح السلة"
        >
          <span>السلة</span>
          <strong>{cart.length}</strong>
        </button>
      </div>

      {/* Search */}
      <div className="m-search">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن مشروبك المفضل..."
          aria-label="ابحث عن مشروب"
        />
      </div>

      {/* Category Chips */}
      <div className="m-cats" role="tablist" aria-label="تصنيفات المشروبات">
        <button
          type="button"
          className={`m-cat-chip ${activeCategory === "all" ? "is-active" : ""}`}
          onClick={() => setActiveCategory("all")}
        >
          الكل
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`m-cat-chip ${activeCategory === cat.id ? "is-active" : ""}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Popular Now */}
      <section className="m-block">
        <div className="m-block__head">
          <h2>الأكثر طلباً</h2>
          <Link href="/menu">عرض الكل</Link>
        </div>
        <div className="m-grid-2">
          {popularItems.map((item) => (
            <article key={item.id} className="m-card" onClick={() => openItemModal(item)}>
              <div className="m-card__img">
                <Image src={item.imageSrc} alt={item.name} fill sizes="50vw" />
              </div>
              <div className="m-card__body">
                <h3>{item.name}</h3>
                <p>{item.description || "تحميص متوازن"}</p>
                <div className="m-card__foot">
                  <span>{item.price || "قريباً"}</span>
                  <span className="m-plus">+</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Special For You */}
      {specialItems.length > 0 && (
        <section className="m-block">
          <div className="m-block__head">
            <h2>مختار ليك</h2>
            <Link href="/menu">المنيو</Link>
          </div>
          <div className="m-list">
            {specialItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="m-row-card"
                onClick={() => openItemModal(item)}
              >
                <div className="m-row-card__img">
                  <Image src={item.imageSrc} alt={item.name} fill sizes="80px" />
                </div>
                <div className="m-row-card__info">
                  <h3>{item.name}</h3>
                  <p>{item.description || "مذاق غني وناعم"}</p>
                  <strong>{item.price || "قريباً"}</strong>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Item Customization Sheet */}
      {selectedItem && (
        <div className="m-sheet-backdrop" onClick={() => setSelectedItem(null)}>
          <div className="m-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="m-sheet__head">
              <h3>{selectedItem.name}</h3>
              <button type="button" onClick={() => setSelectedItem(null)}>✕</button>
            </div>
            <p className="m-sheet__desc">{selectedItem.description}</p>

            <div className="m-opt-group">
              <span>الحجم</span>
              <div className="m-opt-row">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={size === s ? "is-selected" : ""}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="m-opt-group">
              <span>نوع الحليب</span>
              <div className="m-opt-row">
                {MILKS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={milk === m.id ? "is-selected" : ""}
                    onClick={() => setMilk(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className="m-cta" onClick={addToCart}>
              إضافة إلى السلة
            </button>
          </div>
        </div>
      )}

      {/* Cart Sheet */}
      {cartOpen && (
        <div className="m-sheet-backdrop" onClick={() => setCartOpen(false)}>
          <div className="m-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="m-sheet__head">
              <h3>سلة الطلبات ({cart.length})</h3>
              <button type="button" onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="m-sheet__desc">السلة فاضية — اضغط على أي مشروب لتخصيصه.</p>
            ) : (
              <>
                <div className="m-cart-list">
                  {cart.map((entry) => (
                    <div key={entry.uid} className="m-cart-item">
                      <div>
                        <strong>{entry.name}</strong>
                        <small>{entry.size} • {entry.milk}</small>
                      </div>
                      <span>{entry.price} ج.م</span>
                    </div>
                  ))}
                </div>
                <div className="m-cart-total">
                  <span>الإجمالي التقديري</span>
                  <strong>{cartTotal} ج.م</strong>
                </div>
                <Link href="/contact" className="m-cta" onClick={() => setCartOpen(false)}>
                  إتمام الطلب / تواصل
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}