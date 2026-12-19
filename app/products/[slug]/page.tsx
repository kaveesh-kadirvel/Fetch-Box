import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TreatDetail from "@/components/treat-detail";
import { products } from "@/lib/products";

type ProductRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ProductRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const treat = products.find((item) => item.slug === slug);

  if (!treat) {
    return { title: "Treat not found | FetchBox" };
  }

  return {
    title: `${treat.name} | FetchBox`,
    description: `${treat.name}: freshly cooked and dehydrated, with no added preservatives.`,
  };
}

export default async function ProductDetailPage({ params }: ProductRouteProps) {
  const { slug } = await params;
  const treat = products.find((item) => item.slug === slug);

  if (!treat) notFound();

  const otherTreat = products.find((item) => item.slug !== treat.slug);

  return <TreatDetail treat={treat} otherTreat={otherTreat} />;
}
