import CatalogView from "@/components/CatalogView";
import { lighting } from "@/lib/catalog";

export const metadata = {
  title: "Lighting Rentals in Los Angeles",
  description:
    "Cinema lighting, LED panels, tubes, and professional production lights for rent in Los Angeles, including Aputure, GVM, Rotolight, Nanlite, and an Aputure Light Dome 150.",
  alternates: { canonical: "/lighting" },
};

export default function Page() {
  return (
    <CatalogView
      eyebrow="Rentals"
      title="Lighting Rentals in Los Angeles"
      lead="Cinema lighting, LED panels, tubes, softboxes, and professional production lights."
      active="Lighting"
      items={lighting}
    />
  );
}
