"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "presso_store_state_v1";

export const COFFEE_PRODUCTS = [
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "Cappuccino",
    subtitle: "With Oat Milk",
    description:
      "A classic cappuccino with rich espresso, steamed milk, and a smooth layer of foam.",
    basePrice: 3.45,
    rating: 4.8,
    reviews: 230,
    popular: true,
    special: false,
    image: "/images/cappuccino art latte glass golden light.jpg",
  },
  {
    id: "caramel-latte",
    name: "Caramel Latte",
    category: "Latte",
    subtitle: "Smooth & Sweet",
    description:
      "Velvety espresso layered with silky milk and a warm buttery caramel finish.",
    basePrice: 4.25,
    rating: 4.9,
    reviews: 184,
    popular: true,
    special: false,
    image: "/images/luxury coffee cup burgundy background editorial photography.jpg",
  },
  {
    id: "flat-white",
    name: "Flat White",
    category: "Latte",
    subtitle: "Bold & Smooth",
    description:
      "The perfect balance of bold double ristretto and micro-foamed milk.",
    basePrice: 3.85,
    rating: 4.7,
    reviews: 142,
    popular: false,
    special: true,
    image: "/images/dark burgundy coffee cup close up moody lighting.jpg",
  },
  {
    id: "espresso",
    name: "Espresso",
    category: "Espresso",
    subtitle: "Single Shot",
    description:
      "Concentrated dark-roast extraction with crema, cacao notes, and clean finish.",
    basePrice: 2.25,
    rating: 4.9,
    reviews: 310,
    popular: false,
    special: true,
    image: "/images/espresso cup gold spoon dark wood moody.jpg",
  },
  {
    id: "americano",
    name: "Americano",
    category: "Americano",
    subtitle: "Crisp & Balanced",
    description:
      "Rich espresso shots lengthened with hot water for an aromatic everyday cup.",
    basePrice: 2.95,
    rating: 4.6,
    reviews: 96,
    popular: false,
    special: true,
    image: "/images/espresso cup top view dark background.jpg",
  },
];

export const SIZE_OPTIONS = [
  { id: "Small", label: "Small", oz: "8 oz", delta: 0 },
  { id: "Medium", label: "Medium", oz: "12 oz", delta: 0.5 },
  { id: "Large", label: "Large", oz: "16 oz", delta: 0.9 },
];

export const MILK_OPTIONS = [
  { id: "Regular Milk", label: "Regular Milk", delta: 0 },
  { id: "Skimmed Milk", label: "Skimmed Milk", delta: 0 },
  { id: "Oat Milk", label: "Oat Milk", delta: 0.5 },
  { id: "Almond Milk", label: "Almond Milk", delta: 0.5 },
  { id: "Soy Milk", label: "Soy Milk", delta: 0.5 },
  { id: "No Milk", label: "No Milk", delta: 0 },
];

export const SUGAR_OPTIONS = [
  { id: "No Sugar", label: "No Sugar" },
  { id: "25%", label: "25%" },
  { id: "50%", label: "50%" },
  { id: "75%", label: "75%" },
  { id: "100%", label: "100%" },
];

export const EXTRA_OPTIONS = [
  { id: "Extra Espresso Shot", label: "Extra Espresso Shot", delta: 0.75 },
  { id: "Caramel Syrup", label: "Caramel Syrup", delta: 0.6 },
  { id: "Vanilla Syrup", label: "Vanilla Syrup", delta: 0.6 },
  { id: "Chocolate Syrup", label: "Chocolate Syrup", delta: 0.6 },
  { id: "Whipped Cream", label: "Whipped Cream", delta: 0.5 },
  { id: "Extra Foam", label: "Extra Foam", delta: 0.35 },
];

export function calculateItemUnitPrice({
  basePrice = 0,
  size = "Medium",
  milk = "Regular Milk",
  extras = [],
}) {
  const sizeDelta = SIZE_OPTIONS.find((s) => s.id === size)?.delta ?? 0;
  const milkDelta = MILK_OPTIONS.find((m) => m.id === milk)?.delta ?? 0;
  const extrasDelta = (extras || []).reduce((sum, extraId) => {
    const found = EXTRA_OPTIONS.find((e) => e.id === extraId);
    return sum + (found?.delta ?? 0);
  }, 0);

  return Number((basePrice + sizeDelta + milkDelta + extrasDelta).toFixed(2));
}

