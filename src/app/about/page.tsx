import Link from "next/link";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "About Standard Test Equipment, a Mohali manufacturer of IEC testing instruments since 2009. Learn about our products, capabilities and engineering support.",
  path: "/about",
});

const highlights = [
  { value: "2009", label: "Established" },
  { value: "Mohali", label: "Punjab, India" },
  { value: "Pan India", label: "Supply Network" },
];

const reasons = [
  {
    title: "15+ Years of Experience",
    body: "Since 2009, our expertise in testing equipment has been built in Mohali, Punjab. Our team is equipped with in-depth knowledge of various testing procedures and machinery.",
  },
  {
    title: "Quality Assurance",
    body: "Every instrument is inspected against its drawing and supplied with a dimensional inspection report. Accredited calibration is not included and can be quoted separately when required.",
  },
  {
    title: "Customer-Centric Approach",
    body: "We pride ourselves on understanding the unique needs of our clients and providing them with the right solutions. Our customer support team is always available to offer assistance and technical guidance.",
  },
  {
    title: "Competitive Pricing",
    body: "While we never compromise on quality, we also ensure that our pricing is competitive, offering the best value for money to our clients.",
  },
];

export default function AboutPage() {
  return (
    <PageShell title="About Standard Test Equipment" crumb="About Us" path="/about">
      <article className="space-y-12">
        {/* Main Introduction Card */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          <div className="absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-brand-600 via-cyan-500 to-brand-200" />
          <div className="relative grid lg:grid-cols-[58%_42%]">
            <div className="relative z-10 p-8 sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-50 to-cyan-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 shadow-xs ring-1 ring-brand-200/60">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                Established 2009 • Mohali, Punjab, India
              </div>
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl lg:leading-tight">
                Engineering Precision For{" "}
                <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-cyan-600 bg-clip-text text-transparent">
                  Critical Industrial Testing
                </span>
              </h2>
              <p className="mt-4 leading-relaxed text-slate-700 text-[15px] sm:text-base">
                Standard Test Equipment manufactures IEC test probes and test apparatus in Mohali, Punjab. Since 2009 we have supplied quality-control laboratories, R&amp;D centres and manufacturers across India with access probes, IP test apparatus, spring hammers, EMI shielding materials and luminaire testing equipment, each built to the standard named on its product page.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-white px-4 py-3 shadow-xs"
                  >
                    <p className="text-lg font-extrabold tracking-tight text-brand-700">{item.value}</p>
                    <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-72 overflow-hidden lg:min-h-full">
              <Image
                src="/about.webp"
                alt="Testing equipment and engineering operations"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent lg:from-white/90" />
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="group relative overflow-hidden rounded-3xl border border-brand-200/70 bg-gradient-to-br from-brand-50 via-white to-cyan-50/50 p-8 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/10">
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-200/60 blur-2xl transition-transform duration-300 group-hover:scale-125" />
            <div className="relative">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-cyan-600 text-white shadow-md shadow-brand-500/20">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" />
                </svg>
              </span>
              <span className="mt-4 block text-xs font-bold uppercase tracking-wider text-brand-700">
                Our Mission
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                Reliable Accuracy for Every Quality Laboratory
              </h3>
              <p className="mt-3 text-[13px] sm:text-sm leading-relaxed text-slate-700">
                At Standard Test Equipment, our mission is to give laboratories accurate, durable test apparatus for IEC compliance work, backed by dimensional inspection reports and responsive technical support. We build lasting relationships by quoting clearly, delivering on time and helping customers select the right instrument for their test clause.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900 p-8 text-white shadow-md">
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-15" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl transition-transform duration-300 group-hover:scale-125" />
            <div className="relative">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cyan-300 ring-1 ring-white/15 backdrop-blur">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 3 4 6v6c0 4.5 3.2 8.3 8 9 4.8-.7 8-4.5 8-9V6l-8-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className="mt-4 block text-xs font-bold uppercase tracking-wider text-cyan-400">
                Our Vision
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">
                India&apos;s Foremost Precision Testing Partner
              </h3>
              <p className="mt-3 text-[13px] sm:text-sm leading-relaxed text-slate-200">
                We continue to add machining and inspection capability at our Mohali facility and to widen the range of IEC test apparatus we manufacture. The goal is simple: laboratories should be able to source accurate, standards-built test equipment from India without long import lead times.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <div className="flex items-center gap-3">
            <span className="h-5 w-1 rounded-full bg-gradient-to-b from-brand-600 to-cyan-500" />
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Why Choose Standard Test Equipment?
            </h2>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-600 sm:text-sm">
            Four reasons laboratories, manufacturers and quality teams across India rely on our instruments.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {reasons.map((item, i) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/10"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-100/70 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-cyan-600 text-sm font-extrabold text-white shadow-md shadow-brand-500/20 transition-transform duration-300 group-hover:scale-105">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-bold text-slate-900 text-base">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-slate-700">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-cyan-600 p-8 text-white shadow-xl sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-15" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-100 ring-1 ring-white/25">
                Let&apos;s Work Together
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Need the right test apparatus for your laboratory?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cyan-100">
                Talk to our engineering team for the correct standard, configuration and quotation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-800 shadow-md transition hover:-translate-y-0.5 hover:bg-cyan-50"
              >
                Explore Product Catalogue
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                Request Quotation
              </Link>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
