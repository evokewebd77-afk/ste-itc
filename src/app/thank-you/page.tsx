import type { Metadata } from "next";
import Link from "next/link";
import { siteInfo } from "@/lib/data";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Enquiry Received - Standard Test Equipment",
  description: "Thank you for contacting Standard Test Equipment. Our team will follow up shortly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <PageShell path="/thank-you" crumb="Thank You" title="Enquiry Received">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-2xl text-emerald-600">
          &#10003;
        </div>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Thank you — your enquiry has been received
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Our engineers will review your requirements and follow up promptly. For urgent
          enquiries, call{" "}
          <a
            href={`tel:${siteInfo.phoneHref}`}
            className="font-semibold text-brand-700 underline"
          >
            {siteInfo.phone}
          </a>{" "}
          or email{" "}
          <a
            href={`mailto:${siteInfo.email}`}
            className="font-semibold text-brand-700 underline"
          >
            {siteInfo.email}
          </a>
          .
        </p>
        <div className="mt-6">
          <Link
            href="/products"
            className="inline-flex items-center rounded-full bg-gradient-to-r from-brand-600 to-cyan-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-600/20 transition hover:from-brand-500 hover:to-cyan-500"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
