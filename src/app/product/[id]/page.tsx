import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, badge, catName, fmt, prod } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import QtyControl from "@/components/QtyControl";
import FavButton from "@/components/FavButton";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props) {
  const p = prod((await params).id);
  return { title: p ? `${p.name} | Supermarket Demo` : "Product not found" };
}

export default async function Product({ params }: Props) {
  const p = prod((await params).id);
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link> › <Link href={`/browse/${p.cat}`}>{catName(p.cat)}</Link> › {p.name}</div>
      <div className="pdp">
        <div className="big">{p.e}{p.was && <span className="badge">{badge(p)}</span>}</div>
        <div>
          <h1>{p.name}</h1>
          <div className="unit">{p.unit}</div>
          <div className="price-row"><span className="price">{fmt(p.price)}</span>{p.was && <span className="was">{fmt(p.was)}</span>}</div>
          {p.was && <p className="save-note">Save {fmt(p.was - p.price)}</p>}
          <QtyControl id={p.id} />
          <p><FavButton id={p.id} /></p>
          <h4>Product details</h4>
          <ul>
            <li>Quality {p.name.toLowerCase()}, fictional demo product.</li>
            <li>Pack size: {p.unit}</li>
            <li>Store in a cool, dry place or as directed on pack.</li>
          </ul>
        </div>
      </div>
      <h2>You might also like</h2>
      <div className="grid">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
    </div>
  );
}
