import CatalogView from "@/components/CatalogView";
import { packages } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cinema Production Packages in Los Angeles",
  description:
    "Ready-to-shoot Sony FX6 and FX3 camera packages for short films, commercials, documentaries, interviews, events, and music videos in Los Angeles.",
  path: "/packages",
});

export default function Page() {
  return (
    <CatalogView
      eyebrow="Packages"
      title="Cinema Production Packages in Los Angeles"
      lead="Ready-to-shoot camera packages for short films, commercials, documentaries, interviews, events, music videos, and full production setups."
      active="Packages"
      items={packages}
    />
  );
}
