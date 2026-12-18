"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATS, fmt } from "@/lib/data";
import { useStore } from "@/lib/store";

type Sug = { label: string; sub: string; href: string };

export default function Header() {
  const { user, loc, totals, setDrawer, setModal } = useStore();
  const router = useRouter();
  const path = usePathname();
  const [q, setQ] = useState("");
  const [sugs, setSugs] = useState<Sug[]>([]);
  const [sel, setSel] = useState(-1);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!q.trim()) { setSugs([]); return; }
    const ctl = new AbortController();
    const t = setTimeout(() => {
      fetch(`/api/suggest?q=${encodeURIComponent(q)}`, { signal: ctl.signal })
        .then((r) => r.json()).then((d) => { setSugs(d); setSel(-1); setOpen(true); }).catch(() => {});
    }, 120);
    return () => { clearTimeout(t); ctl.abort(); };
  }, [q]);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const pick = (s: Sug) => { setOpen(false); setQ(""); router.push(s.href); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setOpen(false);
    if (sel >= 0 && sugs[sel]) return pick(sugs[sel]);
    const v = q.trim();
    router.push(v ? `/search?q=${encodeURIComponent(v)}` : "/browse/all");
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (!open || !sugs.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => (s + (e.key === "ArrowDown" ? 1 : -1) + sugs.length) % sugs.length);
    } else if (e.key === "Escape") setOpen(false);
  };

  const active = path.startsWith("/browse/") ? path.split("/")[2] : path === "/" ? "" : "none";

  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="wrap top-strip-inner">
          <Link href="/">Coles Supermarkets</Link><Link href="/">Coles Liquor</Link><Link href="/">Coles Express</Link><Link href="/">Coles Financial Services</Link>
          <span className="spacer" />
          <a href="#" onClick={(e) => { e.preventDefault(); setModal({ kind: "location" }); }}>Find a store</a><Link href="/">Help</Link>
        </div>
      </div>
      <div className="wrap main-bar">
        <Link className="logo" href="/" aria-label="Home"><span>coles</span></Link>
        <form className="search" role="search" autoComplete="off" onSubmit={submit} ref={box}>
          <input id="searchInput" type="search" placeholder="Search for products" aria-label="Search for products" value={q}
            onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} />
          <button type="submit" aria-label="Search">&#128269;</button>
          {open && sugs.length > 0 && (
            <ul className="suggest" id="suggest">
              {sugs.map((s, i) => (
                <li key={s.href} className={i === sel ? "sel" : ""} onClick={() => pick(s)}><span>{s.label}</span><small>{s.sub}</small></li>
              ))}
            </ul>
          )}
        </form>
        <a className="hdr-link" href="#" onClick={(e) => { e.preventDefault(); setModal({ kind: "location" }); }}>
          &#128205;
          <span id="locLabel">{loc ? (<>{loc.mode === "collect" ? "Click&Collect" : "Delivery"}<br /><small>{loc.place}</small></>) : (<>Set location<br /><small>Delivery or Click&amp;Collect</small></>)}</span>
        </a>
        <a className="hdr-link" href="#" onClick={(e) => { e.preventDefault(); setModal({ kind: "account" }); }}>
          &#128100;
          <span id="userLabel">{user ? (<>Hi, {user.name}<br /><small>My account</small></>) : (<>Log in<br /><small>or Sign up</small></>)}</span>
        </a>
        <Link className="hdr-link" href="/favourites" title="Favourites">&#9825;</Link>
        <button className="cart-btn" id="cartBtn" onClick={() => setDrawer(true)}>
          &#128722; <span id="cartTotal">{fmt(totals.sub)}</span><b id="cartCount">{totals.count}</b>
        </button>
      </div>
      <nav className="cat-nav">
        <div className="wrap cat-nav-inner">
          {[{ id: "all", name: "All products" }, ...CATS].map((c) => (
            <Link key={c.id} href={`/browse/${c.id}`} className={c.id === active ? "active" : ""}>{c.name}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
