import CatalogView from "@/components/CatalogView";
import { accessories } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Camera Accessories Rentals in Los Angeles",
  description:
    "Gimbals, tripods, wireless follow focus, shoulder rigs, V-mount batteries, and camera support accessories for rent in Los Angeles.",
  path: "/camera-accessories",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Cameras"
      title="Camera Accessories Rentals in Los Angeles"
      lead="Gimbals, tripods, wireless follow focus, shoulder rigs, batteries, and camera support accessories."
      active="Accessories"
      items={accessories}
    />
  );
}
