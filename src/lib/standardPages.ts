import {
  formatPrice,
  getProduct,
  products,
  type Product,
} from "@/lib/data";
import { probeSpecs } from "@/lib/probeSpecs";

export type StandardPageConfig = {
  slug: string;
  title: string;
  h1: string;
  intro: string;
  about: string;
};

export const standardPages: StandardPageConfig[] = [
  {
    slug: "iec-61032",
    title: "IEC 61032 Test Probes: Full List, Sizes & Use - STE",
    h1: "IEC 61032 Test Probes",
    intro:
      "The table below lists the IEC 61032 access and object probes supplied by Standard Test Equipment, with figure number, size, test force, what each probe checks and the current price.",
    about:
      "Every probe is made to the dimensions shown in its product table, and a dimensional inspection report is supplied with each one. Select the probe number that matches the figure named in your product standard, then check the force and application method on the product page. Where a standard names more than one probe for the same check, the table links to each version so that a laboratory can compare the plain finger, the force-measuring version and the rigid finger before ordering. If your test plan calls for a probe that is not listed here, send us the clause and figure number and we will confirm what we can supply.",
  },
  {
    slug: "iec-60529",
    title: "IEC 60529 IP Code Test Equipment, IP1X to IPX8 - STE",
    h1: "IEC 60529 IP Code Test Equipment",
    intro:
      "An IP code has two numerals. The first covers protection against solid objects and access, and the second covers protection against water. Both tables link to the probes and apparatus supplied by STE.",
    about:
      "The first digit is verified with access probes or object probes, and the second digit with spray nozzles, jet nozzles, an immersion tank or a dust chamber. Choosing the right apparatus starts with the two digits required by your test plan. For IP1X to IP4X, the same probe can often verify both the first digit of IEC 60529 and the corresponding access test of IEC 61032. For water tests, the flow rate and nozzle distance matter as much as the nozzle itself, so ask for the matching flow meter and turntable when setting up IPX3 to IPX6. Made-to-order chambers and tanks are quoted by size.",
  },
  {
    slug: "iec-61010-1",
    title: "IEC 61010-1 Test Pins & Probes - STE",
    h1: "IEC 61010-1 Test Pins and Probes",
    intro:
      "IEC 61010-1 clause 6.2 checks whether openings in laboratory and measurement equipment allow access to hazardous parts or pre-set controls. The table below matches each clause to the probe or pin we supply.",
    about:
      "Clause 6.2.2 covers access to hazardous parts with a jointed test finger or a rigid test finger, depending on the product standard and the force named in the test plan. Clause 6.2.3 uses a 4 mm by 100 mm test pin suspended freely above hazardous live parts, and clause 6.2.4 uses a 3 mm pin for openings that give access to pre-set controls requiring a tool. Always confirm the edition and amendment named in your test plan before selecting the force. The product pages list dimensions, handle details and what is supplied with each pin.",
  },
  {
    slug: "iec-60068-2-75",
    title: "IEC 60068-2-75 Spring Hammer Energies & Use - STE",
    h1: "IEC 60068-2-75 Spring Hammers",
    intro:
      "IEC 60068-2-75 defines six impact energies for checking the mechanical strength of enclosures. Compare the two spring hammers supplied by STE and see how the energy is set before a test.",
    about:
      "Both hammers cover the energies of 0.14 J, 0.2 J, 0.35 J, 0.5 J, 0.7 J and 1 J, but the models differ in construction and adjustment. Before ordering, decide whether you need a fixed-energy hammer for one routine check or an adjustable hammer for a laboratory that tests several enclosure classes. Place the sample on a rigid support, set the required energy, release the hammer against the selected point and inspect the enclosure for cracks, openings or damage that would affect safety. Confirm the acceptance criterion from the product standard being used, not from the hammer alone.",
  },
  {
    slug: "iec-60601",
    title: "IEC 60601 Medical Test Tools: Hook, Cone, Wedge - STE",
    h1: "IEC 60601 Medical Test Tools",
    intro:
      "Medical electrical equipment and medical beds use dedicated test tools for access and entrapment checks. The table below lists the test hook to IEC 60601-1 Figure 7 and the three entrapment tools to IEC 60601-2-52.",
    about:
      "The test hook checks access to parts that could be reached behind openings in medical electrical equipment. The cone, cylinder and wedge tools check patient entrapment zones around adjustable medical bed sections, rails and actuators. Because these tools are used in safety checks, STE supplies them with dimensional inspection reports. The three bed tools can be ordered separately or as a set. Confirm the applicable edition of IEC 60601-1 or IEC 60601-2-52 and the clause in your test plan before use; the product pages give the dimensions and tolerances of each tool.",
  },
];

