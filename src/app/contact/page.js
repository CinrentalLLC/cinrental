import { ContactBand } from "@/components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Contact Cin Rental in North Hollywood for camera rentals, production services, and studio rentals. Call (818) 918-8981.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <main>
      <ContactBand
        title="Contact Cin Rental"
        eyebrow="Camera rentals · Production · Studio"
        titleAs="h1"
      />
    </main>
  );
}
