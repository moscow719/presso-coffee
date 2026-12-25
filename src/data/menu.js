import { menuImages, siteImages } from "./images";

// بيانات المنيو. الأسعار "—" لحد ما تتوفر الأسعار الفعلية.
export const menuCategories = [
  {
    id: "hot-coffee",
    title: "القهوة الساخنة",
    items: [
      {
        id: "espresso",
        name: "إسبريسو",
        description: "شوت إسبريسو مركّز بطعم غني ومتوازن.",
        price: "—",
        image: menuImages.espresso,
        imageAlt: "كوب إسبريسو من الأعلى على خلفية داكنة",
      },
      {
        id: "americano",
        name: "أمريكانو",
        description: "إسبريسو مخفف بالماء الساخن، خفيف ونظيف.",
        price: "—",
        image: menuImages.espressoGold,
        imageAlt: "كوب إسبريسو مع ملعقة ذهبية على خشب داكن",
      },
      {
        id: "cappuccino",
        name: "كابتشينو",
        description: "إسبريسو مع حليب مبخّر ورغوة ناعمة.",
        price: "—",
        image: siteImages.hero.src,
        imageAlt: siteImages.hero.alt,
      },
      {
        id: "latte",
        name: "لاتيه",
        description: "إسبريسو مع حليب مبخّر بنسبة أكبر، ناعم ومتوازن.",
        price: "—",
        image: siteImages.about[0].src,
        imageAlt: siteImages.about[0].alt,
      },
      {
        id: "flat-white",
        name: "فلات وايت",
        description: "إسبريسو مزدوج مع حليب مبخّر ناعم الملمس.",
        price: "—",
        image: menuImages.burgundyCup,
        imageAlt: "كوب قهوة داكن بإضاءة بورجندي",
      },
      {
        id: "mocha",
        name: "موكا",
        description: "إسبريسو مع شوكولاتة وحليب مبخّر.",
        price: "—",
        image: menuImages.burgundyEditorial,
        imageAlt: "كوب قهوة مع خلفية بورجندي وحبوب قهوة",
      },
    ],
  },
  {
    id: "cold-drinks",
    title: "المشروبات الباردة",
    items: [
      {
        id: "iced-latte",
        name: "لاتيه مثلج",
        description: "إسبريسو مع حليب بارد وثلج، منعش ومتوازن.",
        price: "—",
        image: null,
      },
      {
        id: "iced-americano",
        name: "أمريكانو مثلج",
        description: "إسبريسو مع ماء بارد وثلج، خفيف ومنعش.",
        price: "—",
        image: null,
      },
      {
        id: "iced-mocha",
        name: "موكا مثلجة",
        description: "إسبريسو وشوكولاتة وحليب بارد مع الثلج.",
        price: "—",
        image: null,
      },
      {
        id: "cold-brew",
        name: "كولد برو",
        description: "قهوة مخمّرة ببطء في البارد، ناعمة وقليلة الحموضة.",
        price: "—",
        image: menuImages.coldBrew,
        imageAlt: "كوب كولد برو بارد بإضاءة داكنة",
      },
    ],
  },
  {
    id: "desserts",
    title: "الحلويات",
    items: [
      {
        id: "brownie",
        name: "براونيز الشوكولاتة",
        description: "قطعة براونيز غنية تكمل مشروبك المفضل.",
        price: "—",
        image: null,
      },
      {
        id: "cheesecake",
        name: "تشيز كيك",
        description: "تشيز كيك كريمي بقاعدة مقرمشة.",
        price: "—",
        image: null,
      },
      {
        id: "croissant",
        name: "كرواسون بالزبدة",
        description: "كرواسون مقرمش من الخارج وطري من الداخل.",
        price: "—",
        image: null,
      },
    ],
  },
  {
    id: "snacks",
    title: "الوجبات الخفيفة",
    items: [
      {
        id: "club-sandwich",
        name: "ساندوتش كلوب",
        description: "ساندوتش متعدد الطبقات مع خضار طازجة.",
        price: "—",
        image: null,
      },
      {
        id: "chicken-wrap",
        name: "راب دجاج",
        description: "دجاج متبّل مع خضار ملفوف في خبز رقيق.",
        price: "—",
        image: null,
      },
      {
        id: "pastry-savory",
        name: "معجنات مالحة",
        description: "معجنات طازجة بحشوات متنوعة.",
        price: "—",
        image: null,
      },
    ],
  },
];