export function getStandardPageConfig(slug: string): StandardPageConfig | undefined {
  return standardPages.find((item) => item.slug === slug);
}

export function standardPageHref(standard?: string): string | undefined {
  if (!standard) return undefined;
  if (/IEC\s*61032/i.test(standard)) return "/standards/iec-61032";
  if (/IEC\s*60529/i.test(standard)) return "/standards/iec-60529";
  if (/IEC\s*61010-1/i.test(standard)) return "/standards/iec-61010-1";
  if (/IEC\s*60068-2-75/i.test(standard)) return "/standards/iec-60068-2-75";
  if (/IEC\s*60601/i.test(standard)) return "/standards/iec-60601";
  return undefined;
}

export function priceLabel(product?: Product): string {
  if (!product) return "Contact STE";
  return product.priceOnRequest ? "Price on request" : formatPrice(product.price);
}

export type Iec61032ProbeRow = {
  probe: string;
  figure: string;
  size: string;
  force: string;
  checks: string;
  price: string;
  slug?: string;
};

export function getIec61032Rows(): Iec61032ProbeRow[] {
  return Object.entries(probeSpecs)
    .filter(
      ([, spec]) =>
        spec.standard.startsWith("IEC 61032") &&
        !spec.definition.toLowerCase().includes("measuring unit"),
    )
    .map(([slug, spec]) => {
      const product = getProduct(slug);
      const dimensions = spec.dimensions
        .slice(0, 2)
        .map((dim) => `${dim.parameter}: ${dim.value}`)
        .join("; ");
      return {
        probe: spec.probeCode,
        figure: spec.figure,
        size: dimensions || spec.definition,
        force: spec.testForce ?? "Applied by hand",
        checks: spec.usedIn[0]?.test ?? spec.definition,
        price: priceLabel(product),
        slug: product ? slug : undefined,
      };
    });
}

export type Iec60529DigitRow = {
  code: string;
  check: string;
  equipment: string;
  slug?: string;
};

export function getIec60529FirstDigitRows(): Iec60529DigitRow[] {
  return [
    {
      code: "IP1X",
      check: "50 mm sphere; back of hand",
      equipment: "IP1X Test Probe A / Test Probe 1",
      slug: "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032",
    },
    {
      code: "IP2X",
      check: "12.5 mm sphere; jointed test finger",
      equipment: "IP2X Test Finger, Probe B / Test Probe 2",
      slug: "white-ip-2x-test-finger-test-probe-b-as-per-iec-60529-and-61032",
    },
    {
      code: "IP3X",
      check: "2.5 mm rod; tool access",
      equipment: "IP3X Test Probe C",
      slug: "white-stainless-steel-ip3x-test-probe-c-as-per-iec-60529-and-61032",
    },
    {
      code: "IP4X",
      check: "1.0 mm wire; wire access",
      equipment: "IP4X Test Probe D",
      slug: "ip4x-test-probe-d-as-per-iec-60529-and-61032",
    },
    {
      code: "IP5X",
      check: "Dust chamber, Category 1 or 2",
      equipment: "IP5X/IP6X Dust Test Chamber",
      slug: "sand-and-dust-chamber-as-per-iec-60529",
    },
    {
      code: "IP6X",
      check: "Dust chamber, Category 1 or 2",
      equipment: "IP5X/IP6X Dust Test Chamber",
      slug: "sand-and-dust-chamber-as-per-iec-60529",
    },
  ];
}

export function getIec60529SecondDigitRows(): Iec60529DigitRow[] {
  return [
    { code: "IPX1", check: "Vertical drip", equipment: "Contact STE" },
    {
      code: "IPX2",
      check: "15 degree tilted drip",
      equipment: "IP Test Turntable with 15 Degree Tilt",
      slug: "turn-table-for-ip-testing-for-laboratory",
    },
    {
      code: "IPX3",
      check: "Spray, 30 degree shield fitted",
      equipment: "IPX3/IPX4 Spray Nozzle",
      slug: "ip-x3-x4-spray-nozzle-iec-60529",
    },
    {
      code: "IPX4",
      check: "Splash, shield removed",
      equipment: "IPX3/IPX4 Spray Nozzle",
      slug: "ip-x3-x4-spray-nozzle-iec-60529",
    },
    {
      code: "IPX5",
      check: "6.3 mm nozzle, 12.5 L/min",
      equipment: "IPX5/IPX6 Water Jet Nozzle and Digital Flow Meter",
      slug: "water-jet-nozzle-ipx5-x6-fig-6",
    },
    {
      code: "IPX6",
      check: "12.5 mm nozzle, 100 L/min",
      equipment: "IPX5/IPX6 Water Jet Nozzle and Digital Flow Meter",
      slug: "water-jet-nozzle-ipx5-x6-fig-6",
    },
    {
      code: "IPX7",
      check: "Temporary immersion, 1 m depth",
      equipment: "IPX7/IPX8 Immersion Test Tank",
      slug: "stainless-steel-ipx7-ipx8-immersion-water-tank-as-per-iec-60529",
    },
    {
      code: "IPX8",
      check: "Continuous immersion, agreed conditions",
      equipment: "IPX7/IPX8 Immersion Test Tank",
      slug: "stainless-steel-ipx7-ipx8-immersion-water-tank-as-per-iec-60529",
    },
  ];
}

