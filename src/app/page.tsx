import Link from "next/link";
import { CATS, PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import HeroTiles from "@/components/HeroTiles";

export default function Home() {
  const specials = PRODUCTS.filter((p) => p.was).slice(0, 8);
  const popular = PRODUCTS.filter((p) => !p.was).slice(0, 8);
  return (
    <>
      <section className="wrap hero">
        <div className="hero-main">
          <div className="hero-text">
            <p className="eyebrow">Down Down</p>
            <h1>Prices dropped<br />and staying down</h1>
            <p>Thousands of everyday items at lower prices.</p>
            <Link className="btn" href="/browse/specials">Shop specials</Link>
          </div>
          <div className="hero-art">🥑🍎🥛🍞</div>
        </div>
        <HeroTiles />
      </section>
      <section className="wrap">
        <h2>Shop by category</h2>
        <div className="cat-grid">
          {CATS.map((c) => <Link key={c.id} className="cat-card" href={`/browse/${c.id}`}><span className="e">{c.e}</span>{c.name}</Link>)}
        </div>
      </section>
      <section className="wrap">
        <div className="section-head"><h2>Specials this week</h2><Link href="/browse/specials" className="muted">View all</Link></div>
        <div className="grid">{specials.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
      <section className="wrap">
        <div className="section-head"><h2>Everyday essentials</h2><Link href="/browse/all" className="muted">View all</Link></div>
        <div className="grid">{popular.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </>
  );
}
