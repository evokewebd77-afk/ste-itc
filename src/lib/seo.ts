import type { Metadata } from "next";
import { seoEntries } from "@/lib/seoTitles";

export const SITE_URL = "https://www.standardtestequipment.net";

export const SITE_NAME = "Standard Test Equipment";

export const DEFAULT_DESCRIPTION =
  "IEC test probes and electrical test equipment made in India. Explore IP testing apparatus, EMI shielding and lab equipment. Request a quote from STE.";

const TITLE_SUFFIX = " | STE";
const MAX_TITLE_LENGTH = 60;
const MAX_TITLE_BODY_LENGTH = MAX_TITLE_LENGTH - TITLE_SUFFIX.length;

type ProductSeoSource = {
  name: string;
  categorySlug: string;
  price: number;
  priceOnRequest?: boolean;
  standard?: string;
  specs?: { label: string; value: string }[];
};

const productUses: Record<string, string> = {
  "test-probes-and-test-pins": "electrical safety and ingress testing",
  "emi-shielding-material": "EMI/RFI shielding and grounding",
  "testing-apparatus-luminary-test": "photometric and luminaire testing",
  "spring-hammer-test-apparatus": "mechanical impact testing",
  "ip-test-apparatus": "IP code verification",
  "laboratory-test-apparatus": "laboratory safety testing",
};

const categoryDescriptions: Record<string, (count: number) => string> = {
  "test-probes-and-test-pins": (count) =>
    `Shop IEC 60529 and IEC 61032 test probes from Mohali, India. Browse ${count} access and object probes for safety and ingress testing. Request a quote.`,
  "emi-shielding-material": (count) =>
    `Shop EMI Tape, EMI shielding tapes, foils and conductive fabrics for electronics enclosures. Browse ${count} items. Contact STE for specifications, pricing and dispatch.`,
  "testing-apparatus-luminary-test": (count) =>
    `Explore ${count} spectroradiometers, integrating spheres and test lamps for luminaire testing. Contact STE for specifications, pricing and a quote.`,
  "spring-hammer-test-apparatus": (count) =>
    `Shop ${count} IEC 60068-2-75 spring hammers for impact testing, from 0.14 J to 1 J. Contact STE for specifications and a quote. Pan-India dispatch available.`,
  "ip-test-apparatus": (count) =>
    `Shop ${count} IEC 60529 rain, dust, immersion and water-jet test apparatus. Contact STE for product details, pricing and Pan-India dispatch. Request a quote.`,
  "laboratory-test-apparatus": (count) =>
    `Shop ${count} laboratory test apparatus for dielectric strength, ball pressure and salt spray corrosion testing. Contact STE for specifications and pricing.`,
  "gl-spectis-spectroradiometers": () =>
    "Compare GL Spectis spectroradiometers for spectral range, sensor, pixels, resolution and weight. Measured quantities include CRI, CCT, TM-30, PAR/PPFD and EML. Contact STE for pricing.",
  "gl-optic-sphere-integrating-sphere": () =>
    "Compare GL OPTI SPHERE integrating spheres by inner diameter, aperture, weight, outside size and spectral range for photometric testing. Contact STE for specifications and pricing.",
  "standard-test-lamp-sources": () =>
    "Shop standard test lamp sources for photometric measurement and calibration checks. Contact STE for model specifications, availability and a quote.",
};

function compactText(text: string, maxLength: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;

  const clipped = normalized.slice(0, Math.max(1, maxLength - 1));
  const boundary = clipped.lastIndexOf(" ");
  const body = boundary > maxLength * 0.6 ? clipped.slice(0, boundary) : clipped;
  return `${body.trimEnd()}…`;
}

function productStandards(product: ProductSeoSource): string[] {
  const standardSpec = product.specs?.find((spec) =>
    /standard/i.test(spec.label),
  )?.value;
  const source = [product.name, product.standard, standardSpec]
    .filter(Boolean)
    .join(" ");
  const codes = Array.from(
    source.matchAll(
      /\b(IEC|ISO|IES|ASTM)\s+([A-Z]*\d[A-Z0-9]*(?:[./-][A-Z0-9]+)*)/gi,
    ),
    ([, organization, number]) => `${organization.toUpperCase()} ${number}`,
  );
  return [...new Set(codes)].slice(0, 2);
}

function productDisplayName(name: string): string {
  return name
    .replace(/\s+(?:as per|according to)\b.+$/i, "")
    .replace(/\s*\((?:IEC|ISO|IES|ASTM)[^)]*\)/gi, "")
    .replace(/,\s*(?:IEC|ISO|IES|ASTM)\b.+$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function formatStandards(standards: string[]): string {
  if (standards.length < 2) return standards[0] ?? "";
  const [first, second] = standards;
  const firstOrganization = first.split(" ")[0];
  const shortenedSecond = second.startsWith(`${firstOrganization} `)
    ? second.slice(firstOrganization.length + 1)
    : second;
  return `${first} & ${shortenedSecond}`;
}

export function productSeoTitle(product: ProductSeoSource): string {
  const standards = formatStandards(productStandards(product));
  const name = productDisplayName(product.name);
  if (!standards) return compactText(name, MAX_TITLE_BODY_LENGTH);

  const standardSuffix = ` | ${standards}`;
  const nameLength = MAX_TITLE_BODY_LENGTH - standardSuffix.length;
  return `${compactText(name, nameLength)}${standardSuffix}`;
}

export function productMetaDescription(product: ProductSeoSource): string {
  const standards = formatStandards(productStandards(product));
  const purpose = standards
    ? `for ${standards} testing`
    : `for ${productUses[product.categorySlug] ?? "testing equipment"}`;
  const price = product.priceOnRequest
    ? "Price on request"
    : `Price Rs ${Math.round(product.price).toLocaleString("en-IN")} + GST`;
  const ending = ` ${price}. Pan-India dispatch. Contact STE for specifications and a quote.`;
  const prefix = `Buy  ${purpose}.${ending}`;
  const nameLength = 155 - prefix.length;
  const name = compactText(productDisplayName(product.name), nameLength);
  let description = `Buy ${name} ${purpose}.${ending}`;
  if (description.length < 140) description += " Ask our team.";
  if (description.length < 140) description += " Enquire now.";
  return description;
}

export function categoryMetaDescription(
  slug: string,
  name: string,
  count = 0,
): string {
  const description =
    categoryDescriptions[slug]?.(count) ??
    `Browse ${name} equipment from STE, Mohali, India. Contact us for specifications, pricing, availability and Pan-India dispatch details.`;
  if (description.length >= 140 && description.length <= 155) return description;
  return compactText(description, 155);
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
}: PageMetadataOptions): Metadata {
  const entry = seoEntries[path];
  const fullTitle = entry?.title ?? `${compactText(title, MAX_TITLE_BODY_LENGTH)}${TITLE_SUFFIX}`;
  const pageDescription = entry?.description ?? description;
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : `${SITE_URL}/Logo_y5mqli-removebg-preview.png`;
  const imageDescription = imageAlt ?? `${title} from Standard Test Equipment`;

  return {
    title: fullTitle,
    description: pageDescription,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description: pageDescription,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage, alt: imageDescription }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: pageDescription,
      images: [{ url: ogImage, alt: imageDescription }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export function absoluteImageUrl(image?: string): string | undefined {
  if (!image) return undefined;
  return image.startsWith("http") ? image : `${SITE_URL}${image}`;
}

export const categoryTitleOverrides: Record<string, string> = {
  "emi-shielding-material": "EMI Tape & EMI Shielding Material",
  "test-probes-and-test-pins": "Test Probes & Test Pins",
};

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
