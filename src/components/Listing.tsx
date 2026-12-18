import Link from "next/link";
import { CATS, PAGE_SIZE, type Product } from "@/lib/data";
import ProductCard from "./ProductCard";
import BrowseControls from "./BrowseControls";

type Props = {
  title: string;
  products: Product[];
  basePath: string; // e.g. /browse/fruit or /search
  baseQuery?: Record<string, string>; // e.g. { q: "milk" }
  activeCat?: string;
  sort: string;
  sp: boolean;
  page: number;
};

function href(basePath: string, params: Record<string, string | number | undefined>) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== "" && v !== "relevance") qs.set(k, String(v)); });
  const s = qs.toString();
  return s ? `${basePath}?${s}` : basePath;
}

export default function Listing({ title, products, basePath, baseQuery = {}, activeCat, sort, sp, page }: Props) {
  const sorters: Record<string, (a: Product, b: Product) => number> = {
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  let list = sp ? products.filter((p) => p.was) : products;
  if (sorters[sort]) list = [...list].sort(sorters[sort]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);

  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link> › {title}</div>
      <div className="browse">
        <aside className="filters">
          <h4>Categories</h4>
          <Link href="/browse/all" className={activeCat === "all" ? "active" : ""}>All products</Link>
          {CATS.map((c) => <Link key={c.id} href={`/browse/${c.id}`} className={activeCat === c.id ? "active" : ""}>{c.name}</Link>)}
        </aside>
        <section>
          <div className="toolbar">
            <div><h2 style={{ margin: 0 }}>{title}</h2><span className="muted">{list.length} product{list.length === 1 ? "" : "s"}</span></div>
            <BrowseControls basePath={basePath} baseQuery={baseQuery} sort={sort} sp={sp} />
          </div>
          <div className="grid">
            {shown.length ? shown.map((p) => <ProductCard key={p.id} p={p} />) : <div className="empty">No products found. Try a different search or filter.</div>}
          </div>
          {pages > 1 && (
            <div className="pager">
              {Array.from({ length: pages }, (_, i) => (
                <Link key={i} href={href(basePath, { ...baseQuery, sort, sp: sp ? 1 : "", page: i + 1 === 1 ? "" : i + 1 })} className={i + 1 === cur ? "active" : ""}>{i + 1}</Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
