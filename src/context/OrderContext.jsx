"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

export const CURRENCY_CONFIG = {
  code: "USD",
  symbol: "$",
  rate: 1,
};

export const SIZE_OPTIONS = [
  { id: "Small", label: "Small", priceDelta: -0.5 },
  { id: "Medium", label: "Medium", priceDelta: 0 },
  { id: "Large", label: "Large", priceDelta: 0.75 },
];

export const MILK_OPTIONS = [
  { id: "Regular Milk", label: "Regular Milk", priceDelta: 0 },
  { id: "Oat Milk", label: "Oat Milk", priceDelta: 0.75 },
  { id: "Almond Milk", label: "Almond Milk", priceDelta: 0.75 },
  { id: "Soy Milk", label: "Soy Milk", priceDelta: 0.5 },
];

export const SUGAR_OPTIONS = [
  { id: "0%", label: "0%" },
  { id: "50%", label: "50%" },
  { id: "100%", label: "100%" },
];

export const EXTRA_OPTIONS = [
  { id: "Extra Shot", label: "Extra Shot", priceDelta: 1.0 },
  { id: "Caramel Drizzle", label: "Caramel Drizzle", priceDelta: 0.5 },
  { id: "Whipped Cream", label: "Whipped Cream", priceDelta: 0.5 },
];

export function calculateItemUnitPrice(product, options = {}) {
  const base = Number(product?.price ?? product?.basePrice ?? 0);
  const sizeDelta =
    SIZE_OPTIONS.find((s) => s.id === options.size)?.priceDelta ?? 0;
  const milkDelta =
    MILK_OPTIONS.find((m) => m.id === options.milk)?.priceDelta ?? 0;
  const extrasDelta = (options.extras || []).reduce((sum, extraId) => {
    const found = EXTRA_OPTIONS.find((e) => e.id === extraId);
    return sum + (found?.priceDelta ?? 0);
  }, 0);
  return Math.max(
    0,
    Number((base + sizeDelta + milkDelta + extrasDelta).toFixed(2))
  );
}

