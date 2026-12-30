import Link from "next/link";
import { faqAnswerText, faqs } from "@/lib/faqs";
import { faqPageJsonLd, pageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ | Camera & Cinema Equipment Rental in Los Angeles | Cin Rental",
  description:
    "Answers about renting cameras, lenses, lighting, sound, studios, and production services from Cin Rental & Production in North Hollywood, Los Angeles.",
  path: "/faq",
  absoluteTitle: true,
});

export default function FaqPage() {
  const faqJsonLd = faqPageJsonLd(faqs, faqAnswerText);

  return (
    <main className="subpage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <div className="wrap">
        <header className="page-hero">
          <div className="sec-head">
            <span className="eyebrow">Cin Rental</span>
            <h1>Frequently Asked Questions</h1>
          </div>
        </header>

        <div className="faq-list">
          {faqs.map((item) => (
            <article className="panel rv" key={item.question}>
              <h2>{item.question}</h2>
              {item.steps ? (
                <ol>
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              ) : item.question === "How can I contact Cin Rental?" ? (
                <p>
                  Call <a href="tel:+18189188981">(818) 918-8981</a>, email{" "}
                  <a href="mailto:shiva@cinrental.com">shiva@cinrental.com</a> or{" "}
                  <a href="mailto:faez@cinrental.com">faez@cinrental.com</a>, send a message through the contact form at{" "}
                  <Link href="/contact">https://www.cinrental.com/contact</Link>, or use the Send via WhatsApp button on the contact form.
                </p>
              ) : (
                <p>{item.answer}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
