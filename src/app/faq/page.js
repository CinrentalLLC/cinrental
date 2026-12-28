import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ | Camera & Cinema Equipment Rental in Los Angeles | Cin Rental",
  description:
    "Answers about renting cameras, lenses, lighting, sound, studios, and production services from Cin Rental & Production in North Hollywood, Los Angeles.",
  path: "/faq",
  absoluteTitle: true,
});

const faqs = [
  {
    question: "Where is Cin Rental & Production located?",
    answer:
      "Cin Rental & Production is at 10523 Burbank Blvd unit #216, North Hollywood, CA 91601, in Los Angeles.",
  },
  {
    question: "What equipment can I rent?",
    answer:
      "We rent cinema cameras, lenses, lighting, grip, sound equipment, monitors, and camera accessories. We also rent ready-to-shoot camera packages, a podcast studio set, and an edit studio / color grading suite.",
  },
  {
    question: "Which cameras do you rent?",
    answer:
      "Our cameras page lists the Sony FX6, Sony FX3, Blackmagic Pocket Cinema Camera, Canon R5 Mark II, PTZ Optics Producer 4K, and Nikon D7100 DSLR.",
  },
  {
    question: "Which lenses do you rent?",
    answer:
      "Our lenses page lists Sony, Canon, and Sigma lenses, including Sony FE 70-200 f/2.8, Sony FE 24-70 f/2.8, Sony FE PZ 28-135mm f/4, Sigma 35mm, 40mm, 50mm, and 85mm T1.5 high speed primes, Canon 70-200mm, Canon 15-35mm, Canon 24-70mm, Sigma 70-300mm f/4-5.6 DG Macro, and a Metabones Canon EF to Sony E mount adapter.",
  },
  {
    question: "Do you rent camera packages?",
    answer:
      "Yes. Our packages page lists ready-to-shoot packages: Sony FX6 Cinema Kit – 4x Prime Lens Package, Sony FX6 Run & Gun Kit – Zoom Lens Package, Sony FX6 Full Production Kit – Cinema Package, and Sony FX3 Cinema Kit – Power Zoom Package.",
  },
  {
    question: "Can I build my own package?",
    answer:
      "Yes. On our custom set page you can choose from the Cin Rental departments, add the pieces you need to your quote, and tell us your dates. We confirm availability from North Hollywood.",
  },
  {
    question: "How long can I rent equipment?",
    answer: "1–3 day rentals are available. Weekly and package deals are by quote.",
  },
  {
    question: "How do I rent equipment?",
    steps: [
      "Build your list: add cameras, lenses, lights, and sound to your quote from any category.",
      "Pick your dates: choose start and end dates and see the estimated total before you send the request.",
      "Confirm with us: our team confirms availability and gets your kit ready in North Hollywood.",
    ],
  },
  {
    question: "Do you rent studios?",
    answer:
      "Yes. We rent a Podcast Studio Set, starting at $250, and an Edit Studio / Color Grading Suite, starting at $300. Studio rentals may vary by hours, setup, and production needs. Editing controllers, keyboards, and control surfaces are also available to rent.",
  },
  {
    question: "Do you offer production services?",
    answer:
      "Yes. Our production services include short film production, live event production, reality show production, and party and nightlife production. The production page describes cinematic production solutions for films, live events, music videos, podcasts, and branded content.",
  },
  {
    question: "Do you sell equipment?",
    answer:
      "Ask Cin Rental about cinema equipment for sale, including cameras, lenses, lighting, and sound kits. Price on request.",
  },
  {
    question: "How can I contact Cin Rental?",
    answer:
      "Call (818) 918-8981, email shiva@cinrental.com or faez@cinrental.com, send a message through the contact form at https://www.cinrental.com/contact, or use the Send via WhatsApp button on the contact form.",
  },
];

export default function FaqPage() {
  return (
    <main className="subpage">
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
