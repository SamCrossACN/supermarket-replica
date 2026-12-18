"use client";
import { useRouter } from "next/navigation";
import { fmt } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function CartDrawer() {
  const { drawer, setDrawer, totals: t, loc, change, remove, say } = useStore();
  const router = useRouter();
  const need = Math.max(0, 100 - t.sub);
  const collect = loc?.mode === "collect";
  const checkout = () => {
    setDrawer(false);
    if (!t.items.length) return say("Your trolley is empty");
    router.push("/checkout");
  };
  return (
    <>
      <div className={`overlay ${drawer ? "open" : ""}`} onClick={() => setDrawer(false)} />
      <aside className={`drawer ${drawer ? "open" : ""}`} aria-label="Trolley">
        <div className="drawer-head"><h3>My trolley</h3><button onClick={() => setDrawer(false)} aria-label="Close">&times;</button></div>
        <div className="drawer-body">
          {t.items.length ? t.items.map(({ p, n }) => (
            <div className="line" key={p.id}>
              <span className="e">{p.e}</span>
              <div className="info"><b>{p.name}</b>{fmt(p.price)} · {p.unit}
                <div className="mini">
                  <button onClick={() => change(p.id, -1)}>−</button><span>{n}</span><button onClick={() => change(p.id, 1)}>+</button>
                  <button onClick={() => remove(p.id)} title="Remove" style={{ width: "auto", padding: "0 8px", borderRadius: 12 }}>Remove</button>
                </div>
              </div>
              <strong>{fmt(p.price * n)}</strong>
            </div>
          )) : <p className="muted" style={{ padding: "30px 0", textAlign: "center" }}>Your trolley is empty.</p>}
        </div>
        <div className="drawer-foot">
          {t.items.length > 0 && !collect && (
            <>
              <div className="muted">{need ? `Spend ${fmt(need)} more for free delivery` : "You've unlocked free delivery"}</div>
              <div className="ship"><i style={{ width: `${Math.min(100, t.sub)}%` }} /></div>
            </>
          )}
          {t.savings > 0 && <div className="row" style={{ fontSize: 14 }}><span>You&apos;re saving</span><strong style={{ color: "#0a7a2f" }}>{fmt(t.savings)}</strong></div>}
          <div className="row"><span>Estimated total</span><strong>{fmt(t.total)}</strong></div>
          <button className="btn full" id="checkoutBtn" onClick={checkout}>Checkout</button>
        </div>
      </aside>
    </>
  );
}
