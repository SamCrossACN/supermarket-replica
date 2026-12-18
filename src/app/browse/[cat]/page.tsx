import { notFound } from "next/navigation";
import { CATS, PRODUCTS, catName } from "@/lib/data";
import Listing from "@/components/Listing";

type Props = { params: Promise<{ cat: string }>; searchParams: Promise<{ sort?: string; sp?: string; page?: string }> };

export function generateStaticParams() {
  return [{ cat: "all" }, ...CATS.map((c) => ({ cat: c.id }))];
}

export async function generateMetadata({ params }: Props) {
  const { cat } = await params;
  return { title: `${cat === "all" ? "All products" : catName(cat)} | Supermarket Demo` };
}

export default async function Browse({ params, searchParams }: Props) {
  const { cat } = await params;
  const sp = await searchParams;
  if (cat !== "all" && !CATS.some((c) => c.id === cat)) notFound();
  const products = PRODUCTS.filter((p) => cat === "all" || (cat === "specials" ? !!p.was : p.cat === cat));
  return (
    <Listing
      title={cat === "all" ? "All products" : catName(cat)}
      products={products}
      basePath={`/browse/${cat}`}
      activeCat={cat}
      sort={sp.sort ?? "relevance"}
      sp={sp.sp === "1"}
      page={Math.max(1, Number(sp.page) || 1)}
    />
  );
}