export const COFFEE_PRODUCTS = [
  // ── Legacy / Original Presso Drinks (kept so old links & carts work) ──────
  {
    id: "cappuccino",
    name: "Cappuccino",
    subtitle: "With Oat Milk",
    category: "classic",
    description:
      "A classic cappuccino with rich espresso, steamed milk, and a smooth layer of foam.",
    price: 3.45,
    basePrice: 3.45,
    image: "/images/cappuccino.jpg",
    alt: "Cappuccino in ceramic cup with latte art",
    popular: true,
    special: false,
    signature: true,
    featuredOfDay: true,
  },
  {
    id: "caramel-latte",
    name: "Caramel Latte",
    subtitle: "Smooth & Sweet",
    category: "classic",
    description:
      "Velvety espresso folded into steamed milk with buttery caramel finish.",
    price: 4.25,
    basePrice: 4.25,
    image: "/images/caramel-latte.jpg",
    alt: "Caramel Latte with roasted coffee beans",
    popular: true,
    special: false,
    signature: true,
    featuredOfDay: false,
  },
  {
    id: "flat-white",
    name: "Flat White",
    subtitle: "Double Ristretto",
    category: "classic",
    description:
      "The perfect balance of bold double ristretto and micro-foamed milk.",
    price: 3.85,
    basePrice: 3.85,
    image: "/images/flat-white.jpg",
    alt: "Flat White overhead with coffee beans",
    popular: false,
    special: true,
    signature: true,
    featuredOfDay: false,
  },
  {
    id: "espresso",
    name: "Espresso",
    subtitle: "Dark Roast Shot",
    category: "classic",
    description:
      "Concentrated dark-roast extraction with crema, cacao notes, and clean finish.",
    price: 2.25,
    basePrice: 2.25,
    image: "/images/espresso.jpg",
    alt: "Espresso shot on wooden table",
    popular: false,
    special: true,
    signature: false,
    featuredOfDay: false,
  },
  {
    id: "americano",
    name: "Americano",
    subtitle: "Hot & Crisp",
    category: "classic",
    description:
      "Rich espresso shots lengthened with hot water for an aromatic cup.",
    price: 2.95,
    basePrice: 2.95,
    image: "/images/americano.jpg",
    alt: "Americano in ceramic mug",
    popular: false,
    special: true,
    signature: false,
    featuredOfDay: false,
  },

  // ── New 12 Drinks (classic / iced / indulgent) ────────────────────────────
  {
    id: "caffe-mocha",
    name: "Caffè Mocha",
    subtitle: "Dark Cocoa & Cream",
    category: "classic",
    description:
      "Espresso poured over dark cocoa, steamed milk, and soft whipped cream.",
    price: 0,
    basePrice: 0,
    image: "/images/caffe-mocha.jpg",
    alt: "Hot Caffè Mocha topped with whipped cream and cocoa dusting",
    signature: true,
    featuredOfDay: true,
  },
  {
    id: "caramel-brulee-latte",
    name: "Caramel Brulée Latte",
    subtitle: "Caramelized Sugar",
    category: "classic",
    description:
      "Steamed milk and espresso layered with caramelized sugar sauce and cream.",
    price: 0,
    basePrice: 0,
    image: "/images/caramel-brulee-latte.jpg",
    alt: "Caramel Brulée Latte in a clear mug with whipped cream",
    featuredOfDay: true,
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    subtitle: "Vanilla & Caramel",
    category: "classic",
    description:
      "Vanilla-steamed milk marked with rich espresso and a caramel crosshatch.",
    price: 0,
    basePrice: 0,
    image: "/images/caramel-macchiato.png",
    alt: "Tall glass of Caramel Macchiato drizzled with golden caramel",
    signature: true,
  },
  {
    id: "hot-chocolate",
    name: "Hot Chocolate",
    subtitle: "Rich Cocoa",
    category: "classic",
    description:
      "Steamed whole milk blended with dark cocoa and topped with chocolate curls.",
    price: 0,
    basePrice: 0,
    image: "/images/hot-chocolate.png",
    alt: "Hot Chocolate in a glass mug with whipped cream and chocolate drizzle",
  },
  {
    id: "iced-caffe-latte",
    name: "Iced Caffè Latte",
    subtitle: "Chilled Milk & Espresso",
    category: "iced",
    description: "Chilled espresso poured over cold milk and crisp ice cubes.",
    price: 0,
    basePrice: 0,
    image: "/images/iced-caffe-latte.png",
    alt: "Layered Iced Caffè Latte over ice in a clear glass",
  },
  {
    id: "iced-caffe-mocha",
    name: "Iced Caffè Mocha",
    subtitle: "Chilled Mocha",
    category: "iced",
    description:
      "Dark-roast espresso and bittersweet mocha sauce shaken with cold milk and ice.",
    price: 0,
    basePrice: 0,
    image: "/images/iced-caffe-mocha.png",
    alt: "Iced Caffè Mocha topped with whipped cream and cocoa",
  },
  {
    id: "iced-flat-white",
    name: "Iced Flat White",
    subtitle: "Velvety Ristretto",
    category: "iced",
    description:
      "Ristretto shots poured over chilled milk for a bold, velvety finish.",
    price: 0,
    basePrice: 0,
    image: "/images/iced-flat-white.jpg",
    alt: "Iced Flat White with swirling espresso and milk over ice",
    signature: true,
    featuredOfDay: true,
  },
  {
    id: "iced-graham-cracker-latte",
    name: "Iced Graham Cracker Latte",
    subtitle: "Toasted Graham",
    category: "iced",
    description:
      "Toasted graham syrup, cold milk, and espresso poured over crystal ice.",
    price: 0,
    basePrice: 0,
    image: "/images/iced-graham-cracker-latte.jpg",
    alt: "Iced Graham Cracker Latte topped with crumbled biscuit garnish",
  },
  {
    id: "iced-tiramisu-velvet-latte",
    name: "Iced Tiramisu Velvet Latte",
    subtitle: "Mascarpone & Cocoa",
    category: "iced",
    description:
      "Espresso layered over mascarpone-style cream, cocoa dusting, and chilled milk.",
    price: 0,
    basePrice: 0,
    image: "/images/iced-tiramisu-velvet-latte.jpg",
    alt: "Iced Tiramisu Velvet Latte in a tall glass over ice",
    signature: true,
  },
  {
    id: "cookies-and-cream-blended",
    name: "Cookies & Cream Blended",
    subtitle: "Crushed Cookie",
    category: "indulgent",
    description:
      "Crushed chocolate cookies blended with cold milk, ice, and whipped cream.",
    price: 0,
    basePrice: 0,
    image: "/images/cookies-and-cream-blended.jpg",
    alt: "Cookies and Cream blended drink topped with whipped cream and cookie crumbs",
  },
  {
    id: "merry-berry-frappuccino",
    name: "Merry Berry Frappuccino",
    subtitle: "Berry Blend",
    category: "indulgent",
    description:
      "Sweet red berry puree blended smooth with cream, ice, and berry drizzle.",
    price: 0,
    basePrice: 0,
    image: "/images/merry-berry-frappuccino.jpg",
    alt: "Merry Berry Frappuccino layered with berry sauce and whipped cream",
  },
  {
    id: "strawberry-acai-lemonade-refresher",
    name: "Strawberry Açaí Lemonade",
    subtitle: "Berry Lemonade",
    category: "indulgent",
    description:
      "Bright strawberry and açaí notes shaken with lemonade over crisp ice.",
    price: 0,
    basePrice: 0,
    image: "/images/strawberry-acai-lemonade-refresher.png",
    alt: "Pink Strawberry Açaí Lemonade Refresher served over ice",
  },
];

