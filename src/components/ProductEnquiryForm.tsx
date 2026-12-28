"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export function ProductEnquiryForm({
  productName,
  productCode,
}: {
  productName: string;
  productCode?: string;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "Product Enquiry",
          product: productName,
          productCode: productCode ?? "",
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          company: String(data.get("company") ?? ""),
          quantity: String(data.get("quantity") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
          page: window.location.href,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      trackEvent("generate_lead", {
        form_type: "Product Enquiry",
        product: productName,
      });
      form.reset();
      router.push("/thank-you");
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      {/* Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-brand-50/80 to-sky-50/50 px-5 py-4">
        <h2 className="text-base font-extrabold tracking-tight text-slate-900">
          Request a Quotation
        </h2>
        <p className="mt-0.5 text-[13px] text-slate-600">
          Get pricing, availability and lead time for{" "}
          <span className="font-semibold text-slate-800">{productName}</span>
          {productCode ? (
            <span className="ml-1 font-mono text-[12px] text-slate-500">({productCode})</span>
          ) : null}
          .
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3 p-5">
        <div aria-hidden="true" className="hidden">
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <input type="hidden" name="product" value={productName} readOnly />
        <input type="hidden" name="productCode" value={productCode ?? ""} readOnly />

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Full Name *
            <input
              required
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Rajesh Kumar"
              className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-base text-slate-900 outline-none sm:text-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Work Email *
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              placeholder="e.g. rajesh@company.com"
              className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-base text-slate-900 outline-none sm:text-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Phone Number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g. +91 98765 43210"
              className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-base text-slate-900 outline-none sm:text-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Company Name
            <input
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="e.g. ABC Testing Lab"
              className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-base text-slate-900 outline-none sm:text-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>

        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
          Quantity Required
          <input
            name="quantity"
            type="text"
            placeholder="e.g. 2 Units"
            className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-base text-slate-900 outline-none sm:text-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
          />
        </label>

        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
          Requirement / Message *
          <textarea
            required
            name="message"
            rows={3}
            placeholder="Describe your test specification, IEC standard requirements, or any customisation needed..."
            className="mt-1 block w-full resize-y rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-base text-slate-900 outline-none sm:text-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-cyan-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition duration-300 hover:from-brand-500 hover:to-cyan-500 hover:shadow-md disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Enquiry"}
          </button>

          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </div>

        <p className="text-[11px] text-slate-500">
          We use your details only to answer your enquiry. See our{" "}
          <Link href="/privacy" className="font-semibold text-brand-700 underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
