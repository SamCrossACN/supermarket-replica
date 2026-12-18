"use client";
import Link from "next/link";
import { fmt, prod } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Orders() {
  const { orders, reorder, ready } = useStore();
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link> › My orders</div>
      <h2>My orders</h2>
      {!ready ? null : orders.length ? orders.map((o) => (
        <div className="order" key={o.no}>
          <header><span>Order {o.no}</span><span>{fmt(o.total)}</span></header>
          <div className="muted">{new Date(o.date).toLocaleDateString("en-AU")} · {o.mode === "collect" ? "Click&Collect" : "Delivery"} · {o.slot}</div>
          <div style={{ margin: "8px 0" }}>{o.items.map((i) => `${i.n} × ${prod(i.id)?.name ?? "Item"}`).join(", ")}</div>
          <button className="btn ghost" style={{ margin: 0 }} onClick={() => reorder(o.no)}>Add all to trolley</button>
        </div>
      )) : <div className="empty">No orders yet.</div>}
    </div>
  );
}