const STORAGE_KEYS = {
  cart: "presso_cart_v1",
  favorites: "presso_favorites_v1",
  orders: "presso_orders_v1",
  profile: "presso_profile_v1",
  discountRate: "presso_discount_rate_v1",
  addresses: "presso_addresses_v1",
  selectedAddressId: "presso_selected_address_v1",
  cards: "presso_cards_v1",
};

const DEFAULT_PROFILE = {
  name: "Isha",
  address: "123 Coffee Street, Borg El Arab",
  label: "Home",
};

const DEFAULT_ADDRESSES = [
  { id: "addr-home", label: "Home", line: "123 Coffee Street, Borg El Arab" },
];

const DEFAULT_CARDS = [
  { id: "card-default", brand: "Visa", last4: "4242", holder: "Isha" },
];

const emptySubscribe = () => () => {};
const OrderContext = createContext(null);

function readArrayStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function readObjectStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? { ...fallback, ...parsed }
      : fallback;
  } catch {
    return fallback;
  }
}

function readNumberStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const num = Number(raw ? JSON.parse(raw) : fallback);
    return Number.isFinite(num) ? num : fallback;
  } catch {
    return fallback;
  }
}

function readStringStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return typeof parsed === "string" && parsed ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

export function OrderProvider({ children }) {
  const [cart, setCart] = useState(() => readArrayStorage(STORAGE_KEYS.cart, []));
  const [favorites, setFavorites] = useState(() =>
    readArrayStorage(STORAGE_KEYS.favorites, [])
  );
  const [orders, setOrders] = useState(() =>
    readArrayStorage(STORAGE_KEYS.orders, [])
  );
  const [profile, setProfile] = useState(() =>
    readObjectStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [discountRate, setDiscountRate] = useState(() =>
    readNumberStorage(STORAGE_KEYS.discountRate, 0)
  );
  const [addresses, setAddresses] = useState(() =>
    readArrayStorage(STORAGE_KEYS.addresses, DEFAULT_ADDRESSES)
  );
  const [selectedAddressId, setSelectedAddressId] = useState(() =>
    readStringStorage(
      STORAGE_KEYS.selectedAddressId,
      DEFAULT_ADDRESSES[0].id
    )
  );
  const [cards, setCards] = useState(() =>
    readArrayStorage(STORAGE_KEYS.cards, DEFAULT_CARDS)
  );

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const updateProfile = useCallback((nextProfile) => {
    setProfile((prev) => {
      const resolved =
        typeof nextProfile === "function" ? nextProfile(prev) : nextProfile;
      const safe = { ...DEFAULT_PROFILE, ...prev, ...resolved };
      writeStorage(STORAGE_KEYS.profile, safe);
      return safe;
    });
  }, []);

  const updateDiscountRate = useCallback((nextRate) => {
    setDiscountRate((prev) => {
      const resolved =
        typeof nextRate === "function" ? nextRate(prev) : nextRate;
      const safe = Number.isFinite(Number(resolved)) ? Number(resolved) : 0;
      writeStorage(STORAGE_KEYS.discountRate, safe);
      return safe;
    });
  }, []);

  const address = useMemo(() => {
    const list = Array.isArray(addresses) ? addresses : DEFAULT_ADDRESSES;
    return (
      list.find((a) => a && a.id === selectedAddressId) ||
      list[0] || {
        id: "addr-home",
        label: profile?.label || "Home",
        line: profile?.address || "123 Coffee Street, Borg El Arab",
      }
    );
  }, [addresses, selectedAddressId, profile]);

  const updateAddress = useCallback(
    (nextAddr) => {
      let targetId = null;
      setAddresses((prev) => {
        const list =
          Array.isArray(prev) && prev.length ? prev : DEFAULT_ADDRESSES;
        const current =
          list.find((a) => a.id === selectedAddressId) || list[0];
        const merged = {
          ...current,
          ...(typeof nextAddr === "function" ? nextAddr(current) : nextAddr),
        };
        targetId = merged.id;
        const exists = list.some((a) => a.id === merged.id);
        const nextList = exists
          ? list.map((a) => (a.id === merged.id ? merged : a))
          : [merged, ...list];
        writeStorage(STORAGE_KEYS.addresses, nextList);
        updateProfile((prevProfile) => ({
          ...prevProfile,
          label: merged.label ?? prevProfile.label,
          address: merged.line ?? prevProfile.address,
        }));
        return nextList;
      });
      if (targetId) {
        setSelectedAddressId(targetId);
        writeStorage(STORAGE_KEYS.selectedAddressId, targetId);
      }
    },
    [selectedAddressId, updateProfile]
  );

  const selectAddress = useCallback((id) => {
    setSelectedAddressId(id);
    writeStorage(STORAGE_KEYS.selectedAddressId, id);
  }, []);

  const addCard = useCallback((card) => {
    setCards((prev) => {
      const next = [{ id: `card-${Date.now()}`, ...card }, ...(prev || [])];
      writeStorage(STORAGE_KEYS.cards, next);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((productId) => {
    setFavorites((prev) => {
      const base = Array.isArray(prev) ? prev : [];
      const next = base.includes(productId)
        ? base.filter((id) => id !== productId)
        : [...base, productId];
      writeStorage(STORAGE_KEYS.favorites, next);
      return next;
    });
  }, []);

  const addToCart = useCallback((item) => {
    const qtyToAdd = Math.max(1, Number(item.qty || 1));
    const unitPrice = Number(
      item.unitPrice ?? item.price ?? item.basePrice ?? 0
    );
    const key = [
      item.productId,
      item.size || "Medium",
      item.milk || "Regular Milk",
      item.sugarLevel || "100%",
      (item.extras || []).slice().sort().join(","),
      (item.specialRequest || "").trim(),
    ].join("|");

    setCart((prev) => {
      const base = Array.isArray(prev) ? prev : [];
      const idx = base.findIndex((entry) => entry.key === key);
      let next;
      if (idx !== -1) {
        next = [...base];
        next[idx] = { ...next[idx], qty: next[idx].qty + qtyToAdd };
      } else {
        next = [...base, { ...item, key, unitPrice, qty: qtyToAdd }];
      }
      writeStorage(STORAGE_KEYS.cart, next);
      return next;
    });
  }, []);

  const updateCartQty = useCallback((key, qty) => {
    setCart((prev) => {
      const base = Array.isArray(prev) ? prev : [];
      const next =
        qty <= 0
          ? base.filter((item) => item.key !== key)
          : base.map((item) => (item.key === key ? { ...item, qty } : item));
      writeStorage(STORAGE_KEYS.cart, next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => {
      const base = Array.isArray(prev) ? prev : [];
      const next = base.filter((item) => item.key !== key);
      writeStorage(STORAGE_KEYS.cart, next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    writeStorage(STORAGE_KEYS.cart, []);
  }, []);

  const placeOrder = useCallback(
    (meta = {}) => {
      const safeCart = Array.isArray(cart) ? cart : [];
      const subtotal = safeCart.reduce(
        (sum, item) => sum + Number(item.unitPrice || 0) * Number(item.qty || 1),
        0
      );
      const total = Math.max(0, subtotal * (1 - Number(discountRate || 0)));
      const newOrder = {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        status: "Preparing",
        items: safeCart,
        subtotal,
        discountRate,
        total,
        ...meta,
      };
      setOrders((prev) => {
        const next = [newOrder, ...(Array.isArray(prev) ? prev : [])];
        writeStorage(STORAGE_KEYS.orders, next);
        return next;
      });
      setCart([]);
      writeStorage(STORAGE_KEYS.cart, []);
      return newOrder;
    },
    [cart, discountRate]
  );

  const cartCount = useMemo(
    () =>
      (Array.isArray(cart) ? cart : []).reduce(
        (sum, item) => sum + Number(item.qty || 1),
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      products: COFFEE_PRODUCTS,
      cart,
      cartCount,
      favorites,
      orders,
      profile,
      address,
      addresses,
      selectedAddressId,
      cards,
      savedCards: cards,
      discountRate,
      hydrated,
      setProfile: updateProfile,
      setDiscountRate: updateDiscountRate,
      updateAddress,
      selectAddress,
      addCard,
      toggleFavorite,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      placeOrder,
    }),
    [
      cart,
      cartCount,
      favorites,
      orders,
      profile,
      address,
      addresses,
      selectedAddressId,
      cards,
      discountRate,
      hydrated,
      updateProfile,
      updateDiscountRate,
      updateAddress,
      selectAddress,
      addCard,
      toggleFavorite,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      placeOrder,
    ]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return ctx;
}