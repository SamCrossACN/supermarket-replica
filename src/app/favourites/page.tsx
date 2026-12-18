"use client";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store";
import ProductCard from "@/components/ProductCard";

export default function Favourites() {
  const { favs, user, ready } = useStore();
  const list = PRODUCTS.filter((p) => favs.includes(p.id));
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link> › My favourites</div>
      <h2>My favourites</h2>
      <div className="grid">
        {!ready ? null : list.length ? list.map((p) => <ProductCard key={p.id} p={p} />) : (
          <div className="empty">{user ? "No favourites yet. Tap the heart on a product." : "Log in to see your favourites."}</div>
        )}
      </div>
    </div>
  );
}
