import CatalogView from "@/components/CatalogView";
import { sound } from "@/lib/catalog";

export const metadata = {
  title: "Sound Equipment Rentals in Los Angeles",
  description:
    "Professional microphones, wireless lavaliers, boom support, and the Sound Devices MixPre-6 audio recorder for rent in Los Angeles.",
  alternates: { canonical: "/sound" },
};

export default function Page() {
  return (
    <CatalogView
      eyebrow="Rentals"
      title="Sound Equipment Rentals in Los Angeles"
      lead="Professional microphones, wireless lavaliers, boom support, and audio recording equipment."
      active="Sound"
      items={sound}
    />
  );
}
