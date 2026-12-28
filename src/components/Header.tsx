"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { categories, siteInfo } from "@/lib/data";

const shopByStandard = [
  { label: "IEC 60529", href: "/standards/iec-60529" },
  { label: "IEC 61032", href: "/standards/iec-61032" },
  { label: "IEC 61010-1", href: "/standards/iec-61010-1" },
  { label: "IEC 60068-2-75", href: "/standards/iec-60068-2-75" },
  { label: "IEC 60601", href: "/standards/iec-60601" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const nav = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
  ];

  const isCurrentRoute = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 shadow-sm shadow-slate-900/5 backdrop-blur-xl">
      {/* Top Bar */}
      <div className="bg-ink-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[11px] sm:px-6 lg:px-8">
          {/* Left status badge */}
          <div className="hidden items-center gap-2 md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span className="font-medium tracking-wide text-slate-200">
              Built to IEC 60529, IEC 61032 and IEC 61010-1
            </span>
            <span className="hidden text-slate-600 lg:inline">|</span>
            <span className="hidden text-slate-400 lg:inline">
              Serving Industries Since 2009
            </span>
          </div>

          {/* Right quick contact links */}
          <div className="ml-auto flex items-center gap-4 sm:gap-6">
            <a
              href={`tel:${siteInfo.phoneHref}`}
              className="flex items-center gap-1.5 font-medium text-slate-300 transition hover:text-white"
            >
              <svg
                className="h-3.5 w-3.5 text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{siteInfo.phone}</span>
            </a>

            <a
              href={`mailto:${siteInfo.email}`}
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-white lg:flex"
            >
              <svg
                className="h-3.5 w-3.5 text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{siteInfo.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex min-w-0 flex-1 items-center gap-2.5 xl:flex-none"
        >
          <div className="relative transition">
            <Image
              src={siteInfo.logo}
              alt=""
              width={190}
              height={54}
              className="h-9 w-auto flex-none object-contain transition duration-300 group-hover:scale-[1.02] sm:h-11"
              priority
            />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-extrabold leading-tight tracking-tight text-brand-800 sm:text-base xl:text-lg">
              Standard Test Equipment
            </span>
            <span className="mt-1 hidden text-[11px] font-medium leading-snug text-slate-500 sm:block xl:text-xs">
              Precision in Every Test. Confidence in Every Result.
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          {nav.map((item) => {
            const isActive = isCurrentRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-xl px-3 py-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-brand-50 font-bold text-brand-800 ring-1 ring-brand-100"
                    : "font-semibold text-slate-600 hover:bg-slate-100 hover:text-brand-800"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1 right-1 h-0.5 rounded-full bg-brand-600" />
                )}
              </Link>
            );
          })}

          {/* Categories Mega Dropdown */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                pathname.startsWith("/category")
                  ? "bg-brand-50 text-brand-800 ring-1 ring-brand-100"
                  : "text-slate-600 hover:bg-slate-100 hover:text-brand-800 group-hover:bg-slate-100 group-hover:text-brand-800"
              }`}
            >
              Categories
              <svg
                className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:rotate-180 group-hover:text-brand-700 group-focus-within:rotate-180"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.06l3.71-3.83a.75.75 0 1 1 1.08 1.04l-4.25 4.39a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* Dropdown Panel */}
            <div className="invisible pointer-events-none absolute right-0 top-full z-50 w-[min(680px,calc(100vw-2rem))] translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15">
                <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-brand-700 p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">Explore our range</p>
                      <p className="mt-1 text-base font-bold text-white">Shop by category or standard</p>
                    </div>
                    <Link href="/products" className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-white hover:text-brand-900">
                      View All →
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 divide-x divide-slate-100">
                  <div className="p-2">
                    <p className="px-3.5 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">Categories</p>
                    <ul className="max-h-[340px] overflow-y-auto">
                      {categories.map((cat) => (
                        <li key={cat.slug}>
                          <Link href={`/category/${cat.slug}`} className="group/item flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-700">
                            <span className="line-clamp-1">{cat.name}</span>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 font-semibold group-hover/item:bg-brand-100 group-hover/item:text-brand-800">{cat.count ?? 0}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-2">
                    <p className="px-3.5 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">Shop by Standard</p>
                    <ul>
                      {shopByStandard.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-700">
                            <span>{s.label}</span>
                            <span className="text-xs text-slate-400">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form onSubmit={submitSearch} className="hidden xl:flex xl:w-48 2xl:w-64">
            <label className="sr-only" htmlFor="header-search">Search products</label>
            <div className="relative w-full">
              <input
                id="header-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-brand-700 transition hover:bg-brand-50 hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              </button>
            </div>
          </form>

          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-900/15 transition hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:inline-flex"
          >
            <span>Request a Quote</span>
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.6L10.7 5.6a.75.75 0 1 1 1.1-1l5.5 5.5a.75.75 0 0 1 0 1.1l-5.5 5.5a.75.75 0 1 1-1.1-1l4.15-4.25H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
            </svg>
          </Link>

          {/* Mobile hamburger button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 xl:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-xl xl:hidden sm:px-6"
        >
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1.5">
            <form onSubmit={submitSearch} className="mb-2 flex gap-2">
              <label className="sr-only" htmlFor="mobile-header-search">Search products</label>
              <input
                id="mobile-header-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products or standards"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-base outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
              />
              <button type="submit" className="rounded-xl bg-brand-700 px-4 text-sm font-bold text-white transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Search</button>
            </form>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isCurrentRoute(item.href) ? "page" : undefined}
                className={`rounded-xl px-4 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  isCurrentRoute(item.href) ? "bg-brand-50 font-bold text-brand-800" : "font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-800"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between px-4 pb-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Shop by standard</span>
              </div>
              <div className="flex flex-wrap gap-2 px-2 pb-3">
                {shopByStandard.map((s) => (
                  <Link key={s.href} href={s.href} onClick={() => setMobileMenuOpen(false)} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                    {s.label}
                  </Link>
                ))}
              </div>
              <div className="flex items-center justify-between px-4 pb-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Categories</span>
                <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="text-xs font-semibold text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">View all products</Link>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-1">
                {categories.map((cat) => (
                  <Link key={cat.slug} href={`/category/${cat.slug}`} onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-700">
                    <span>{cat.name}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{cat.count ?? 0}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 pt-2 border-t border-slate-100">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 rounded-xl bg-brand-700 py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Request a Quote</Link>
              <a href={`tel:${siteInfo.phoneHref}`} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">Call: {siteInfo.phone}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
