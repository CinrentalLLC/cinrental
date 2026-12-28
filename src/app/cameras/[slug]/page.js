import { notFound } from "next/navigation";
import CameraModelView from "@/components/CameraModelView";
import { cameraModels, getCameraModel } from "@/lib/cameraModels";
import { pageMetadata } from "@/lib/seo";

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
  return <CameraModelView model={model} />;
}
