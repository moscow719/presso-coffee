export const metadata = {
  title: "تواصل معنا",
  description: "تواصل مع Presso لمعرفة الموقع وساعات العمل والاستفسارات.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero" aria-labelledby="contact-title">
        <div className="container">
          <h1 id="contact-title" className="page-hero__title">
            تواصل معنا
          </h1>
          <p className="page-hero__text">
            يسعدنا تواصلك مع Presso — تفاصيل الموقع وساعات العمل تُحدّث قريباً.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="info-title">
        <div className="container narrow">
          <h2 id="info-title" className="section__title section__title--accent">
            معلومات <span className="section__title-accent">التواصل</span>
          </h2>
          <ul className="story-list">
            <li>
              العنوان:{" "}
              <span className="placeholder">[يُضاف عند اعتماد الفرع]</span>
            </li>
            <li>
              ساعات العمل:{" "}
              <span className="placeholder">[يُضاف عند اعتماد المواعيد]</span>
            </li>
            <li>
              الهاتف / واتساب:{" "}
              <span className="placeholder">[يُضاف عند توفر الرقم]</span>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}