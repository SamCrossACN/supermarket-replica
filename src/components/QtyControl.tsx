"use client";
import { useStore } from "@/lib/store";

export default function QtyControl({ id }: { id: number }) {
  const { cart, change } = useStore();
  const n = cart[id] || 0;
  return n ? (
    <div className="qty">
      <button onClick={() => change(id, -1)} aria-label="Remove one">−</button>
      <span>{n} in trolley</span>
      <button onClick={() => change(id, 1)} aria-label="Add one">+</button>
    </div>
  ) : (
    <button className="add" onClick={() => change(id, 1)}>Add to trolley</button>
  );
}
