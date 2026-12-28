import Link from "next/link";
import RentalsShowcase from "@/components/RentalsShowcase";
import { ContactBand } from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Custom Set",
  description:
    "Build a custom cinema package from Cin Rental cameras, lenses, lighting, grip, sound, and studio gear in Los Angeles.",
  path: "/custom-set",
});

export default function Page() {
  return (
    <main>
      <section className="subpage" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <header className="page-hero">
            <div className="sec-head">
              <span className="eyebrow">Custom set</span>
              <h1>Build a package around your shoot</h1>
              <p className="lead">
                Choose from the real Cin Rental departments, add the pieces you need to your quote, and tell us the dates. We confirm availability from North Hollywood.
              </p>
              <div className="ctas">
                <Link className="btn pri" href="/packages">See ready-to-shoot packages</Link>
                <Link className="btn gho" href="/booking">Open your quote</Link>
              </div>
            </div>
          </header>
        </div>
      </section>
      <RentalsShowcase />
      <ContactBand
        presetType="Camera Rental"
        eyebrow="Custom set"
        title="Tell us about the set you need"
      />
    </main>
  );
}