export function buildCartSignature(item) {
  const extrasKey = [...(item.extras || [])].sort().join(",");
  const sugarKey = item.sugarLevel || "100%";
  const noteKey = (item.specialRequest || "").trim().toLowerCase();
  return `${item.productId}|${item.size || "Medium"}|${item.milk || "Regular Milk"}|${sugarKey}|${extrasKey}|${noteKey}`;
}

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [favorites, setFavorites] = useState(["cappuccino"]);
  const [cart, setCart] = useState([
    {
      uid: "seed-1",
      productId: "cappuccino",
      name: "Cappuccino",
      image: "/images/cappuccino art latte glass golden light.jpg",
      size: "Medium",
      milk: "Oat Milk",
      sugarLevel: "100%",
      extras: [],
      specialRequest: "",
      unitPrice: 4.45,
      qty: 1,
      signature: "cappuccino|Medium|Oat Milk|100%||",
    },
  ]);
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [address, setAddress] = useState({
    label: "Home",
    line: "123 Coffee Street, Borg El Arab",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.favorites)) setFavorites(parsed.favorites);
          if (Array.isArray(parsed.cart)) setCart(parsed.cart);
          if (typeof parsed.promoCode === "string") setPromoCode(parsed.promoCode);
          if (typeof parsed.discountRate === "number")
            setDiscountRate(parsed.discountRate);
          if (parsed.address) setAddress(parsed.address);
          if (parsed.deliveryMethod) setDeliveryMethod(parsed.deliveryMethod);
          if (parsed.paymentMethod) setPaymentMethod(parsed.paymentMethod);
          if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        }
      } catch {
        // ignore storage errors
      } finally {
        if (active) setHydrated(true);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          favorites,
          cart,
          promoCode,
          discountRate,
          address,
          deliveryMethod,
          paymentMethod,
          orders,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [
    hydrated,
    favorites,
    cart,
    promoCode,
    discountRate,
    address,
    deliveryMethod,
    paymentMethod,
    orders,
  ]);

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (item) => {
    const normalized = {
      ...item,
      size: item.size || "Medium",
      milk: item.milk || "Regular Milk",
      sugarLevel: item.sugarLevel || "100%",
      extras: Array.isArray(item.extras) ? item.extras : [],
      specialRequest: (item.specialRequest || "").trim(),
      qty: item.qty || 1,
    };
    const signature = buildCartSignature(normalized);

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => (entry.signature || buildCartSignature(entry)) === signature
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          qty: next[existingIndex].qty + normalized.qty,
        };
        return next;
      }
      return [
        ...prev,
        {
          ...normalized,
          uid: `${signature}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          signature,
        },
      ];
    });
  };

  const updateQty = (uid, delta) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.uid === uid ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  };

  const removeFromCart = (uid) => {
    setCart((prev) => prev.filter((entry) => entry.uid !== uid));
  };

  const applyPromoCode = (code) => {
    const clean = code.trim().toUpperCase();
    setPromoCode(clean);
    if (clean === "PRESSO10") {
      setDiscountRate(0.1);
      return { ok: true, message: "10% promo applied." };
    }
    setDiscountRate(0);
    return { ok: false, message: "Try PRESSO10 for 10% off." };
  };

  const subtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0),
    [cart]
  );

  const discountAmount = useMemo(
    () => subtotal * discountRate,
    [subtotal, discountRate]
  );

  const deliveryFee = useMemo(() => {
    if (cart.length === 0) return 0;
    return deliveryMethod === "express" ? 2.99 : 1.5;
  }, [cart.length, deliveryMethod]);

  const total = useMemo(
    () => Math.max(0, subtotal - discountAmount + deliveryFee),
    [subtotal, discountAmount, deliveryFee]
  );

  const placeOrder = async (customerName = "") => {
    const orderId = `COF${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      estimatedWindow: deliveryMethod === "express" ? "10–15 min" : "25–30 min",
      statusStep: 1,
      items: cart,
      address,
      deliveryMethod,
      paymentMethod,
      subtotal,
      discountAmount,
      deliveryFee,
      total,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);

    try {
      const res = await fetch("/api/orders/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: newOrder.id,
          customerName,
          items: newOrder.items,
          subtotal: newOrder.subtotal,
          discount: newOrder.discountAmount,
          deliveryFee: newOrder.deliveryFee,
          total: newOrder.total,
          paymentMethod: newOrder.paymentMethod,
          deliveryMode: newOrder.deliveryMethod,
        }),
      });
      const data = await res.json().catch(() => ({}));
      return { ...newOrder, notified: Boolean(res.ok && data?.ok) };
    } catch {
      return { ...newOrder, notified: false };
    }
  };

  const value = {
    favorites,
    toggleFavorite,
    cart,
    cartCount: cart.reduce((sum, item) => sum + item.qty, 0),
    addToCart,
    updateQty,
    removeFromCart,
    promoCode,
    discountRate,
    applyPromoCode,
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    address,
    setAddress,
    deliveryMethod,
    setDeliveryMethod,
    paymentMethod,
    setPaymentMethod,
    orders,
    placeOrder,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}