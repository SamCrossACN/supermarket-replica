"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { STORES } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Modals() {
  const { modal, setModal } = useStore();
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setModal(null); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [setModal]);
  if (!modal) return null;
  const close = () => setModal(null);
  return (
    <div className="modal-wrap" id="modalWrap" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="modal" role="dialog" aria-modal="true">
        <button className="x" onClick={close} aria-label="Close">&times;</button>
        {modal.kind === "location" ? <LocationForm initial={modal.mode} onDone={close} /> : <Account initial={modal.tab} onDone={close} />}
      </div>
    </div>
  );
}

function LocationForm({ initial, onDone }: { initial?: "delivery" | "collect"; onDone: () => void }) {
  const { loc, setLoc, say } = useStore();
  const [mode, setMode] = useState<"delivery" | "collect">(initial ?? loc?.mode ?? "delivery");
  const [pc, setPc] = useState(loc?.postcode ?? "");
  const [store, setStore] = useState(loc?.store ?? "");
  const [err, setErr] = useState("");
  const save = () => {
    if (mode === "delivery") {
      if (!/^\d{4}$/.test(pc.trim())) return setErr("Enter a valid 4-digit Australian postcode.");
      setLoc({ mode, postcode: pc.trim(), place: `Postcode ${pc.trim()}` });
    } else {
      if (!store) return setErr("Please choose a store.");
      setLoc({ mode, store, place: "Coles " + store.split(" ")[0] });
    }
    say("Location updated"); onDone();
  };
  return (
    <>
      <h3>Choose how you shop</h3>
      <div className="tabs">
        <button className={mode === "delivery" ? "on" : ""} onClick={() => { setMode("delivery"); setErr(""); }}>Delivery</button>
        <button className={mode === "collect" ? "on" : ""} onClick={() => { setMode("collect"); setErr(""); }}>Click&amp;Collect</button>
      </div>
      {mode === "delivery" ? (
        <>
          <div className="field"><label htmlFor="pc">Postcode</label>
            <input type="text" id="pc" inputMode="numeric" maxLength={4} placeholder="e.g. 3000" value={pc} onChange={(e) => setPc(e.target.value)} /></div>
          <p className="muted">Delivery from $7–$12. Free on orders over $100. Minimum order $50.</p>
        </>
      ) : (
        <>
          {STORES.map((s) => (
            <div key={s} className={`store ${store === s ? "on" : ""}`} onClick={() => setStore(s)}>🏬 <div><b>Coles {s.split(" ")[0]}</b><br /><small>{s}</small></div></div>
          ))}
          <p className="muted">Click&amp;Collect is free.</p>
        </>
      )}
      {err && <div className="err" id="locErr">{err}</div>}
      <button className="btn red full" onClick={save}>Confirm</button>
    </>
  );
}

function Account({ initial, onDone }: { initial?: "login" | "signup"; onDone: () => void }) {
  const { user, login, logout, say } = useStore();
  const [tab, setTab] = useState<"login" | "signup">(initial ?? "login");
  const [err, setErr] = useState("");
  if (user) {
    return (
      <>
        <h3>My account</h3>
        <p><b>{user.name}</b><br />{user.email}</p>
        <p><Link className="btn ghost" href="/orders" onClick={onDone}>My orders</Link> <Link className="btn ghost" href="/favourites" onClick={onDone}>Favourites</Link></p>
        <button className="btn red full" onClick={() => { logout(); onDone(); say("Logged out"); }}>Log out</button>
      </>
    );
  }
  const up = tab === "signup";
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
    if (!f.get("pw")) return setErr("Enter a password.");
    const name = String(f.get("name") ?? "").trim() || email.split("@")[0];
    login({ name, email }); onDone(); say(`Welcome, ${name}`);
  };
  return (
    <>
      <h3>{up ? "Create account" : "Log in"}</h3>
      <div className="tabs">
        <button className={up ? "" : "on"} onClick={() => { setTab("login"); setErr(""); }}>Log in</button>
        <button className={up ? "on" : ""} onClick={() => { setTab("signup"); setErr(""); }}>Sign up</button>
      </div>
      <div className="note">Demo only: any details work and nothing leaves your browser. Don&apos;t enter a real password.</div>
      <form id="authForm" noValidate onSubmit={submit} key={tab}>
        {up && <div className="field"><label>Name</label><input type="text" name="name" autoComplete="off" /></div>}
        <div className="field"><label>Email</label><input type="email" name="email" autoComplete="off" /></div>
        <div className="field"><label>Password</label><input type="password" name="pw" autoComplete="off" /></div>
        {err && <div className="err" id="authErr">{err}</div>}
        <button className="btn red full" type="submit">{up ? "Sign up" : "Log in"}</button>
      </form>
    </>
  );
}
