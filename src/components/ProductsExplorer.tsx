"use client";

import { useEffect, useMemo, useState } from "react";
import {
  categories,
  getProductsByCategory,
  getProductsInCatalogueOrder,
  products,
} from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

type SortKey = "default" | "name-asc" | "name-desc" | "price-asc" | "price-desc";

export function ProductsExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [standard, setStandard] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<SortKey>("default");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const q = new URLSearchParams(window.location.search).get("q");
      if (q) setQuery(q);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const standardOptions = [
    { value: "all", label: "All Standards" },
    { value: "IEC 60529", label: "IEC 60529" },
    { value: "IEC 61032", label: "IEC 61032" },
    { value: "IEC 61010-1", label: "IEC 61010-1" },
    { value: "IEC 60068-2-75", label: "IEC 60068-2-75" },
    { value: "IEC 60601", label: "IEC 60601" },
  ];

  const productStandard = (p: { standard?: string; specs?: { label: string; value: string }[] }) =>
    p.standard ?? p.specs?.find((s) => s.label === "Standard")?.value;

  const filtered = useMemo(() => {
    let list = category === "all" ? getProductsInCatalogueOrder() : products;

    if (category !== "all") {
      list = getProductsByCategory(category);
    }

    if (standard !== "all") {
      list = list.filter((p) => {
        const s = productStandard(p);
        return Boolean(s && s.toLowerCase().includes(standard.toLowerCase()));
      });
    }

    if (inStock) {
      list = list.filter((p) => !p.priceOnRequest && p.price > 0);
    }

    if (priceRange !== "all") {
      if (priceRange === "request") {
        list = list.filter((p) => p.priceOnRequest);
      } else {
        const [low, high] = priceRange.split("-").map(Number);
        list = list.filter((p) => {
          if (p.priceOnRequest) return false;
          const price = p.price;
          if (priceRange === "100000-max") return price > 100000;
          return price > low && price <= high;
        });
      }
    }

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    switch (sort) {
      case "name-asc":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        list = [...list].sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-asc":
        list = [...list].sort((a, b) => {
          const pa = a.priceOnRequest ? Infinity : a.price;
          const pb = b.priceOnRequest ? Infinity : b.price;
          return pa - pb;
        });
        break;
      case "price-desc":
        list = [...list].sort((a, b) => {
          const pa = a.priceOnRequest ? 0 : a.price;
          const pb = b.priceOnRequest ? 0 : b.price;
          return pb - pa;
        });
        break;
      default:
        break;
    }

    return list;
  }, [query, category, standard, priceRange, inStock, sort]);

  const hasFilters = query.trim() !== "" || category !== "all" || sort !== "default";

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setSort("default");
  };

  return (
    <div>
      {/* Control Filter Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid gap-4 md:grid-cols-3">
          {/* Search Box */}
          <div className="relative">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Search Catalogue
            </label>
            <div className="relative">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search probe, IP chamber, hammer..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
              />
              <svg
                className="absolute left-3.5 top-3 h-4 w-4 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
          </div>

          {/* Category Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            >
              <option value="all">All Categories ({products.length} Products)</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.count ?? 0})
                </option>
              ))}
            </select>
          </div>

          {/* Standard Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Standard
            </label>
            <select
              value={standard}
              onChange={(e) => setStandard(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            >
              {standardOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Price Range
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            >
              <option value="all">All Prices</option>
              <option value="0-5000">₹0 – ₹5,000</option>
              <option value="5000-25000">₹5,001 – ₹25,000</option>
              <option value="25000-100000">₹25,001 – ₹100,000</option>
              <option value="100000-max">₹100,001+</option>
              <option value="request">Price on Request</option>
            </select>
          </div>

          {/* In Stock Toggle */}
          <div className="flex items-center gap-2">
            <input
              id="in-stock"
              type="checkbox"
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
              className="rounded border-slate-200 bg-slate-50 text-brand-600 focus:ring-0 focus:ring-offset-0"
            />
            <label htmlFor="in-stock" className="text-xs font-bold uppercase tracking-wider text-slate-700 cursor-pointer">
              In Stock
            </label>
          </div>

          {/* Sort Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Sort By
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            >
              <option value="default">Default Catalogue Order</option>
              <option value="name-asc">Alphabetical (A - Z)</option>
              <option value="name-desc">Alphabetical (Z - A)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Active Filters Bar */}
        {hasFilters && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-2 text-[13px] text-slate-700 font-medium">
              <span>Filtering results</span>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-bold text-brand-600 hover:text-brand-800 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">
          Showing <span className="text-brand-700 font-bold">{filtered.length}</span> of {products.length} instruments
        </p>
      </div>

      {/* Grid of Products */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <p className="mt-4 text-base font-bold text-slate-800">No matching instruments found</p>
          <p className="mt-1 text-sm text-slate-600">
            Try adjusting your search query or selecting a different category.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-full bg-brand-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-brand-700"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
