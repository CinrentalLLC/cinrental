import CatalogView from "@/components/CatalogView";
import { lenses } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Lens Rentals in Los Angeles",
  description:
    "Sony, Canon, and Sigma cine lens rentals in Los Angeles, including zooms, high speed primes, a Sigma 70-300mm f/4-5.6 DG Macro, and a Metabones EF to E-mount adapter.",
  path: "/lenses",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Rentals"
      title="Lens Rentals in Los Angeles"
      lead="1–3 day lens rentals available. Weekly & package deals by quote."
      active="Lenses"
      items={lenses}
    />
  );
}
