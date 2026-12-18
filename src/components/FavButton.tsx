"use client";
import { useStore } from "@/lib/store";

export default function FavButton({ id }: { id: number }) {
  const { favs, toggleFav } = useStore();
  const on = favs.includes(id);
  return <button className="btn ghost" onClick={() => toggleFav(id)}>{on ? "♥ Saved to favourites" : "♡ Save to favourites"}</button>;
}
