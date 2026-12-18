"use client";
import Link from "next/link";
import { use } from "react";
import { fmt } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function OrderConfirmation({ params }: { params: Promise<{ no: string }> }) {
  const { no } = use(params);
  const { orders, ready } = useStore();
  if (!ready) return <div className="wrap" />;
  const o = orders.find((x) => x.no === no);
  if (!o) return <div className="wrap"><div className="empty">Order not found.</div></div>;
  return (
    <div className="wrap">
      <div className="confirm">
        <div className="tick">✅</div>
        <h2>Thanks, your order is placed</h2>
        <p>Order number <b>{o.no}</b></p>
        <p>{o.mode === "collect" ? "Collect from" : "Delivering to"} {o.place}<br />{o.slot}</p>
        <p><b>{fmt(o.total)}</b> · {o.items.reduce((s, i) => s + i.n, 0)} items</p>
        <Link className="btn red" href="/browse/all">Keep shopping</Link> <Link className="btn ghost" href="/orders">My orders</Link>
      </div>
    </div>
  );
}
