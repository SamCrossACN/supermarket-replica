export type Product = { id: number; name: string; unit: string; price: number; cat: string; e: string; was?: number };
export type Cat = { id: string; name: string; e: string };

export const CATS: Cat[] = [
  { id: "specials", name: "Specials", e: "🏷️" },
  { id: "fruit", name: "Fruit & Veg", e: "🍎" },
  { id: "meat", name: "Meat & Seafood", e: "🥩" },
  { id: "dairy", name: "Dairy, Eggs & Fridge", e: "🥛" },
  { id: "bakery", name: "Bakery", e: "🍞" },
  { id: "pantry", name: "Pantry", e: "🥫" },
  { id: "drinks", name: "Drinks", e: "🥤" },
  { id: "frozen", name: "Frozen", e: "🍦" },
];

const P = (id: number, name: string, unit: string, price: number, cat: string, e: string, was?: number): Product => ({ id, name, unit, price, cat, e, was });

export const PRODUCTS: Product[] = [
  P(1, "Bananas Cavendish", "per kg", 3.5, "fruit", "🍌"),
  P(2, "Pink Lady Apples", "per kg", 4.9, "fruit", "🍎", 6.5),
  P(3, "Avocado Hass", "each", 1.9, "fruit", "🥑", 2.8),
  P(4, "Carrots Prepacked 1kg", "1kg", 1.5, "fruit", "🥕"),
  P(5, "Broccoli", "per kg", 5.9, "fruit", "🥦"),
  P(6, "Strawberries 250g", "250g", 3.0, "fruit", "🍓", 4.5),
  P(26, "Truss Tomatoes", "per kg", 6.9, "fruit", "🍅"),
  P(27, "Lebanese Cucumbers", "per kg", 3.9, "fruit", "🥒"),
  P(28, "Blueberries 125g", "125g", 3.5, "fruit", "🫐", 5.0),
  P(38, "Washed Potatoes 2kg", "2kg", 4.5, "fruit", "🥔"),
  P(7, "RSPCA Chicken Breast Fillets", "per kg", 11.0, "meat", "🍗"),
  P(8, "Beef Mince Regular 500g", "500g", 6.5, "meat", "🥩", 8.0),
  P(9, "Atlantic Salmon Fillets", "per kg", 29.0, "meat", "🐟"),
  P(25, "Lamb Cutlets", "per kg", 24.0, "meat", "🍖", 30.0),
  P(37, "Rindless Bacon 250g", "250g", 5.5, "meat", "🥓"),
  P(10, "Full Cream Milk 2L", "2L", 3.3, "dairy", "🥛"),
  P(11, "Free Range Eggs 12 Pack", "700g", 6.8, "dairy", "🥚"),
  P(12, "Tasty Cheese Block 500g", "500g", 6.0, "dairy", "🧀", 8.2),
  P(13, "Greek Style Yoghurt 1kg", "1kg", 4.5, "dairy", "🍶"),
  P(30, "Salted Butter 250g", "250g", 4.2, "dairy", "🧈", 5.6),
  P(14, "White Sandwich Loaf", "700g", 2.2, "bakery", "🍞"),
  P(15, "Croissants 4 Pack", "4 pack", 4.0, "bakery", "🥐", 5.0),
  P(29, "Sourdough Loaf", "600g", 4.8, "bakery", "🥖"),
  P(16, "Spaghetti Pasta 500g", "500g", 1.2, "pantry", "🍝"),
  P(17, "Chunky Tomato Pasta Sauce", "500g", 2.5, "pantry", "🥫", 3.4),
  P(18, "Basmati Rice 1kg", "1kg", 3.8, "pantry", "🍚"),
  P(19, "Peanut Butter Crunchy 375g", "375g", 3.6, "pantry", "🥜"),
  P(31, "Corn Flakes 725g", "725g", 5.0, "pantry", "🥣"),
  P(32, "Extra Virgin Olive Oil 750ml", "750ml", 9.0, "pantry", "🫒", 13.0),
  P(39, "Milk Chocolate Block 180g", "180g", 3.0, "pantry", "🍫", 5.0),
  P(40, "Mixed Nuts 400g", "400g", 7.5, "pantry", "🌰"),
  P(20, "Cola 24 x 375ml Cans", "24 pack", 22.0, "drinks", "🥤", 29.0),
  P(21, "Orange Juice 2L", "2L", 3.9, "drinks", "🍊"),
  P(22, "Ground Coffee 200g", "200g", 7.0, "drinks", "☕", 9.5),
  P(33, "Sparkling Water 10 Pack", "10 x 375ml", 6.0, "drinks", "💧"),
  P(34, "Green Tea 25 Bags", "25 bags", 3.5, "drinks", "🍵"),
  P(23, "Vanilla Ice Cream 2L", "2L", 5.5, "frozen", "🍦", 7.5),
  P(24, "Frozen Peas 1kg", "1kg", 3.2, "frozen", "🫛"),
  P(35, "Margherita Pizza 400g", "400g", 4.0, "frozen", "🍕", 6.0),
  P(36, "Cooked Prawns 500g", "500g", 12.0, "frozen", "🍤"),
];

export const STORES = ["Richmond VIC 3121", "Chatswood NSW 2067", "Indooroopilly QLD 4068", "Subiaco WA 6008", "Adelaide SA 5000"];
export const PAGE_SIZE = 12;

export const fmt = (n: number) => "$" + n.toFixed(2);
export const prod = (id: number | string) => PRODUCTS.find((p) => p.id === Number(id));
export const catName = (id: string) => CATS.find((c) => c.id === id)?.name ?? "";
export const badge = (p: Product) => (p.was ? (p.price <= p.was / 2 ? "HALF PRICE" : "SPECIAL") : "");

export function timeSlots(): string[] {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const wins = ["7am – 11am", "11am – 3pm", "3pm – 7pm", "7pm – 10pm"];
  const out: string[] = [];
  for (let d = 1; d <= 4; d++) {
    const dt = new Date(Date.now() + d * 864e5);
    wins.forEach((w, i) => out.push(`${days[dt.getDay()]} ${dt.getDate()}/${dt.getMonth() + 1}, ${w}${i === 3 ? " (free)" : ""}`));
  }
  return out;
}

export function searchProducts(q: string) {
  const s = q.trim().toLowerCase();
  return s ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(s)) : [];
}

/* ---- Demo defaults: a ready-to-checkout trolley and prefilled checkout details (fictional) ---- */
// product id -> quantity. Subtotal is $111.40: above the $50 delivery minimum and the $100 free-delivery threshold.
export const DEFAULT_CART: Record<number, number> = { 7: 2, 10: 2, 11: 1, 14: 1, 1: 2, 2: 2, 12: 1, 9: 1, 20: 1 };
// Bump this to make every browser reset to the defaults above on its next load.
export const SEED_VERSION = 2;
export const DEFAULT_LOC = { mode: "delivery" as const, postcode: "3000", place: "Postcode 3000" };
export const DEMO_DETAILS = {
  name: "Alex Demo",
  email: "alex.demo@example.com",
  phone: "0412 345 678",
  addr: "1 Example Street, Melbourne VIC 3000",
  card: "4242 4242 4242 4242", // standard test card number, not a real card
  exp: "12/30",
  cvv: "123",
};
