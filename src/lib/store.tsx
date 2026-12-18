"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DEFAULT_CART, DEFAULT_LOC, SEED_VERSION, prod, type Product } from "./data";
import { trackOrderCompleted_RudderStack, trackProductAdded_RudderStack } from "./analytics/analytics-rudderstack";
import { trackOrderCompleted_Snowplow } from "./analytics/analytics-snowplow";

export type User = { name: string; email: string };
export type Loc = { mode: "delivery" | "collect"; place: string; postcode?: string; store?: string };
export type Order = { no: string; date: string; slot: string; mode: string; place: string; total: number; items: { id: number; n: number }[] };
export type ModalState = { kind: "location"; mode?: "delivery" | "collect" } | { kind: "account"; tab?: "login" | "signup" } | null;

type Totals = { items: { p: Product; n: number }[]; sub: number; savings: number; count: number; fee: number; total: number; minOk: boolean };

type Store = {
  ready: boolean;
  cart: Record<number, number>;
  favs: number[];
  user: User | null;
  loc: Loc | null;
  orders: Order[];
  totals: Totals;
  drawer: boolean;
  modal: ModalState;
  toast: string;
  setDrawer: (v: boolean) => void;
  setModal: (m: ModalState) => void;
  say: (m: string) => void;
  change: (id: number, d: number) => void;
  remove: (id: number) => void;
  toggleFav: (id: number) => void;
  setLoc: (l: Loc) => void;
  login: (u: User) => void;
  logout: () => void;
  placeOrder: (o: Omit<Order, "no" | "date" | "total" | "items">) => string;
  reorder: (no: string) => void;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
};

function read<T>(k: string, d: T): T {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; }
}
function write(k: string, v: unknown) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [favs, setFavs] = useState<number[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loc, setLocState] = useState<Loc | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [modal, setModal] = useState<ModalState>(null);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Load persisted state after mount so server and client markup match on first render.
  useEffect(() => {
    // Demo defaults: start with a ready-to-checkout trolley and a delivery location when nothing is saved.
    // A version flag replaces any stale saved trolley or location once, so old browser state can't block checkout.
    const fresh = read<number>("seedV", 0) !== SEED_VERSION;
    const saved = read<Record<number, number>>("cart", {});
    setCart(!fresh && Object.keys(saved).length ? saved : DEFAULT_CART);
    setFavs(read("favs", [])); setUser(read("user", null));
    setLocState((!fresh && read<Loc | null>("loc", null)) || DEFAULT_LOC);
    write("seedV", SEED_VERSION);
    setOrders(read("orders", [])); setReady(true);
  }, []);
  useEffect(() => { if (ready) { write("cart", cart); write("favs", favs); write("user", user); write("loc", loc); write("orders", orders); } }, [ready, cart, favs, user, loc, orders]);

  const say = useCallback((m: string) => {
    setToast(m); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(""), 1800);
  }, []);

  const totals = useMemo<Totals>(() => {
    const items = Object.entries(cart).map(([id, n]) => ({ p: prod(id)!, n })).filter((i) => i.p);
    const sub = items.reduce((s, i) => s + i.p.price * i.n, 0);
    const savings = items.reduce((s, i) => s + (i.p.was ? (i.p.was - i.p.price) * i.n : 0), 0);
    const count = items.reduce((s, i) => s + i.n, 0);
    const collect = loc?.mode === "collect";
    const fee = !items.length || collect ? 0 : sub >= 100 ? 0 : sub >= 50 ? 7 : 12;
    return { items, sub, savings, count, fee, total: sub + fee, minOk: collect || sub >= 50 };
  }, [cart, loc]);

  const change = useCallback((id: number, d: number) => {
    // Track outside the state updater: updaters must stay pure (React may run them twice).
    const p = prod(id);
    if (d > 0 && p) trackProductAdded_RudderStack(p, d);
    setCart((c) => {
      const n = Math.max(0, (c[id] || 0) + d);
      const next = { ...c };
      if (n) next[id] = n; else delete next[id];
      if (d > 0 && n === 1) say("Added to trolley");
      return next;
    });
  }, [say]);
  const remove = useCallback((id: number) => setCart((c) => { const n = { ...c }; delete n[id]; return n; }), []);
  const toggleFav = useCallback((id: number) => {
    if (!user) { say("Log in to save favourites"); setModal({ kind: "account" }); return; }
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }, [user, say]);
  const setLoc = useCallback((l: Loc) => setLocState(l), []);
  const login = useCallback((u: User) => setUser(u), []);
  const logout = useCallback(() => setUser(null), []);
  const placeOrder: Store["placeOrder"] = useCallback((o) => {
    const no = "D" + Math.floor(100000 + Math.random() * 900000);
    setOrders((os) => [{ ...o, no, date: new Date().toISOString(), total: totals.total, items: totals.items.map(({ p, n }) => ({ id: p.id, n })) }, ...os]);
    
    // Event Collection
    trackOrderCompleted_RudderStack({ orderId: no, total: totals.total, shipping: totals.fee, discount: totals.savings, mode: o.mode, items: totals.items });
    trackOrderCompleted_Snowplow({
      transaction_id: no,
      revenue: totals.total,
      currency: "AUD",
      payment_method: o.mode,
      total_quantity: totals.count,
      tax: (totals.total - totals.fee) * 0.1,
      shipping: totals.fee,
      // Same products as the RudderStack call above. The catalogue has no brand or stock data, so those are fixed values.
      products: totals.items.map(({ p, n }) => ({
        id: String(p.id),
        name: p.name,
        brand: "Demo Brand",
        category: p.cat,
        price: p.price,
        inventory_status: "in stock",
        currency: "AUD",
        quantity: n,
      })),
    });

    setCart({});
    return no;
  }, [totals]);
  const reorder = useCallback((no: string) => {
    const o = orders.find((x) => x.no === no);
    if (!o) return;
    o.items.forEach((i) => { const p = prod(i.id); if (p) trackProductAdded_RudderStack(p, i.n); });
    setCart((c) => { const n = { ...c }; o.items.forEach((i) => (n[i.id] = (n[i.id] || 0) + i.n)); return n; });
    say("Added to trolley");
  }, [orders, say]);

  const value: Store = { ready, cart, favs, user, loc, orders, totals, drawer, modal, toast, setDrawer, setModal, say, change, remove, toggleFav, setLoc, login, logout, placeOrder, reorder };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
