import CatalogView from "@/components/CatalogView";
import { sound } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sound Equipment Rentals in Los Angeles",
  description:
    "Professional microphones, wireless lavaliers, boom support, the Sound Devices MixPre-6 audio recorder, and a RØDECaster Pro II Podcast Kit for rent in Los Angeles.",
  path: "/sound",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Rentals"
      title="Sound Equipment Rentals in Los Angeles"
      lead="Professional microphones, wireless lavaliers, boom support, audio recording equipment, and podcast kits."
      active="Sound"
      items={sound}
    />
  );
}
