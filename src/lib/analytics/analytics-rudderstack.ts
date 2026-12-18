"use client";
import { RudderAnalytics } from "@rudderstack/analytics-js";
import type { Product } from "../data";

const WRITE_KEY = process.env.NEXT_PUBLIC_RUDDERSTACK_WRITE_KEY;
const DATA_PLANE_URL = process.env.NEXT_PUBLIC_RUDDERSTACK_DATAPLANE_URL;

let client: RudderAnalytics | null = null;

/** Initialise once, browser only. Safe to call repeatedly. */
export function initAnalytics_RudderStack() {
  if (typeof window === "undefined" || client) return;
  if (!WRITE_KEY || !DATA_PLANE_URL) {
    console.warn("RudderStack not configured: set NEXT_PUBLIC_RUDDERSTACK_WRITE_KEY and NEXT_PUBLIC_RUDDERSTACK_DATAPLANE_URL");
    return;
  }
  client = new RudderAnalytics();
  client.load(WRITE_KEY, DATA_PLANE_URL);
}

const productProps = (p: Product, quantity: number) => ({
  product_id: String(p.id),
  name: p.name,
  category: p.cat,
  price: p.price,
  quantity,
});

export function trackProductAdded_RudderStack(p: Product, quantity: number) {
  client?.track("Product Added", { ...productProps(p, quantity), currency: "AUD" });
}

export function trackOrderCompleted_RudderStack(o: {
  orderId: string;
  total: number;
  shipping: number;
  discount: number;
  mode: string;
  items: { p: Product; n: number }[];
}) {
  client?.track("Order Completed", {
    order_id: o.orderId,
    total: o.total,
    shipping: o.shipping,
    discount: o.discount,
    currency: "AUD",
    fulfilment_mode: o.mode,
    products: o.items.map(({ p, n }) => productProps(p, n)),
  });
}
