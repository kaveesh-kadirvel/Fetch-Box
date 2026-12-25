import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AccessoryDetail from "@/components/accessory-detail";
import { accessoryProducts, getAccessoryBySlug } from "@/lib/accessories";

type AccessoryRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return accessoryProducts.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: AccessoryRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getAccessoryBySlug(slug);

  if (!product) {
    return { title: "Accessory not found | FetchBox" };
  }

  return {
    title: `${product.name} | ${product.categoryName} | FetchBox`,
    description: `${product.name} (${product.categoryName}): ${product.shortDescription}`,
  };
}

export default async function AccessoryDetailPage({
  params,
}: AccessoryRouteProps) {
  const { slug } = await params;
  const product = getAccessoryBySlug(slug);

  if (!product) notFound();

  return <AccessoryDetail product={product} />;
}
