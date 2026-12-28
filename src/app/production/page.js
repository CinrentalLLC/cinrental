import CatalogView from "@/components/CatalogView";
import { productions } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Production Services in Los Angeles",
  description:
    "Cinematic production solutions for films, live events, music videos, podcasts, and branded content in Los Angeles.",
  path: "/production",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Production"
      title="Production Services in Los Angeles"
      lead="Cinematic production solutions for films, live events, music videos, podcasts, and branded content."
      active="Production"
      items={productions}
    />
  );
}
