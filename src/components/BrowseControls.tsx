"use client";
import { useRouter } from "next/navigation";

export default function BrowseControls({ basePath, baseQuery, sort, sp }: { basePath: string; baseQuery: Record<string, string>; sort: string; sp: boolean }) {
  const router = useRouter();
  const nav = (next: { sort?: string; sp?: boolean }) => {
    const qs = new URLSearchParams(baseQuery);
    const s = next.sort ?? sort, o = next.sp ?? sp;
    if (s !== "relevance") qs.set("sort", s);
    if (o) qs.set("sp", "1");
    const str = qs.toString();
    router.push(str ? `${basePath}?${str}` : basePath);
  };
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <label className="muted" style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <input type="checkbox" id="spOnly" checked={sp} onChange={(e) => nav({ sp: e.target.checked })} /> On special only
      </label>
      <label className="muted">Sort by{" "}
        <select id="sortSel" value={sort} onChange={(e) => nav({ sort: e.target.value })}>
          <option value="relevance">Relevance</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name A–Z</option>
        </select>
      </label>
    </div>
  );
}
