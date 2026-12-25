export default function manifest() {
  return {
    name: "Presso — Coffee Ordering",
    short_name: "Presso",
    description:
      "Good Coffee, Good Mood. Order handcrafted espresso and specialty drinks.",
    start_url: "/home",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f6f1eb",
    theme_color: "#33251e",
    lang: "en",
    dir: "ltr",
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}