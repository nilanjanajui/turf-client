"use client";

import { useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useFetch } from "@/lib/useFetch";
import { SPORTS } from "@/lib/api";
import TurfCard from "@/components/TurfCard";
import { Empty, ErrorBox, Spinner, inputClass } from "@/components/ui";

// All filters live in the URL (?search=&sport=&sort=&page=), so the server
// does the searching, and a filtered page can be shared or reloaded.
export default function TurfList() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(params.get("search") ?? "");
  const timer = useRef(null);

  const { data, error, loading, reload } = useFetch(`/turfs?${params.toString()}&limit=9`);

  // Change one filter; any filter change goes back to page 1.
  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    router.replace(`${pathname}?${next}`, { scroll: false });
  };

  // Wait until the user stops typing for 400ms, so we don't call the server on every key.
  const handleSearch = (value) => {
    setSearch(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setParam("search", value.trim()), 400);
  };

  const page = Number(params.get("page")) || 1;

  return (
    <>
      <div className="mt-6 grid gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input
          className={`${inputClass} lg:col-span-2`}
          placeholder="Search by name or area..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          aria-label="Search turfs"
        />
        <select
          className={inputClass}
          value={params.get("sport") ?? ""}
          onChange={(e) => setParam("sport", e.target.value)}
          aria-label="Sport"
        >
          <option value="">All sports</option>
          {SPORTS.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s[0].toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
        <select
          className={inputClass}
          value={params.get("maxPrice") ?? ""}
          onChange={(e) => setParam("maxPrice", e.target.value)}
          aria-label="Max price"
        >
          <option value="">Any price</option>
          <option value="1000">Up to ৳1,000</option>
          <option value="2000">Up to ৳2,000</option>
          <option value="3000">Up to ৳3,000</option>
        </select>
        <select
          className={inputClass}
          value={params.get("sort") ?? "newest"}
          onChange={(e) => setParam("sort", e.target.value)}
          aria-label="Sort"
        >
          <option value="newest">Newest first</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      <div className="mt-6">
        {loading ? (
          <Spinner label="Finding turfs..." />
        ) : error ? (
          <ErrorBox message={error} onRetry={reload} />
        ) : data.turfs.length === 0 ? (
          <Empty title="No turfs match your search">Try another area or remove a filter.</Empty>
        ) : (
          <>
            <p className="mb-3 text-sm text-gray-500">{data.total} turfs found</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.turfs.map((t) => (
                <TurfCard key={t._id} turf={t} />
              ))}
            </div>
            {data.totalPages > 1 && (
              <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Pages">
                <button
                  className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
                  disabled={page <= 1}
                  onClick={() => setParam("page", page - 1)}
                >
                  Previous
                </button>
                {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setParam("page", n)}
                    aria-current={n === page ? "page" : undefined}
                    className={`h-9 w-9 rounded-lg border ${n === page ? "border-green-600 bg-green-600 text-white" : ""}`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
                  disabled={page >= data.totalPages}
                  onClick={() => setParam("page", page + 1)}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </>
  );
}
