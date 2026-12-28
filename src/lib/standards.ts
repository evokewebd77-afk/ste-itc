import { products, type Product } from "@/lib/data";
import { probeSpecs } from "@/lib/probeSpecs";

export type Standard = {
  slug: string;
  code: string;
  title: string;
  description: string;
  match: RegExp;
};

export const standards: Standard[] = [
  {
    slug: "iec-60529",
    code: "IEC 60529",
    title: "Degrees of protection provided by enclosures (IP code)",
    description:
      "IP1X to IP8X access and object probes, spray nozzles, flow meters, dust chambers and immersion tanks used to verify ingress protection.",
    match: /IEC\s*60529/i,
  },
  {
    slug: "iec-61032",
    code: "IEC 61032",
    title: "Protection of persons and equipment by enclosures — Probes for verification",
    description:
      "Access probes and object probes, including Test Probes 1, 2, 11, 12, 13, 14, 17, 18, 19, 31, 32, 41 and 43, with clauses, figures and test forces.",
    match: /IEC\s*61032/i,
  },
  {
    slug: "iec-61010-1",
    code: "IEC 61010-1",
    title: "Safety requirements for measurement, control and laboratory equipment",
    description:
      "Access probes, 3 mm and 4 mm test pins and spring hammer impact testing referenced by IEC 61010-1.",
    match: /IEC\s*61010-1/i,
  },
  {
    slug: "iec-60068-2-75",
    code: "IEC 60068-2-75",
    title: "Environmental testing — Impact tests using spring hammers",
    description:
      "Spring impact hammers delivering 0.14 J to 1.0 J for enclosure impact tests.",
    match: /IEC\s*60068-2-75/i,
  },
  {
    slug: "iec-60695-10-2",
    code: "IEC 60695-10-2",
    title: "Ball pressure test for insulating materials",
    description:
      "Ball pressure test apparatus for checking the temperature resistance of insulating enclosures.",
    match: /IEC\s*60695-10-2/i,
  },
  {
    slug: "iec-62368-1",
    code: "IEC 62368-1",
    title: "Audio/video, information and communication technology equipment",
    description:
      "Dielectric strength tester fixture and wedge test probes specified for IEC 62368-1 safety checks.",
    match: /IEC\s*62368-1/i,
  },
  {
    slug: "iec-60950-1",
    code: "IEC 60950-1",
    title: "Information technology equipment — Safety",
    description:
      "Wedge probe Figure EE.1 and related access probes used for legacy IT equipment safety tests.",
    match: /IEC\s*60950-1/i,
  },
  {
    slug: "iec-60601-1",
    code: "IEC 60601-1",
    title: "Medical electrical equipment — General requirements for basic safety",
    description:
      "Test probes, cone tool and test hook specified for medical electrical equipment access and mechanical tests.",
    match: /IEC\s*60601-1/i,
  },
  {
    slug: "iec-60061-3",
    code: "IEC 60061-3",
    title: "Lamp caps and holders together with gauges for the control of interchangeability",
    description:
      "B22 not-go gauge for finished lamps and lampholder insertion gauges.",
    match: /IEC\s*60061-3/i,
  },
  {
    slug: "iec-60335-1",
    code: "IEC 60335-1",
    title: "Household and similar electrical appliances — Safety",
    description:
      "Spillage tester and probes referenced in appliance safety testing.",
    match: /IEC\s*60335-1/i,
  },
  {
    slug: "ies-lm-79",
    code: "IES LM-79",
    title: "Electrical and photometric measurements of solid-state lighting products",
    description:
      "GL Spectis spectroradiometers and GL OPTI SPHERE integrating spheres for total flux, spectrum and colour measurement.",
    match: /LM-79/i,
  },
  {
    slug: "iso-9227",
    code: "ISO 9227",
    title: "Corrosion tests in artificial atmospheres — Salt spray tests",
    description:
      "Neutral salt spray corrosion test chamber for ISO 9227 and ASTM B117 testing.",
    match: /ISO\s*9227|ASTM\s*B117/i,
  },
];

export function getStandard(slug: string): Standard | undefined {
  return standards.find((item) => item.slug === slug);
}

export function getProductsForStandard(slug: string): Product[] {
  const standard = getStandard(slug);
  if (!standard) return [];
  const matches = new Set<string>();

  for (const product of products) {
    const probe = probeSpecs[product.slug];
    const sources = [
      product.name,
      product.standard,
      product.description,
      ...(product.specs ?? []).map((spec) => `${spec.label} ${spec.value}`),
      ...(product.usedIn ?? []).map((use) => `${use.standard} ${use.clause} ${use.test}`),
      ...(probe?.usedIn ?? []).map((use) => `${use.standard} ${use.clause} ${use.test}`),
    ].join(" ");
    if (standard.match.test(sources)) matches.add(product.slug);
  }

  return products.filter((product) => matches.has(product.slug));
}
