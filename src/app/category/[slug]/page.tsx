import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  categories,
  getCategory,
  getProductsByCategory,
  getProductsBySubcategory,
  getSubcategory,
  subcategories,
} from "@/lib/data";
import { CategoryIcon } from "@/components/icons";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import {
  glOpticMeasuredQuantities,
  glOpticSphereComparison,
  glSpectisComparison,
} from "@/lib/glOptic";
import { categoryImages, optimizedBannerUrl } from "@/lib/images";
import {
  breadcrumbJsonLd,
  categoryMetaDescription,
  categoryTitleOverrides,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return [
    ...categories.map((c) => ({ slug: c.slug })),
    ...subcategories.map((s) => ({ slug: s.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  const subcategory = getSubcategory(slug);
  if (!category && !subcategory) return { title: "Category" };

  const item = category ?? subcategory!;
  const productCount = category
    ? getProductsByCategory(slug).length
    : getProductsBySubcategory(slug).length;
  return pageMetadata({
    title: categoryTitleOverrides[slug] ?? item.name,
    description: categoryMetaDescription(slug, item.name, productCount),
    path: `/category/${slug}`,
    image: categoryImages[slug]?.src ?? categoryImages[subcategory?.parentId ?? ""]?.src,
    imageAlt: categoryImages[slug]?.alt,
  });
}

function Sidebar({ activeSlug }: { activeSlug: string }) {
  return (
    <aside className="lg:sticky lg:top-32 lg:w-72 lg:shrink-0 lg:self-start">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <p className="text-[13px] font-bold uppercase tracking-wider text-slate-700">
            Categories Directory
          </p>
        <ul className="mt-4 space-y-1.5">
          {categories.map((cat) => {
            const isActive = activeSlug === cat.slug;
            return (
              <li key={cat.slug}>
                <Link
                  href={`/category/${cat.slug}`}
                  className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-brand-600 font-bold text-white shadow-xs shadow-brand-600/30"
                      : "text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  <span className="leading-snug">{cat.name}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {cat.count ?? 0}
                  </span>
                </Link>
                {cat.slug === "testing-apparatus-luminary-test" && (
                  <ul className="ml-3 mt-1.5 space-y-1 border-l-2 border-brand-100 pl-3">
                    {subcategories
                      .filter((s) => s.parentId === cat.slug)
                      .map((sub) => {
                        const isSubActive = activeSlug === sub.slug;
                        return (
                          <li key={sub.slug}>
                            <Link
                              href={`/category/${sub.slug}`}
                      className={`block rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                        isSubActive
                          ? "bg-brand-50 font-bold text-brand-700"
                          : "text-slate-600 hover:text-brand-700"
                      }`}
                            >
                              {sub.name}
                            </Link>
                          </li>
                        );
                      })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;

  const category = getCategory(slug);
  const subcategory = getSubcategory(slug);
  if (!category && !subcategory) notFound();

  const parent = subcategory
    ? getCategory(subcategory.parentId)
    : undefined;

  const products = subcategory
    ? getProductsBySubcategory(slug)
    : getProductsByCategory(slug);

  const childSubs = subcategories.filter((s) => s.parentId === slug);

  const title = categoryTitleOverrides[slug] ?? (subcategory ? subcategory.name : category!.name);
  const description = subcategory
    ? subcategory.slug === "gl-spectis-spectroradiometers"
      ? "Compare GL Spectis spectroradiometers by spectral range, sensor, pixels, resolution, weight and use. Supplied by Standard Test Equipment, Mohali, India, with CRI, CCT, TM-30, PAR/PPFD and EML measurement support."
      : subcategory.slug === "gl-optic-sphere-integrating-sphere"
        ? "Compare GL OPTI SPHERE integrating spheres by inner diameter, aperture, weight, outside size and spectral range. Supplied by Standard Test Equipment, Mohali, India, for CRI, CCT, TM-30, PAR/PPFD and EML measurements."
        : `Products under ${subcategory.name} from Standard Test Equipment, Mohali, India.`
    : category!.description;

  const heroImage =
    categoryImages[slug] ??
    (subcategory ? categoryImages[subcategory.parentId] : undefined);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    ...(parent ? [{ name: parent.name, path: `/category/${parent.slug}` }] : []),
    { name: title, path: `/category/${slug}` },
  ];

  const showMeasuredQuantities =
    slug === "gl-spectis-spectroradiometers" ||
    slug === "gl-optic-sphere-integrating-sphere";

  return (
    <div className="bg-slate-100 min-h-screen">
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: products.map((product, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: product.name,
              url: `${SITE_URL}/products/${product.slug}`,
            })),
          },
        ]}
      />
      {/* Breadcrumb Header */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:py-5">
          <nav className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-slate-600 uppercase tracking-wider">
            <Link href="/" className="transition hover:text-brand-600">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            {parent && (
              <>
                <Link
                  href={`/category/${parent.slug}`}
                  className="transition hover:text-brand-600"
                >
                  {parent.name}
                </Link>
                <span aria-hidden="true" className="text-slate-300">/</span>
              </>
            )}
            <span className="font-bold text-slate-900">{title}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row">
          <Sidebar activeSlug={slug} />

          <div className="min-w-0 flex-1">
            {/* Category Hero Banner */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-5">
                {heroImage ? (
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl shadow-md">
                    <Image
                      src={optimizedBannerUrl(heroImage.src)}
                      alt={heroImage.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-cyan-600 text-white shadow-md">
                    <CategoryIcon
                      slug={subcategory?.parentId ?? slug}
                      className="h-9 w-9"
                    />
                  </div>
                )}
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl tracking-tight">
                    {title}
                  </h1>
                  {description && (
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                      {description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {slug === "gl-spectis-spectroradiometers" && (
              <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-slate-900">
                  GL Spectis Model Comparison
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  Compare spectral range, sensor, pixels, resolution, weight and use across the GL Spectis range.
                </p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[900px] text-left text-[12px]">
                    <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-3 py-2.5">Model</th>
                        <th className="px-3 py-2.5">Spectral Range</th>
                        <th className="px-3 py-2.5">Sensor</th>
                        <th className="px-3 py-2.5">Pixels</th>
                        <th className="px-3 py-2.5">Resolution</th>
                        <th className="px-3 py-2.5">Weight</th>
                        <th className="px-3 py-2.5">Use</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {glSpectisComparison.map((row) => (
                        <tr key={row.model} className="align-top">
                          <td className="px-3 py-2.5 font-bold text-slate-900">
                            {row.slug ? (
                              <Link href={`/products/${row.slug}`} className="text-brand-700 hover:underline">
                                {row.model}
                              </Link>
                            ) : (
                              row.model
                            )}
                          </td>
                          <td className="px-3 py-2.5 text-slate-700">{row.spectralRange}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.sensor}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.pixels}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.resolution}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.weight}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {slug === "gl-optic-sphere-integrating-sphere" && (
              <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-slate-900">
                  GL OPTI SPHERE Model Comparison
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  Compare inner diameter, aperture, weight, outside size and spectral range across the five integrating spheres.
                </p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[820px] text-left text-[12px]">
                    <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-3 py-2.5">Model</th>
                        <th className="px-3 py-2.5">Inner Diameter</th>
                        <th className="px-3 py-2.5">Aperture</th>
                        <th className="px-3 py-2.5">Weight</th>
                        <th className="px-3 py-2.5">Outside Size</th>
                        <th className="px-3 py-2.5">Spectral Range</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {glOpticSphereComparison.map((row) => (
                        <tr key={row.slug} className="align-top">
                          <td className="px-3 py-2.5 font-bold text-slate-900">
                            <Link href={`/products/${row.slug}`} className="text-brand-700 hover:underline">
                              {row.model}
                            </Link>
                          </td>
                          <td className="px-3 py-2.5 text-slate-700">{row.innerDiameter}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.aperture}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.weight}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.outsideSize}</td>
                          <td className="px-3 py-2.5 text-slate-700">{row.spectralRange}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {showMeasuredQuantities && (
              <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Measured Quantities
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  GL Optic spectroradiometers and integrating spheres support measurement of:
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {glOpticMeasuredQuantities.map((quantity) => (
                    <li
                      key={quantity}
                      className="rounded-full bg-brand-50 px-3 py-1.5 text-[12px] font-semibold text-brand-800 ring-1 ring-brand-200/60"
                    >
                      {quantity}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Subcategory Filter Pills */}
            {childSubs.length > 0 && (
              <div className="mt-6">
                <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">
                  Subcategories
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {childSubs.map((sub) => {
                    const count = getProductsBySubcategory(sub.slug).length;
                    return (
                      <Link
                        key={sub.slug}
                        href={`/category/${sub.slug}`}
                        className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                      >
                        {sub.name} <span className="text-slate-500">({count})</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Products Grid */}
            {products.length > 0 ? (
              <div className="mt-8">
                <div className="flex items-center justify-between pb-4">
                  <p className="text-[13px] font-bold uppercase tracking-wider text-slate-700">
                    Available Instruments ({products.length})
                  </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-xs">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <CategoryIcon slug={slug} className="h-6 w-6" />
                </div>
                <p className="mt-4 text-base font-bold text-slate-800">
                  No products in this category yet
                </p>
                <p className="mt-1 text-sm text-slate-600 max-w-sm mx-auto">
                  We are continuously expanding our catalogue. Contact our Mohali engineering office for custom manufacturing or lead times.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-brand-700"
                >
                  Contact Our Engineers
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
