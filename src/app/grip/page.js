import CatalogView from "@/components/CatalogView";
import { grip } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Grip Rentals in Los Angeles",
  description:
    "C-stands, Dana Dolly, light stands, reflectors, and sand bags for rent in Los Angeles. 1–3 day grip rentals. Weekly and package deals by quote.",
  path: "/grip",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Rentals"
      title="Grip Rentals in Los Angeles"
      lead="1–3 day grip rentals available. Weekly & package deals by quote."
      active="Grip"
      items={grip}
    />
  );
}
