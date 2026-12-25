const img = (file, alt) => ({
  src: `/images/${encodeURIComponent(file)}`,
  alt,
});

export const siteImages = {
  hero: img(
    "cappuccino art latte glass golden light.jpg",
    "كوب كابتشينو بتصميم رغوة على طبق ذهبي"
  ),
  atmosphere: [
    img(
      "cozy cafe interior brass lamps wooden counter evening.jpg",
      "مساحة داخلية دافئة بإضاءة نحاسية وكاونتر خشبي"
    ),
    img(
      "elegant coffee shop interior burgundy velvet chairs.jpg",
      "ركن هادئ بكراسي مخملية بورجندي"
    ),
    img(
      "luxury cafe interior warm golden lights dark wood.jpg",
      "داخل الكافيه بإضاءة ذهبية وخشب داكن"
    ),
  ],
  about: [
    img(
      "barista hands pouring coffee artisan cafe.jpg",
      "يد باريستا تصب الحليب لتصنع رغوة الكابتشينو"
    ),
    img(
      "coffee beans roasting process close up warm tones 1.jpg",
      "حبوب قهوة أثناء التحميص بدرجات دافئة"
    ),
    img(
      "cafe owner behind counter warm light portrait.jpg",
      "صاحب الكافيه خلف الكاونتر بإضاءة دافئة"
    ),
  ],
  menu: {
    espresso: img(
      "espresso cup top view dark background.jpg",
      "كوب إسبريسو من الأعلى على خلفية داكنة"
    ),
    americano: img(
      "espresso cup gold spoon dark wood moody.jpg",
      "كوب إسبريسو مع ملعقة ذهبية على خشب داكن"
    ),
    cappuccino: img(
      "cappuccino art latte glass golden light.jpg",
      "كوب كابتشينو بتصميم رغوة على طبق ذهبي"
    ),
    latte: img(
      "barista hands pouring coffee artisan cafe.jpg",
      "تحضير لاتيه برغوة ناعمة"
    ),
    "flat-white": img(
      "dark burgundy coffee cup close up moody lighting.jpg",
      "كوب قهوة داكن بإضاءة بورجندي"
    ),
    mocha: img(
      "luxury coffee cup burgundy background editorial photography.jpg",
      "كوب موكا على خلفية بورجندي وحبوب قهوة"
    ),
    "cold-brew": img(
      "cold brew glass dark moody photography.jpg",
      "كوب كولد برو بارد بإضاءة داكنة"
    ),
    turkish: img(
      "turkish coffee copper cup dark background.jpg",
      "قهوة تركي في فنجان نحاسي"
    ),
    roasting: img(
      "coffee beans roasting process close up warm tones.jpg",
      "تحميص حبوب القهوة"
    ),
  },
};

export const menuImages = siteImages.menu;