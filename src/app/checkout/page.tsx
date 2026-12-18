"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { DEMO_DETAILS as D, fmt, timeSlots } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Checkout() {
  const { totals: t, loc, user, ready, setModal, placeOrder } = useStore();
  const router = useRouter();
  const [err, setErr] = useState("");
  const slots = useMemo(() => timeSlots(), []);

  if (!ready) return <div className="wrap" />;
  if (!t.items.length) return <div className="wrap"><div className="empty">Your trolley is empty. <Link href="/browse/all">Start shopping</Link></div></div>;
  const collect = loc?.mode === "collect";

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!loc) return setErr("Please set your delivery or Click&Collect location.");
    if (!t.minOk) return setErr("Delivery orders need a minimum spend of $50.");
    if (!collect && !(f.addr || "").trim()) return setErr("Enter a delivery address.");
    if (!f.slot) return setErr("Select a time slot.");
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Enter your name and a valid email.");
    if (f.phone.replace(/\D/g, "").length < 10) return setErr("Enter a valid 10-digit mobile number.");
    if (f.card.replace(/\D/g, "").length < 13) return setErr("Enter a card number.");
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.exp)) return setErr("Expiry must be MM/YY.");
    if (!/^\d{3,4}$/.test(f.cvv)) return setErr("Enter the card security code.");
    
    // Purchase Hook
    
    
    const no = placeOrder({ slot: f.slot, mode: loc.mode, place: loc.place });
    router.push(`/order/${no}`);
  };

  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link> › Checkout</div>
      <h2>Checkout</h2>
      <form className="checkout" id="coForm" noValidate onSubmit={submit}>
        <div>
          <div className="panel">
            <h3>1. {collect ? "Click&Collect" : "Delivery"}</h3>
            {loc ? (
              <p>{collect ? "Collect from" : "Deliver to postcode"} <b>{loc.place}</b>{" "}
                <a href="#" style={{ color: "var(--red)" }} onClick={(e) => { e.preventDefault(); setModal({ kind: "location" }); }}>Change</a></p>
            ) : (
              <p className="warn">Choose delivery or Click&amp;Collect first.{" "}
                <a href="#" style={{ color: "var(--red)" }} onClick={(e) => { e.preventDefault(); setModal({ kind: "location" }); }}>Set location</a></p>
            )}
            {loc && !collect && <div className="field"><label>Street address</label><input type="text" name="addr" defaultValue={D.addr} placeholder="1 Example St, Suburb" /></div>}
            <div className="field"><label>Time slot</label>
              <select name="slot" defaultValue={slots[2]}><option value="">Select a time slot</option>{slots.map((s) => <option key={s}>{s}</option>)}</select></div>
            <div className="field"><label>If an item is unavailable</label>
              <select name="sub"><option>Choose a similar product</option><option>Don&apos;t substitute</option></select></div>
          </div>
          <div className="panel">
            <h3>2. Your details</h3>
            <div className="two">
              <div className="field"><label>Full name</label><input type="text" name="name" defaultValue={user?.name ?? D.name} key={user?.name} /></div>
              <div className="field"><label>Email</label><input type="email" name="email" defaultValue={user?.email ?? D.email} key={user?.email} /></div>
              <div className="field"><label>Mobile</label><input type="tel" name="phone" defaultValue={D.phone} placeholder="04xx xxx xxx" /></div>
            </div>
          </div>
          <div className="panel">
            <h3>3. Payment</h3>
            <div className="note">Demo only. Use a made-up number such as 4242 4242 4242 4242. Never enter a real card.</div>
            <div className="field"><label>Card number</label><input type="text" name="card" defaultValue={D.card} inputMode="numeric" placeholder="4242 4242 4242 4242" autoComplete="off" /></div>
            <div className="two">
              <div className="field"><label>Expiry (MM/YY)</label><input type="text" name="exp" defaultValue={D.exp} placeholder="12/30" autoComplete="off" /></div>
              <div className="field"><label>CVV</label><input type="text" name="cvv" defaultValue={D.cvv} maxLength={4} placeholder="123" autoComplete="off" /></div>
            </div>
          </div>
          {err && <div className="err" id="coErr">{err}</div>}
        </div>
        <aside className="panel sum">
          <h3>Order summary</h3>
          {t.items.map(({ p, n }) => <div className="r" key={p.id}><span>{n} × {p.name}</span><span>{fmt(p.price * n)}</span></div>)}
          <div className="r" style={{ borderTop: "1px solid var(--line)", marginTop: 8 }}><span>Subtotal</span><span>{fmt(t.sub)}</span></div>
          <div className="r"><span>{collect ? "Click&Collect" : "Delivery fee"}</span><span>{t.fee ? fmt(t.fee) : "Free"}</span></div>
          {t.savings > 0 && <div className="r sav"><span>Total savings</span><span>{fmt(t.savings)}</span></div>}
          <div className="r tot"><span>Total</span><span>{fmt(t.total)}</span></div>
          {!t.minOk && <p className="warn">Delivery minimum is $50. Add {fmt(50 - t.sub)} more or switch to Click&amp;Collect.</p>}
          <button className="btn red full" type="submit">Place order</button>
        </aside>
      </form>
    </div>
  );
}