export type StandardProductRow = {
  label: string;
  detail: string;
  price: string;
  slug: string;
};

export function getIec61010Rows(): StandardProductRow[] {
  const slugs = [
    "white-ip-2x-test-finger-test-probe-b-as-per-iec-60529-and-61032",
    "test-probe-11-as-per-iec-61032",
    "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3",
    "3-mm-test-pin-iec-61010-1-cl-6-2-4",
  ];
  const clauseText: Record<string, string> = {
    "white-ip-2x-test-finger-test-probe-b-as-per-iec-60529-and-61032":
      "Clause 6.2.2 — jointed test finger (Fig. B.2), 10 N",
    "test-probe-11-as-per-iec-61032":
      "Clause 6.2.2 — rigid test finger (Fig. B.1), 10 N",
    "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3":
      "Clause 6.2.3 — 4 mm x 100 mm freely suspended pin",
    "3-mm-test-pin-iec-61010-1-cl-6-2-4":
      "Clause 6.2.4 — 3 mm pin for pre-set controls",
  };
  return slugs
    .map((slug) => {
      const product = getProduct(slug);
      if (!product) return null;
      return {
        label: clauseText[slug],
        detail: product.name,
        price: priceLabel(product),
        slug,
      };
    })
    .filter((row): row is StandardProductRow => row !== null);
}

export function getSpringHammerRows(): StandardProductRow[] {
  return [
    "spring-hammer-test-apparatus-as-per-iec-60068-2-75",
    "universal-spring-hammer-0-14-1-joule-as-per-iec-60068-2-75",
  ]
    .map((slug) => {
      const product = getProduct(slug);
      if (!product) return null;
      return {
        label: "IEC 60068-2-75, 0.14 J to 1 J",
        detail: product.name,
        price: priceLabel(product),
        slug,
      };
    })
    .filter((row): row is StandardProductRow => row !== null);
}

export function getIec60601Rows(): StandardProductRow[] {
  return [
    "test-hook-fig-7-as-per-iec-60601",
    "cone-tool-iec-60601-2-52",
    "cylinder-tool-iec-60601-2-52",
    "wedge-tool-iec-60601-2-52",
  ]
    .map((slug) => {
      const product = getProduct(slug);
      if (!product) return null;
      return {
        label: product.slug.includes("60601-2-52")
          ? "IEC 60601-2-52 — patient entrapment"
          : "IEC 60601-1 Figure 7 — access hook",
        detail: product.name,
        price: priceLabel(product),
        slug,
      };
    })
    .filter((row): row is StandardProductRow => row !== null);
}

export function getRelatedProductsForStandard(
  slug: string,
  limit = 8,
): Product[] {
  if (slug === "iec-61032") {
    return getIec61032Rows()
      .map((row) => (row.slug ? getProduct(row.slug) : undefined))
      .filter((p): p is Product => Boolean(p))
      .slice(0, limit);
  }
  const slugs = new Set<string>();
  if (slug === "iec-60529") {
    for (const row of [
      ...getIec60529FirstDigitRows(),
      ...getIec60529SecondDigitRows(),
    ]) {
      if (row.slug) slugs.add(row.slug);
    }
  } else if (slug === "iec-61010-1") {
    getIec61010Rows().forEach((row) => slugs.add(row.slug));
  } else if (slug === "iec-60068-2-75") {
    getSpringHammerRows().forEach((row) => slugs.add(row.slug));
  } else if (slug === "iec-60601") {
    getIec60601Rows().forEach((row) => slugs.add(row.slug));
  }
  return products.filter((p) => slugs.has(p.slug)).slice(0, limit);
}
