import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import {
  getIec60529FirstDigitRows,
  getIec60529SecondDigitRows,
  getIec61010Rows,
  getIec61032Rows,
  getIec60601Rows,
  getRelatedProductsForStandard,
  getSpringHammerRows,
  getStandardPageConfig,
  priceLabel,
  standardPages,
  type Iec60529DigitRow,
  type StandardProductRow,
} from "@/lib/standardPages";
import { getProductsForStandard, getStandard, standards } from "@/lib/standards";
import { getProduct } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return standards.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const config = getStandardPageConfig(slug);
  const standard = getStandard(slug);
  if (!config && !standard) return {};
  return pageMetadata({
    title: config?.title ?? `${standard!.code} Test Equipment`,
    description:
      config?.intro ??
      `${standard!.title}. Browse test equipment and probes from Standard Test Equipment, Mohali, India, for ${standard!.code}. Contact us for specifications and pricing.`,
    path: `/standards/${slug}`,
  });
}

function LinkCell({ slug, label }: { slug?: string; label: string }) {
  const product = slug ? getProduct(slug) : undefined;
  if (!product) return <span className="text-slate-500">{label}</span>;
  return (
    <Link href={`/products/${product.slug}`} className="font-semibold text-brand-700 hover:underline">
      {label}
    </Link>
  );
}

function DigitTable({ rows }: { rows: Iec60529DigitRow[] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-[12px]">
        <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          <tr>
            <th className="px-4 py-3">IP code</th>
            <th className="px-4 py-3">What it checks</th>
            <th className="px-4 py-3">Matching equipment</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row) => (
            <tr key={row.code} className="align-top">
              <td className="px-4 py-3 font-mono font-bold text-slate-900">{row.code}</td>
              <td className="px-4 py-3 text-slate-600">{row.check}</td>
              <td className="px-4 py-3">
                <LinkCell slug={row.slug} label={row.equipment} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductTable({ rows }: { rows: StandardProductRow[] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-[12px]">
        <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          <tr>
            <th className="px-4 py-3">Clause / scope</th>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row) => (
            <tr key={row.slug} className="align-top">
              <td className="px-4 py-3 text-slate-600">{row.label}</td>
              <td className="px-4 py-3">
                <LinkCell slug={row.slug} label={row.detail} />
              </td>
              <td className="px-4 py-3 font-semibold text-slate-900">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function StandardDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const config = getStandardPageConfig(slug);
  const standard = getStandard(slug);
  if (!config && !standard) notFound();

  const h1 = config?.h1 ?? `${standard!.code} Test Equipment`;
  const related = config
    ? getRelatedProductsForStandard(slug, 8)
    : getProductsForStandard(slug).slice(0, 8);

  return (
    <div className="bg-slate-100 min-h-screen">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: h1, path: `/standards/${slug}` },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-slate-500">
          <Link href="/" className="hover:text-brand-700">Home</Link>
          <span>/</span>
          <span className="text-slate-800">{h1}</span>
        </nav>

        <header className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-widest text-brand-700">
            Test standard
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {h1}
          </h1>
          <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-slate-600">
            {config?.intro ?? standard!.description}
          </p>
        </header>

        {slug === "iec-61032" && (
          <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900">
              All 17 IEC 61032 Probes
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left text-[12px]">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-3 py-3">Probe</th>
                    <th className="px-3 py-3">Figure</th>
                    <th className="px-3 py-3">Size</th>
                    <th className="px-3 py-3">Force</th>
                    <th className="px-3 py-3">What it checks</th>
                    <th className="px-3 py-3">Price</th>
                    <th className="px-3 py-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {getIec61032Rows().map((row) => (
                    <tr key={row.probe + row.figure} className="align-top">
                      <td className="px-3 py-3 font-bold text-slate-900">{row.probe}</td>
                      <td className="px-3 py-3 text-slate-600">{row.figure}</td>
                      <td className="px-3 py-3 text-slate-600">{row.size}</td>
                      <td className="px-3 py-3 text-slate-600">{row.force}</td>
                      <td className="px-3 py-3 text-slate-600">{row.checks}</td>
                      <td className="px-3 py-3 font-semibold text-slate-900">{row.price}</td>
                      <td className="px-3 py-3"><LinkCell slug={row.slug} label="View details" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-slate-600">
              Also available:{" "}
              <LinkCell
                slug="test-probe-b-test-finger-fig-2-with-measuring-unit"
                label="Test Probe B with 10 N force measuring unit"
              />{" "}
              ({priceLabel(getProduct("test-probe-b-test-finger-fig-2-with-measuring-unit"))}).
            </p>
          </section>
        )}

        {slug === "iec-60529" && (
          <>
            <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-slate-900">
                First digit: protection against solid objects and access
              </h2>
              <DigitTable rows={getIec60529FirstDigitRows()} />
            </section>
            <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-slate-900">
                Second digit: protection against water
              </h2>
              <DigitTable rows={getIec60529SecondDigitRows()} />
            </section>
          </>
        )}

        {slug === "iec-61010-1" && (
          <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900">
              Clauses 6.2.2, 6.2.3 and 6.2.4
            </h2>
            <ProductTable rows={getIec61010Rows()} />
          </section>
        )}

        {slug === "iec-60068-2-75" && (
          <>
            <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-slate-900">
                Six impact energies
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                0.14 J, 0.2 J, 0.35 J, 0.5 J, 0.7 J and 1 J.
              </p>
              <ProductTable rows={getSpringHammerRows()} />
            </section>
            <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-slate-900">
                How to use the hammer
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                Support the enclosure rigidly, select the energy required by the product standard, place the hammer against the test point and release it. Inspect the enclosure after impact and record any damage that affects safety or ingress protection.
              </p>
            </section>
          </>
        )}

        {slug === "iec-60601" && (
          <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900">
              Test hook and medical bed entrapment tools
            </h2>
            <ProductTable rows={getIec60601Rows()} />
          </section>
        )}

        {!config && (
          <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900">
              {standard!.code} scope
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              {standard!.description}
            </p>
          </section>
        )}

        {config && (
          <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900">
              Choosing the right equipment
            </h2>
            <p className="mt-2 max-w-4xl text-[13px] leading-relaxed text-slate-600">
              {config.about}
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-slate-500">
              Always check the edition named in your test plan.
            </p>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-extrabold text-slate-900">
              Related products
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {related.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6">
          <h2 className="text-lg font-extrabold text-slate-900">
            Browse other standards
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {standardPages
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <Link
                  key={item.slug}
                  href={`/standards/${item.slug}`}
                  className="rounded-full bg-slate-100 px-3 py-1.5 text-[12px] font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-800"
                >
                  {item.h1}
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
