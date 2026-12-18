import { NextRequest, NextResponse } from "next/server";
import { CATS, PRODUCTS, catName } from "@/lib/data";

export function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  if (!q) return NextResponse.json([]);
  const cats = CATS.filter((c) => c.name.toLowerCase().includes(q)).map((c) => ({ label: c.name, sub: "Category", href: `/browse/${c.id}` }));
  const items = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q))
    .slice(0, 5)
    .map((p) => ({ label: p.name, sub: catName(p.cat), href: `/product/${p.id}` }));
  return NextResponse.json([...cats, ...items]);
}
