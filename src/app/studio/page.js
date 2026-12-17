import CatalogView from "@/components/CatalogView";
import { studios } from "@/lib/catalog";

export const metadata = {
  title: "Studio Rentals in Los Angeles",
  description:
    "Podcast studio, interview setup, edit room, and color grading suite rentals in North Hollywood, Los Angeles.",
  alternates: { canonical: "/studio" },
};

export default function Page() {
  return (
    <CatalogView
      eyebrow="Studio"
      title="Studio Rentals in Los Angeles"
      lead="Podcast studio, interview setup, edit room, and color grading suite rentals."
      active="Studio"
      items={studios}
    />
  );
}
