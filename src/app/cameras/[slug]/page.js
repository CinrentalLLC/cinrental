import { notFound } from "next/navigation";
import CameraModelView from "@/components/CameraModelView";
import { cameras } from "@/lib/catalog";
import { cameraModels, getCameraModel } from "@/lib/cameraModels";
import {
  breadcrumbJsonLd,
  cameraProductJsonLd,
  pageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

function catalogItemFor(model) {
  return cameras.find((item) => item.name === model.name) || null;
}

export function generateStaticParams() {
  return cameraModels.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const model = getCameraModel(slug);
  if (!model) return {};

  return pageMetadata({
    title: model.title,
    description: model.description,
    path: `/cameras/${model.slug}`,
    absoluteTitle: true,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const model = getCameraModel(slug);
  if (!model) notFound();

  const catalogItem = catalogItemFor(model);
  const path = `/cameras/${model.slug}`;
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Cameras", path: "/cameras" },
    { name: model.name, path },
  ]);
  const product = cameraProductJsonLd({
    name: model.name,
    description: model.description,
    image: catalogItem?.img || model.image,
    path,
    dailyPrice: catalogItem?.dailyPrice,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(product) }}
      />
      <CameraModelView model={model} />
    </>
  );
}
