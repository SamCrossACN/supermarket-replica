import { searchProducts } from "@/lib/data";
import Listing from "@/components/Listing";

type Props = { searchParams: Promise<{ q?: string; sort?: string; sp?: string; page?: string }> };

export default async function Search({ searchParams }: Props) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  return (
    <Listing
      title={`Results for “${q}”`}
      products={searchProducts(q)}
      basePath="/search"
      baseQuery={{ q }}
      sort={sp.sort ?? "relevance"}
      sp={sp.sp === "1"}
      page={Math.max(1, Number(sp.page) || 1)}
    />
  );
}
