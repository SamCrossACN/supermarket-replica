"use client";
import Link from "next/link";
import { badge, fmt, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import QtyControl from "./QtyControl";

export default function ProductCard({ p }: { p: Product }) {
  const { favs, toggleFav } = useStore();
  const on = favs.includes(p.id);
  return (
    <article className="card">
      {p.was && <span className="badge">{badge(p)}</span>}
      <button className={`fav ${on ? "on" : ""}`} onClick={() => toggleFav(p.id)} aria-label="Favourite">{on ? "♥" : "♡"}</button>
      <Link href={`/product/${p.id}`} className="thumb" style={{ marginTop: 14 }}>{p.e}</Link>
      <h3><Link href={`/product/${p.id}`}>{p.name}</Link></h3>
      <span className="unit">{p.unit}</span>
      <div className="price-row"><span className="price">{fmt(p.price)}</span>{p.was && <span className="was">{fmt(p.was)}</span>}</div>
      <QtyControl id={p.id} />
    </article>
  );
}
