"use client";
import { useStore } from "@/lib/store";

export default function HeroTiles() {
  const { setModal } = useStore();
  return (
    <div className="hero-side">
      <a className="tile t1" href="#" onClick={(e) => { e.preventDefault(); setModal({ kind: "location", mode: "collect" }); }}><h3>Click&amp;Collect</h3><p>Order online, pick up in store.</p></a>
      <a className="tile t2" href="#" onClick={(e) => { e.preventDefault(); setModal({ kind: "account", tab: "signup" }); }}><h3>Flybuys</h3><p>Earn points on every shop.</p></a>
    </div>
  );
}
