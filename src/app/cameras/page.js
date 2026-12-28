import CatalogView from "@/components/CatalogView";
import { cameras } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Camera Rentals in Los Angeles",
  description:
    "Sony FX6, Sony FX3, Canon R5 Mark II, Blackmagic Pocket Cinema Camera, PTZ Optics Producer 4K, and Nikon D7100 DSLR rentals in Los Angeles. 1–3 day rentals. Weekly and package deals by quote.",
  path: "/cameras",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Rentals"
      title="Camera Rentals in Los Angeles"
      lead="1–3 day rentals available. Weekly & package deals by quote."
      active="Cameras"
      items={cameras}
    />
  );
}
