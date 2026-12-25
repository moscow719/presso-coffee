import Link from "next/link";

const footerLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/menu", label: "المنيو" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <p className="brand">Presso</p>
          <p className="site-footer__tagline">Premium coffee</p>
        </div>

        <nav aria-label="روابط الفوتر">
          <ul className="footer-links">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="site-footer__copyright">
          © {currentYear} Presso. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}