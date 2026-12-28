import CatalogView from "@/components/CatalogView";
import { monitors } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Monitor Rentals in Los Angeles",
  description:
    "On-camera monitors, field monitors, and production monitor kits for daily, weekly, and package rentals in Los Angeles.",
  path: "/monitors",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Rentals"
      title="Monitor Rentals in Los Angeles"
      lead="On-camera monitors, field monitors, and production monitor kits available for daily, weekly, and package rentals."
      active="Monitors"
      items={monitors}
    />
  );
}
