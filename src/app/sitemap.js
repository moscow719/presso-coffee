const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://your-presso-domain.vercel.app";

export default function sitemap() {
  const now = new Date();

  const routes = [
    { path: "/home", priority: 1.0, changeFrequency: "daily" },
    { path: "/welcome", priority: 0.9, changeFrequency: "weekly" },
    { path: "/rewards", priority: 0.8, changeFrequency: "weekly" },
    { path: "/menu", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}