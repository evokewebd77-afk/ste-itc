import { probeSpecs } from "@/lib/probeSpecs";

export type Subcategory = {
  slug: string;
  name: string;
  parentId: string;
};

export type Category = {
  slug: string;
  name: string;
  description?: string;
  parentId?: string;
  count?: number;
};

export type DetailItem = { title: string; text: string };

export type ProductSpecFields = {
  code?: string;
  standard?: string;
  figure?: string;
  probeCode?: string;
  definition?: string;
  dimensions?: { parameter: string; value: string; tolerance: string }[];
  materials?: { part: string; material: string }[];
  testConditions?: { parameter: string; value: string }[];
  testForce?: string;
  usedIn?: { standard: string; clause: string; test: string }[];
  supplied?: string;
};

export type Product = ProductSpecFields & {
  slug: string;
  name: string;
  price: number;
  priceOnRequest?: boolean;
  categorySlug: string;
  subcategorySlug?: string;
  description: string;
  specs?: { label: string; value: string }[];
  keyFeatures?: DetailItem[];
  whatItDoes?: DetailItem[];
  featured?: boolean;
  latest?: boolean;
};

const priceOnRequestSlugs = new Set([
  "turn-table-for-ip-testing-for-laboratory",
  "salt-spray-test-chamber",
  "weld-bend-jig",
  "spindle-of-50mm-radius-and-u-block-for-25mm",
  "conductive-non-woven-fabric",
  "silver-aluminum-foil",
  "sand-and-dust-chamber-as-per-iec-60529",
]);

const hiddenProductSlugs = new Set([
  "rain-test-chamber-ip-x1-x2-as-per-iec-60529",
  "salt-spray-test-chamber",
  "spillage-tester-as-per-iec-60335-1",
  "gl-spectis-1-0",
  "gl-spectis-8-0-spectroradiometer",
  "spindle-of-50mm-radius-and-u-block-for-25mm",
  "weld-bend-jig",
  "black-mounting-tape",
  "black-mu-ferro-sd-shielding-foil",
]);

const categoryCodePrefixes: Record<string, string> = {
  "test-probes-and-test-pins": "TP",
  "emi-shielding-material": "EMI",
  "testing-apparatus-luminary-test": "LUM",
  "spring-hammer-test-apparatus": "SH",
  "ip-test-apparatus": "IP",
  "laboratory-test-apparatus": "LAB",
};

function productCodeFor(
  product: Pick<Product, "slug" | "categorySlug">,
  list: Pick<Product, "slug">[],
): string {
  const prefix = categoryCodePrefixes[product.categorySlug] ?? "PRD";
  const index = list.findIndex((item) => item.slug === product.slug) + 1;
  return `${prefix}-${String(index).padStart(4, "0")}`;
}

export const siteInfo = {
  name: "Standard Test Equipment",
  tagline: "Precision Testing Instruments & Measuring Equipment",
  logo: "/logo.webp",
  footerLogo: "/logo.webp",
  phone: "+91 95017-95146",
  phoneHref: "+919501795146",
  whatsappHref: "919501795146",
  email: "steindiamkt@gmail.com",
  address: {
    line1: "Plot No. 146, Ground Floor, Sector 82,",
    line2: "JLPL Industrial Area, Sahibzada Ajit Singh Nagar (Mohali),",
    line3: "Punjab 160062, India",
  },
  mapUrl:
    "https://maps.google.com/maps?q=Plot%20No.%20146%20JLPL%20Industrial%20Area%20Sector%2082%20Mohali%20Punjab%20160062",
  // Hero slides. The headline baked into the banner images was wrong or misspelt,
  // so the images are cropped to show only the product and the correct
  // name is rendered as HTML text (title) and used as the alt text.
  banners: [
    {
      src: "https://res.cloudinary.com/didtfhfme/image/upload/v1791788832/494X455_op3wtc.png",
      title: "Test Probe 31 as per IEC 61032",
      href: "/products/test-probe-31-as-per-iec-61032",
    },
    {
      src: "/gl-opti-sphere-205-hero.webp",
      title: "GL OPTI SPHERE 205 (Aluminum / BaSO4) Integrating Sphere",
      href: "/products/aluminum-baso4-gl-optic-sphere-205",
    },
    {
      src: "https://res.cloudinary.com/didtfhfme/image/upload/c_crop,g_east,w_0.36,h_1.0/v1791788731/background-915x415_akxa14.jpg",
      title: "GL Spectis 1.0 Touch Spectroradiometer",
      href: "/products/gl-spectis-1-0-touch",
    },
  ],
  heroBg:
    "https://res.cloudinary.com/didtfhfme/image/upload/v1795669570/6007c8b3-6899-45a5-b0db-72c90aabe7e5_chv5ie.png",
  intro:
    "Welcome to Standard Test Equipment. Please read these terms and conditions carefully before using our website, or services.",
};

export const categories: Category[] = [
  {
    slug: "test-probes-and-test-pins",
    name: "Test Probes & Test Pins",
    description:
      "We manufacture IEC 60529 and IEC 61032 access and object probes from Mohali, India, including IP1X Test Probe A, IP2X Test Finger Probe B, IP3X Test Probe C, IP4X Test Probe D, Test Probes 1, 2, 11, 12, 13, 14, 17, 18, 19, 31, 32, 41 and 43, plus the 3 mm and 4 mm test pins specified in IEC 61010-1. Object probes 1 and 2 verify protection against ingress of solid foreign objects; access probes verify protection against access to hazardous parts.",
    count: 25,
  },
  {
    slug: "emi-shielding-material",
    name: "EMI Shielding Material",
    description:
      "EMI Tape and EMI shielding tapes, conductive foils and fabrics for EMI/RFI shielding and grounding in electronics enclosures.",
    count: 13,
  },
  {
    slug: "testing-apparatus-luminary-test",
    name: "Luminaire Testing Apparatus (IES LM-79 and more)",
    description:
      "Photometric and spectroradiometric testing solutions for luminaire testing as per LM-79 and more, including spectroradiometers, integrating spheres and standard test lamp sources.",
    count: 11,
  },
  {
    slug: "spring-hammer-test-apparatus",
    name: "Spring Hammer Test Apparatus",
    description:
      "Spring hammers for impact tests as per IEC 60068-2-75, from 0.14 J to 1 J.",
    count: 2,
  },
  {
    slug: "ip-test-apparatus",
    name: "IP Test Apparatus",
    description:
      "Dust, immersion and jet test equipment for IP code verification as per IEC 60529.",
    count: 12,
  },
  {
    slug: "laboratory-test-apparatus",
    name: "Laboratory Test Apparatus",
    description:
      "Laboratory test apparatus for ball pressure and dielectric strength testing as per applicable IEC standards.",
    count: 8,
  },
];

export const subcategories: Subcategory[] = [
  {
    slug: "gl-spectis-spectroradiometers",
    name: "GL Spectis (Spectroradiometers)",
    parentId: "testing-apparatus-luminary-test",
  },
  {
    slug: "gl-optic-sphere-integrating-sphere",
    name: "GL OPTI SPHERE (Integrating Sphere)",
    parentId: "testing-apparatus-luminary-test",
  },
  {
    slug: "standard-test-lamp-sources",
    name: "Standard Test Lamp Sources",
    parentId: "testing-apparatus-luminary-test",
  },
];

const baseProducts: Product[] = [
  // TEST PROBES & TEST PINS
  {
    slug: "3-mm-test-pin-iec-61010-1-cl-6-2-4",
    name: "Ø3 mm Test Pin (IEC 61010-1 cl. 6.2.4)",
    price: 12000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "This 3 mm metal test pin is used for the IEC 61010-1 clause 6.2.4 check of openings intended to provide access to pre-set controls that require a tool. The pin is applied in every possible direction, with penetration limited to three times the distance from the enclosure surface to the control shaft or 100 mm, whichever is less.",
    specs: [
      { label: "Standard", value: "IEC 61010-1:2010+A1:2016 cl. 6.2.4" },
      { label: "Pin material", value: "Stainless steel" },
      { label: "Handle material", value: "Insulated" },
      { label: "Application", value: "In every possible direction through pre-set-control openings" },
      { label: "Maximum penetration", value: "3 times enclosure-to-shaft distance or 100 mm, whichever is less" },
    ],
    keyFeatures: [
      {
        title: "IEC 61010-1 Clause 6.2.4",
        text: "Uses a 3 mm metal test pin through openings for pre-set controls that require a screwdriver or other tool. The clause does not prescribe the pin's overall length.",
      },
      {
        title: "Handle and Stop",
        text: "This product has an insulated handle and stop baffle; IEC 61010-1 clause 6.2.4 does not specify their dimensions.",
      },
      {
        title: "Testing Force",
        text: "Clause 6.2.4 specifies the application direction and penetration limit, but no numerical force.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "Used to verify that pre-set controls and small openings in laboratory equipment, power supplies and control panels cannot be reached by a thin tool that could contact a hazardous live part inside.",
      },
      {
        title: "Pass / Fail",
        text: "If the 3 mm pin touches a live terminal or hazardous circuit inside the enclosure, the product fails the IEC 61010 safety test and must be redesigned so users are protected from electric shock.",
      },
    ],
  },
  {
    slug: "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3",
    name: "Ø4 mm × 100 mm Test Pin (IEC 61010-1 cl. 6.2.3)",
    price: 10000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "IEC 61010-1 clause 6.2.3 uses a metal test pin 4 mm in diameter and 100 mm long. The pin is suspended freely in openings above hazardous-live parts and allowed to penetrate up to 100 mm; it is not pushed into the opening by the operator.",
    specs: [
      { label: "Standard", value: "IEC 61010-1:2010+A1:2016 cl. 6.2.3" },
      { label: "Pin material", value: "Stainless steel" },
      { label: "Application", value: "Suspended freely in openings above hazardous-live parts" },
      { label: "Maximum penetration", value: "100 mm" },
    ],
    keyFeatures: [
      {
        title: "Shape and Size",
        text: "A 4 mm diameter, 100 mm long metal test pin, as specified for the IEC 61010-1 clause 6.2.3 test.",
      },
      {
        title: "Test Method",
        text: "Suspend the pin freely in openings above hazardous-live parts and allow it to penetrate up to 100 mm.",
      },
      {
        title: "Testing Force",
        text: "The pin is suspended freely; do not push it into the opening.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The pin is suspended freely in openings above hazardous-live parts to check whether those parts are accessible.",
      },
      {
        title: "Pass / Fail",
        text: "If the pin contacts a dangerous live wire or terminal inside, the product fails the safety test and the enclosure design must be corrected before the product can be certified.",
      },
    ],
  },
  {
    slug: "test-probe-13-short-test-pin-as-per-iec-61032",
    name: "Test Probe 13 (Short Test Pin) as per IEC 61032 Fig. 9",
    price: 7000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 13 is the short conical test pin of Figure 9 of IEC 61032: the pin tapers from 4 mm at the guard to 3 mm at the tip over a 15 mm length. It is used to verify protection against access to hazardous live parts in class 0 and class II equipment (see IEC 60536), and is supplied with an insulated handle and a 25 mm stop guard.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "13" },
      { label: "Type", value: "Short conical test pin" },
    ],
    featured: true,
    keyFeatures: [
      {
        title: "Standardised Design",
        text: "Built to Figure 9 (Test Probe 13) of IEC 61032 — a conical pin, 4 mm at the guard tapering to 3 mm at the tip, 15 mm long, with a 25 mm limiting stop.",
      },
      {
        title: "Construction",
        text: "Steel pin with an insulated handle and circular stop baffle that controls insertion depth, finished in brown for easy identification in the test lab.",
      },
      {
        title: "Application Range",
        text: "Used wherever a product standard calls for Test Probe 13, including class 0 and class II equipment.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The pin is applied to openings in the enclosure, without appreciable force, to check that it cannot touch hazardous live parts inside.",
      },
      {
        title: "Pass / Fail",
        text: "If the pin passes through an opening and reaches a hazardous part, the enclosure fails the access-protection test and the opening must be reduced, baffled or guarded.",
      },
    ],
  },
  {
    slug: "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032",
    name: "IP1X Test Probe A (50 mm Sphere) as per IEC 60529 and IEC 61032 Fig. 1",
    price: 12000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "The IP1X Test Probe A is the 50 mm diameter rigid sphere specified for the first digit of the IP code in IEC 60529 and IEC 61032, built from precision-machined stainless steel on an insulated handle and supplied boxed for laboratory use. It is pressed against enclosure openings to confirm that the back of a hand cannot reach live or moving parts, making it an essential instrument for ingress-protection and access-safety testing laboratories.",
    specs: [
      { label: "Standard", value: "IEC 60529 and IEC 61032" },
      { label: "Probe Number", value: "Test Probe A (IP1X)" },
      { label: "Packaging Type", value: "Box" },
    ],
    featured: true,
    keyFeatures: [
      {
        title: "Standardised Design",
        text: "Test Probe A (IP1X) per IEC 60529 and IEC 61032 — a 50 mm diameter rigid sphere representing the back of a human hand, the specified test object for the first IP digit.",
      },
      {
        title: "Construction",
        text: "Precision-machined stainless steel sphere on an insulated handle, supplied boxed for laboratory use and repeatable dimensional checks.",
      },
      {
        title: "Force Control",
        text: "Tested against the enclosure with the standard specified force so results are consistent between laboratories and manufacturers.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The probe is pressed against enclosure openings to verify protection against ingress of the back of a hand — confirming openings larger than 50 mm are guarded so a hand cannot reach live or moving parts.",
      },
      {
        title: "Pass / Fail",
        text: "If the 50 mm sphere enters the enclosure and can access a hazardous part, the product fails the IP1X test and the openings must be reduced or guarded.",
      },
    ],
  },
  {
    slug: "ip4x-test-probe-d-as-per-iec-60529-and-61032",
    name: "IP4X Test Probe D as per IEC 60529 and IEC 61032 Fig. 4",
    price: 15000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "The IP4X Test Probe D is manufactured to IEC 60529 and IEC 61032 as a rigid 1.0 mm diameter, 100 mm long stainless steel wire with handle and depth stop, built to the tolerances required for consistent pass/fail results. It is applied to control panels, luminaires, enclosures and household electronics to verify protection against access with small tools and wires.",
    specs: [
      { label: "Standard", value: "IEC 60529 and IEC 61032" },
      { label: "Probe Number", value: "Test Probe D (IP4X)" },
    ],
    featured: true,
    keyFeatures: [
      {
        title: "Standardised Design",
        text: "Test Probe D (IP4X) per IEC 60529 and IEC 61032 — a rigid 1.0 mm diameter wire, 100 mm long, the specified test object for the fourth IP digit.",
      },
      {
        title: "Construction",
        text: "Straight stainless steel wire with handle and depth stop, manufactured to the tolerance required by the standard for consistent pass/fail results.",
      },
      {
        title: "Application Range",
        text: "Used on control panels, luminaires, enclosures and household electronics to verify protection against access with small tools and wires.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The 1.0 mm wire is inserted into enclosure openings (down to 1 mm) to confirm that neither wires nor tools can reach hazardous live or moving parts inside.",
      },
      {
        title: "Pass / Fail",
        text: "If the probe enters an opening and contacts a hazardous part, the enclosure fails the IP4X access test and the opening size must be reduced or blocked internally.",
      },
    ],
  },
  {
    slug: "test-probe-11-as-per-iec-61032",
    name: "Test Probe 11 (Rigid Test Finger) as per IEC 61032 Fig. 7",
    price: 7000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 11 is the rigid unjointed test finger of IEC 61032 Figure 7, 12 mm in diameter and 80 mm long with a 50 mm baffle. IEC 61032 Table 1 specifies 50 N; IEC 61010-1 clause 6.2.2 uses the rigid test finger at 10 N. It verifies protection against access to hazardous parts and checks the mechanical strength of enclosure openings and internal barriers.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "11" },
      { label: "Type", value: "Unjointed test finger" },
    ],
    featured: true,
    keyFeatures: [
      {
        title: "IEC 61032 Figure 7 Design",
        text: "Rigid unjointed test finger 12 mm in diameter and 80 mm long, with a 50 mm diameter stop baffle, made to the dimensions in IEC 61032 Figure 7.",
      },
      {
        title: "50 N Test Force",
        text: "IEC 61032 Table 1 specifies 50 N. IEC 61010-1 clause 6.2.2 specifies 10 N for the rigid test finger; use the force required by the applicable standard.",
      },
      {
        title: "Access and Strength Checks",
        text: "Used to verify protection against access to hazardous parts and to check the mechanical strength of enclosure openings and internal barriers.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The unjointed finger is pressed into slots, seams and ventilation openings of household and similar electrical equipment to check that hazardous live or moving parts cannot be touched.",
      },
      {
        title: "Pass / Fail",
        text: "If the finger reaches a live part or hazardous moving mechanism, the product fails its access-protection requirement and the enclosure must be redesigned.",
      },
    ],
  },
  {
    slug: "test-probe-12-as-per-iec-61032",
    name: "Test Probe 12 (Long Test Pin) as per IEC 61032 Fig. 8",
    price: 8000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 12 is the long test pin of IEC 61032 Figure 8 — a 4 mm diameter cylindrical pin, 50 mm long, with a 25 mm stop baffle. It is intended for equipment, verifying that hazardous live or mechanical parts cannot be touched accidentally by a tool such as a screwdriver or similar pointed object in normal use. The pin is supplied with an insulated handle and dimensional inspection report.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "12" },
      { label: "Type", value: "Long test pin" },
    ],
    featured: true,
    keyFeatures: [
      {
        title: "IEC 61032 Figure 8 Design",
        text: "Long test pin with a 4 mm diameter, 50 mm long cylindrical pin mounted through a 25 mm diameter by 4 mm thick circular baffle, made to IEC 61032 Figure 8.",
      },
      {
        title: "Tool-Access Simulation",
        text: "Represents a screwdriver or similar pointed tool that could accidentally touch hazardous live or mechanical parts in normal use.",
      },
      {
        title: "Precision Construction",
        text: "Hardened steel pin with an insulating nylon or engineering-plastic handle. The typical 10 mm by 20 mm handle dimensions are non-critical; the critical pin and baffle dimensions are manufactured to IEC 61032.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The 4 mm pin is inserted into openings without appreciable force to check whether a tool of that size can reach hazardous parts.",
      },
      {
        title: "Pass / Fail",
        text: "Contact with a hazardous part means the enclosure fails the access test; openings must be shrunk, baffled or made non-accessible before certification.",
      },
    ],
  },
  {
    slug: "test-probe-14-as-per-iec-61032",
    name: "Test Probe 14 (Test Bar) as per IEC 61032 Fig. 10",
    price: 6000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 14 is the test bar of IEC 61032 Figure 10, 3 mm wide, 1 mm thick and 80 mm long, applied with a 20 N force. It is intended to verify protection against access to hazardous live parts of socket-outlets through shutters, and is supplied with an insulated handle and depth stop.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "14" },
      { label: "Type", value: "Test bar" },
    ],
    keyFeatures: [
      {
        title: "IEC 61032 Figure 10 Design",
        text: "Test bar 3 mm wide, 1 mm thick and 80 mm long, made to the dimensions in IEC 61032 Figure 10.",
      },
      {
        title: "Socket-Outlet Shutter Testing",
        text: "Intended to verify protection against access to hazardous live parts of socket-outlets through shutters, using the 20 N force specified in the standard.",
      },
      {
        title: "Construction",
        text: "Hardened steel bar with an insulated handle and depth stop for controlled, repeatable insertion.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The 3 mm × 1 mm bar is presented to socket-outlet shutters to verify that the shutter cannot be defeated and no path leads to a hazardous live part.",
      },
      {
        title: "Pass / Fail",
        text: "If the bar passes the shutter and touches a hazardous part, the product fails the access test and the shutter geometry must be corrected.",
      },
    ],
  },
  {
    slug: "test-probe-17-as-per-iec-61032",
    name: "Test Probe 17 (Test Wire) as per IEC 61032 Fig. 11",
    price: 15000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 17 is the single 0.5 mm diameter test wire of IEC 61032 Figure 11, mounted in an insulated handle. It is intended to verify protection against access to hazardous live parts of electrical toys, where a fine wire rather than a rigid finger is the access hazard.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "17" },
    ],
    keyFeatures: [
      {
        title: "IEC 61032 Figure 11 Design",
        text: "Single 0.5 mm diameter test wire, made to the wire diameter and geometry specified in IEC 61032 Figure 11.",
      },
      {
        title: "Electrical Toy Testing",
        text: "Intended to verify protection against access to hazardous live parts of electrical toys, where a fine wire is the specified access hazard.",
      },
      {
        title: "Insulated Handle",
        text: "The test wire is mounted in an insulated handle for safe, controlled application during access testing.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The 0.5 mm test wire is inserted into openings of electrical toys to check that a fine wire cannot reach hazardous live internal parts.",
      },
      {
        title: "Pass / Fail",
        text: "If the test wire touches a hazardous part, the toy fails the access test and the design must block fine-wire entry — for example with baffles or finer mesh.",
      },
    ],
  },
  {
    slug: "test-probe-31-as-per-iec-61032",
    name: "Test Probe 31 (Cone Ø110/60 mm) as per IEC 61032 Fig. 14",
    price: 13000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 31 is the truncated-cone access probe in Figure 14 of IEC 61032: a cone tapering from Ø110 mm to Ø60 mm on a Ø25 mm × 80 mm rod, 150 mm overall. IEC 61032 Table 1 specifies a 50 N test force. The probe checks protection against access to the grinding system of food waste disposal units; IEC 61032 does not specify the probe material.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "31" },
      { label: "IEC 61032 Figure 14 Material", value: "Not specified" },
      { label: "Probe Dimension Tolerance", value: "+/- 0.2 mm (Figure 14 dimensions)" },
    ],
    keyFeatures: [
      {
        title: "IEC 61032 Figure 14 Design",
        text: "Truncated cone tapering from Ø110 mm to Ø60 mm, mounted on a Ø25 mm × 80 mm rod, 150 mm overall, as shown in Figure 14 of IEC 61032.",
      },
      {
        title: "50 N Test Force",
        text: "IEC 61032 Table 1 lists 50 N for Test Probe 31; follow the applicable product standard for any additional test conditions.",
      },
      {
        title: "Construction",
        text: "The probe material is not specified in IEC 61032 Figure 14; supplied boxed for laboratory use.",
      },
      {
        title: "Food Waste Disposal Testing",
        text: "Used to check that the grinding system of a food waste disposal unit cannot be reached by the probe.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The probe is applied to the grinding opening of a food waste disposal unit to confirm that hazardous moving parts cannot be touched.",
      },
      {
        title: "Pass / Fail",
        text: "If the probe reaches the grinding system, the product fails the access test and the guard or opening must be redesigned.",
      },
    ],
  },
  {
    slug: "test-probe-32-as-per-iec-61032",
    name: "Test Probe 32 (Rod Ø25 mm) as per IEC 61032 Fig. 15",
    price: 11000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 32 is the Ø25 mm rod shown in Figure 15 of IEC 61032, used to verify that fan guards prevent access to hazardous moving parts. IEC 61032 does not define the rod length or a handle; any handle supplied is a Standard Test Equipment addition.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "32" },
      { label: "Handle", value: "STE addition; not specified by IEC 61032" },
    ],
    keyFeatures: [
      {
        title: "IEC 61032 Figure 15 Design",
        text: "Ø25 mm rod as shown in Figure 15 of IEC 61032; the figure does not specify its length.",
      },
      {
        title: "Construction",
        text: "Metal rod. Any handle supplied is an STE addition and is not specified by IEC 61032.",
      },
      {
        title: "Fan Guard Testing",
        text: "Applied to fan guards to confirm that blades and other hazardous moving parts cannot be reached.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The rod is pushed gently through the guard openings from all accessible directions to check whether it can touch moving parts.",
      },
      {
        title: "Pass / Fail",
        text: "Contact with a hazardous moving part means the fan guard fails and the openings must be reduced or baffled.",
      },
    ],
  },
  {
    slug: "test-probe-41-as-per-iec-61032",
    name: "Test Probe 41 (Probe Ø30 mm) as per IEC 61032 Fig. 16",
    price: 13000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 41 is the Ø30 mm probe shown in Figure 16 of IEC 61032, in the group for protection against access to hazardous hot or glowing parts. It is applied without appreciable force to verify protection against access to glowing heating elements.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "41" },
      { label: "Type", value: "Probe Ø30 mm" },
    ],
    keyFeatures: [
      {
        title: "IEC 61032 Figure 16 Design",
        text: "Probe Ø30 mm as specified in Figure 16 of IEC 61032 for hot and glowing parts access testing.",
      },
      {
        title: "Construction",
        text: "Steel probe with a 50 mm diameter, 80 mm long insulated handle for safe, controlled application during access testing.",
      },
      {
        title: "Glowing Heating Elements",
        text: "Used to verify protection against access to glowing heating elements, applied without appreciable force.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The probe is presented to openings around glowing heating elements to check protection against access to those parts.",
      },
      {
        title: "Pass / Fail",
        text: "If the probe can reach the hazardous part defined by the product standard, the product fails the access test and the opening or guard must be redesigned.",
      },
    ],
  },
  {
    slug: "test-probe-43-as-per-iec-61032",
    name: "Test Probe 43 (Test Bar) as per IEC 61032 Fig. 17",
    price: 13000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 43 is the test bar shown in Figure 17 of IEC 61032, used to verify protection of fixed and portable visibly glowing radiant heaters. It is supplied with an insulated handle and boxed for safe storage.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "43" },
      { label: "Type", value: "Test bar" },
    ],
    keyFeatures: [
      {
        title: "IEC 61032 Figure 17 Design",
        text: "Made to the shape, dimensions and tolerances given for Test Probe 43 in Figure 17 of IEC 61032.",
      },
      {
        title: "Construction",
        text: "Steel probe with an insulated handle for safe, repeatable application during access testing.",
      },
      {
        title: "Applied as the Product Standard Specifies",
        text: "Used for the protection tests of fixed and portable visibly glowing radiant heaters specified in IEC 61032 Figure 17.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The probe is applied to the openings and guards named in the relevant product standard to check that hazardous parts inside cannot be reached.",
      },
      {
        title: "Pass / Fail",
        text: "If the probe can reach the hazardous part defined by the product standard, the product fails the access test and the opening or guard must be redesigned.",
      },
    ],
  },
  {
    slug: "white-ip-2x-test-finger-test-probe-b-as-per-iec-60529-and-61032",
    name: "IP2X Test Finger Probe B as per IEC 60529 and IEC 61032 Fig. 2",
    price: 18000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "The IP2X Test Finger (Test Probe B) is the articulated test finger specified in IEC 60529 and IEC 61032 for the second IP digit, built from stainless steel or brass with two joints that mirror a human finger, a contact indicator and a white insulating handle. Applied with the 10 N test force specified in IEC 61032 Table 1, it is worked into openings, gaps and around guards to prove that no finger can reach live parts, making it a key instrument for IP and access-safety certification.",
    specs: [
      { label: "Standard", value: "IEC 60529 and IEC 61032" },
      { label: "Probe Number", value: "Test Finger Probe B (IP2X)" },
      { label: "Joint Rotation", value: "90 deg in one direction, same plane for both joints (0 / +10 deg)" },
    ],
    keyFeatures: [
      {
        title: "Standardised Design",
        text: "Test Probe B (IP2X) per IEC 60529 and IEC 61032 — a jointed test finger approximately 12 mm in diameter, the specified test object for the second IP digit.",
      },
      {
        title: "Construction",
        text: "Articulated stainless steel or brass finger with two joints (mirroring a human finger), contact indicator and white insulating handle.",
      },
      {
        title: "Force Control",
        text: "Applied with the 10 N test force specified in IEC 61032 Table 1 so the jointed finger behaves consistently and results are reproducible.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The jointed finger is worked into openings, gaps and around guards to simulate a person's finger probing the enclosure, checking for access to live parts (>12.5 mm openings).",
      },
      {
        title: "Pass / Fail",
        text: "If the finger touches a live or hazardous part, the product fails the IP2X test and the opening or guard must be redesigned to block finger access.",
      },
    ],
  },
  {
    slug: "white-stainless-steel-ip3x-test-probe-c-as-per-iec-60529-and-61032",
    name: "IP3X Test Probe C as per IEC 60529 and IEC 61032 Fig. 3",
    price: 12000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "The IP3X Test Probe C is the rigid 2.5 mm diameter, 100 mm long stainless steel rod specified in IEC 60529 and IEC 61032 for the third IP digit, machined to standard tolerances with a handle and depth stop for repeatable laboratory and factory testing. It is inserted into control panels, luminaires, enclosures and electronics to confirm that tools and similar objects cannot reach hazardous live or moving parts, and is supplied with a white insulating handle.",
    specs: [
      { label: "Standard", value: "IEC 60529 and IEC 61032" },
      { label: "Probe Number", value: "Test Probe C (IP3X)" },
      { label: "Material", value: "Stainless Steel" },
    ],
    keyFeatures: [
      {
        title: "Standardised Design",
        text: "Test Probe C (IP3X) per IEC 60529 and IEC 61032 — a rigid 2.5 mm diameter rod, 100 mm long, the specified test object for the third IP digit.",
      },
      {
        title: "Construction",
        text: "Solid stainless steel rod with handle and depth stop, machined to standard tolerances for repeatable laboratory and factory testing.",
      },
      {
        title: "Application Range",
        text: "Used on control panels, luminaires, enclosures and electronics to verify protection against access with tools of intermediate size.",
      },
    ],
    whatItDoes: [
      {
        title: "Safety Check",
        text: "The 2.5 mm rod is inserted into enclosure openings (down to 2.5 mm) to confirm that tools and similar objects cannot reach hazardous live or moving parts.",
      },
      {
        title: "Pass / Fail",
        text: "If the probe passes an opening and contacts a hazardous part, the enclosure fails the IP3X test and the opening must be shrunk or baffled internally.",
      },
    ],
  },

  // EMI SHIELDING MATERIAL
  {
    slug: "aluminium-tape",
    name: "Aluminium Tape",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "Aluminium tape was developed especially for aluminium housings and frames, offering reliable EMI shielding for industrial purposes.",
    specs: [
      { label: "Tape Width", value: "> 100 mm" },
      { label: "Tape Length", value: "> 50 m" },
      { label: "Color", value: "Silver" },
    ],
    keyFeatures: [
      {
        title: "Material and Construction",
        text: "Aluminium foil carrier engineered specifically for aluminium housings and frames, available in widths over 100 mm and rolls longer than 50 m for continuous seams.",
      },
      {
        title: "Bonding to Aluminium",
        text: "Formulated adhesive bonds permanently to aluminium surfaces without promoting galvanic attack, maintaining shield integrity at the joint.",
      },
      {
        title: "Industrial Reliability",
        text: "Industrial-grade aluminium tape for EMI shielding applications, with consistent conductivity from roll to roll.",
      },
    ],
    whatItDoes: [
      {
        title: "Shielding Continuity",
        text: "Taped over seams, joints and lid edges of aluminium enclosures, it restores the Faraday cage so EMI/RFI cannot leak in or out through the enclosure breaks.",
      },
    ],
  },
  {
    slug: "amucor-foil-and-tape",
    name: "Amucor Foil and Tape",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "Many EMI problems can be solved with Amucor foil and tape - a self adhesive, double sided shielding solution for industrial applications.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Silver" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "Type", value: "Double Sided" },
    ],
    keyFeatures: [
      {
        title: "Double-Sided Shielding",
        text: "Conductive adhesive on both faces means the foil shields and electrically bonds the two surfaces it joins, with no additional fasteners or conductive paste required.",
      },
      {
        title: "Self-Adhesive Application",
        text: "Peel-and-stick application cuts assembly time — no curing, clamping or special surface preparation beyond standard cleaning.",
      },
      {
        title: "Industrial Grade",
        text: "Designed for demanding industrial EMI problems, from enclosure seams and cable-shield terminations to chassis bonding straps.",
      },
    ],
    whatItDoes: [
      {
        title: "EMI Problem Solver",
        text: "Applied wherever an EMI leak or ground-loop problem exists: it closes seams, bonds shield foils, and creates conductive gaskets between metal surfaces.",
      },
    ],
  },
  {
    slug: "black-mounting-tape",
    name: "Mounting Tape",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "A double-sided self adhesive mounting tape for industrial EMI shielding and general purpose bonding applications.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Beige / Silver" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "Type", value: "Double Sided" },
    ],
    keyFeatures: [
      {
        title: "Double-Sided Bonding",
        text: "Two adhesive faces mount gaskets, foils and PCBs directly to enclosure walls while helping maintain electrical contact between the mounted item and the chassis.",
      },
      {
        title: "Self-Adhesive Convenience",
        text: "Peel-and-stick application replaces mechanical fasteners, clips and wet adhesives on the assembly line.",
      },
      {
        title: "Industrial Durability",
        text: "Formulated for industrial environments — resists working temperatures, ageing and the vibration typical of equipment in service.",
      },
    ],
    whatItDoes: [
      {
        title: "Mounting and Shielding",
        text: "Used to mount shielding gaskets, conductive foils and components inside enclosures, holding them in place while preserving the grounding and shielding path.",
      },
    ],
  },
  {
    slug: "black-mu-ferro-sd-shielding-foil",
    name: "MU-Ferro-SD Shielding Foil",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "MU-Ferro-SD shielding foil for magnetic shielding applications, self adhesive for industrial purpose.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Silver" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "Features", value: "Magnetic shielding" },
    ],
    keyFeatures: [
      {
        title: "Magnetic Shielding",
        text: "Ferrous foil formulation provides high permeability, attenuating low-frequency magnetic fields that ordinary aluminium or copper foils cannot stop.",
      },
      {
        title: "Self-Adhesive Application",
        text: "Adhesive backing allows the foil to be applied directly to transformer walls, sensor housings and enclosure interiors without mechanical fixings.",
      },
      {
        title: "Surface Finish",
        text: "Silver metallic finish for discreet installation on visible or semi-visible surfaces.",
      },
    ],
    whatItDoes: [
      {
        title: "Magnetic Field Control",
        text: "Wraps around sources of stray magnetic fields — transformers, motors, power supplies — or shields sensitive sensors and circuits from external magnetic interference.",
      },
    ],
  },
  {
    slug: "conductive-non-woven-fabric",
    name: "Conductive Non-Woven Fabric",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "Conductive non-woven fabric, self adhesive and double sided, offered new for industrial EMI shielding purposes.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Grey" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "I Deal In", value: "New Only" },
      { label: "Type", value: "Double Sided" },
    ],
    keyFeatures: [
      {
        title: "Conductive Fabric Base",
        text: "Non-woven fabric carrier impregnated with conductive material, combining the conformability of a textile with electrical conductivity across its surface.",
      },
      {
        title: "Double-Sided Adhesive",
        text: "Self-adhesive on both faces for instant bonding to irregular surfaces, gasket edges and enclosure frames.",
      },
      {
        title: "Conformability",
        text: "Flexible fabric conforms to curves, corners and textured surfaces where rigid foils would wrinkle or lift.",
      },
    ],
    whatItDoes: [
      {
        title: "Flexible EMI Shielding",
        text: "Forms conductive gaskets, seam seals and bonding patches that follow the enclosure contour, maintaining shielding effectiveness across joints and moving interfaces.",
      },
    ],
  },
  {
    slug: "conductive-textile-tape",
    name: "Conductive Textile Tape",
    price: 13000,
    categorySlug: "emi-shielding-material",
    description:
      "Conductive textile tape, made in India, for EMI shielding and grounding applications in electronics assemblies.",
    specs: [
      { label: "Tape Width", value: "0-20 mm" },
      { label: "Tape Length", value: "10-20 m" },
      { label: "Color", value: "Grey" },
      { label: "Country of Origin", value: "Made in India" },
    ],
    keyFeatures: [
      {
        title: "Conductive Textile Carrier",
        text: "Woven textile base with conductive fibres, offering flexibility and strength together with a stable surface resistance for shielding and grounding.",
      },
      {
        title: "Compact Formats",
        text: "Available in widths up to 20 mm and roll lengths of 10–20 m, suited to taping cable shields, small seams and connector boots.",
      },
      {
        title: "Consistent Quality, Made in India",
        text: "Conductive textile material converted and supplied from India for consistent quality and short lead times.",
      },
    ],
    whatItDoes: [
      {
        title: "Grounding and Shielding",
        text: "Wraps cable shields to their terminations, seals small enclosure gaps and bonds conductive surfaces, providing a low-impedance path to ground for EMI currents.",
      },
    ],
  },
  {
    slug: "contact-surface-tape",
    name: "Contact Surface Tape",
    price: 15400,
    categorySlug: "emi-shielding-material",
    description:
      "This contact surface tape is a double sided, self adhesive solution developed for reliable electrical contact surface applications.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Black" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "Type", value: "Double Sided" },
    ],
    keyFeatures: [
      {
        title: "Reliable Contact Surfaces",
        text: "Engineered to create dependable electrical contact between mating surfaces — lids, panels and access doors that must be opened and closed yet remain bonded.",
      },
      {
        title: "Double-Sided Adhesive",
        text: "Self-adhesive on both faces, it bonds the contact surfaces on assembly while the conductive adhesive maintains electrical continuity across the joint.",
      },
      {
        title: "Reusable Interface",
        text: "Withstands repeated opening and closing cycles of service panels without losing conductivity at the contact face.",
      },
    ],
    whatItDoes: [
      {
        title: "Contact Continuity",
        text: "Applied to lid and panel mating surfaces, it keeps enclosure segments electrically continuous so the Faraday cage is not broken by the panel gaps.",
      },
    ],
  },
  {
    slug: "electrically-conductive-foam-tape",
    name: "Electrically Conductive Foam Tape",
    price: 15469,
    categorySlug: "emi-shielding-material",
    description:
      "Conductive foam tape that is self adhesive and double sided, providing electrical conductivity and EMI shielding for industrial use.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Black" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "Type", value: "Double Sided" },
    ],
    keyFeatures: [
      {
        title: "Compressible Foam Core",
        text: "Conductive foam compresses to fill uneven gaps between mating surfaces, ensuring full contact even on rough or warped enclosure faces.",
      },
      {
        title: "Double-Sided Conductivity",
        text: "Conductive adhesive on both faces carries EMI currents across the joint while cushioning vibration between the bonded parts.",
      },
      {
        title: "Gap Filling",
        text: "Compensates for tolerance stack-up in sheet-metal enclosures, eliminating the air gaps that let high-frequency noise escape.",
      },
    ],
    whatItDoes: [
      {
        title: "Conductive Gasketing",
        text: "Serves as a compressible conductive gasket for doors, lids and panel joints, sealing EMI leak paths while absorbing mechanical vibration.",
      },
    ],
  },
  {
    slug: "mu-copper-tape",
    name: "MU-Copper Tape",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "Many EMI problems can be solved with MU copper tape - a self adhesive, double sided copper tape for packaging and shielding applications.",
    specs: [
      { label: "Type", value: "Double Sided" },
      { label: "Material", value: "Copper" },
      { label: "Size", value: "1 inch" },
      { label: "Usage/Application", value: "Packaging" },
      { label: "Adhesive", value: "Self Adhesive" },
    ],
    keyFeatures: [
      {
        title: "Copper Construction",
        text: "Pure copper foil delivers excellent conductivity and solderability, with one-inch width sized for standard seam, cable and packaging shielding tasks.",
      },
      {
        title: "Double-Sided Adhesive",
        text: "Self-adhesive on both faces for instant conductive bonding between the foil and the substrate without solder or clips.",
      },
      {
        title: "Solderable Surface",
        text: "Exposed copper surface accepts solder, allowing shield terminations and ground straps to be attached directly over the tape.",
      },
    ],
    whatItDoes: [
      {
        title: "EMI Sealing and Packaging",
        text: "Seals enclosure seams and cable shields, and lines packaging that must protect electronic assemblies from electrostatic discharge and EMI during transit.",
      },
    ],
  },
  {
    slug: "non-woven-semi-conductive-tape",
    name: "Non-Woven Semi Conductive Tape",
    price: 10000,
    categorySlug: "emi-shielding-material",
    description:
      "Non-woven semi conductive tape, self adhesive and double sided, for industrial EMI and static control applications.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Black" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "Type", value: "Double Sided" },
    ],
    keyFeatures: [
      {
        title: "Semi-Conductive Surface Resistivity",
        text: "Tuned resistivity between conductor and insulator — ideal for controlled static bleed and EMI attenuation without the shorting risk of fully conductive tape.",
      },
      {
        title: "Non-Woven Carrier",
        text: "Soft, conformable non-woven base that drapes over edges and uneven surfaces without cracking or lifting.",
      },
      {
        title: "Double-Sided Adhesive",
        text: "Self-adhesive both sides for quick bonding in assembly-line static-control and EMI applications.",
      },
    ],
    whatItDoes: [
      {
        title: "Static and EMI Control",
        text: "Provides a controlled leak path for electrostatic charge and attenuates radiated noise on film edges, cable assemblies and internal partitions of electronic products.",
      },
    ],
  },
  {
    slug: "semiconductive-conductor-separation-tape",
    name: "Semiconductive Conductor Separation Tape",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "Semiconductive conductor separation tape, self adhesive and double sided, offered new for industrial purpose applications.",
    specs: [
      { label: "Adhesive Type", value: "Self Adhesive" },
      { label: "Color", value: "Black" },
      { label: "Usage/Application", value: "Industrial Purpose" },
      { label: "I Deal In", value: "New Only" },
      { label: "Type", value: "Double Sided" },
    ],
    keyFeatures: [
      {
        title: "Conductor Separation",
        text: "Semiconductive layer separates adjacent conductors while bleeding off charge gradually, preventing both arcing and abrupt discharge events.",
      },
      {
        title: "Self-Adhesive, Double-Sided",
        text: "Peel-and-stick application on both faces secures the tape between conductive layers during assembly and through the product's service life.",
      },
      {
        title: "Industrial Grade",
        text: "Supplied new for demanding industrial cabling, motor and battery applications where conductor separation and static management are both required.",
      },
    ],
    whatItDoes: [
      {
        title: "Insulation and Charge Management",
        text: "Inserted between conductors — in cable terminations, battery packs and windings — it prevents direct contact while dissipating charge build-up that could cause partial discharge or noise.",
      },
    ],
  },
  {
    slug: "silver-aluminum-foil",
    name: "Silver Aluminum Foil",
    price: 12000,
    categorySlug: "emi-shielding-material",
    description:
      "Specially developed for aluminium housings and frames to prevent galvanic corrosion, with other applications in EMI shielding.",
    specs: [
      { label: "Material", value: "Aluminium" },
      { label: "Usage/Application", value: "Aluminium housings and frames" },
      { label: "Feature", value: "Prevents galvanic corrosion" },
    ],
    keyFeatures: [
      {
        title: "Galvanic Corrosion Barrier",
        text: "Silver-faced aluminium construction stops the galvanic reaction that occurs when dissimilar metals meet on aluminium housings, protecting joint integrity over the product lifetime.",
      },
      {
        title: "EMI Shielding",
        text: "Aluminium body provides the conductive coverage needed for Faraday-cage sealing of seams and joints on aluminium enclosures.",
      },
      {
        title: "Housing-Specific Design",
        text: "Developed specifically for aluminium housings and frames, matching their thermal expansion and surface characteristics.",
      },
    ],
    whatItDoes: [
      {
        title: "Corrosion-Free Shielding",
        text: "Applied at metal-to-metal interfaces on aluminium enclosures, it shields against EMI while preventing the white oxide and pitting that galvanic contact causes.",
      },
    ],
  },

  // LUMINARY - GL SPECTIS
  {
    slug: "gl-spectis-1-0",
    name: "GL Spectis 1.0",
    price: 25000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-spectis-spectroradiometers",
    description:
      "GL Spectis 1.0 compact spectroradiometer for accurate photometric and colorimetric measurements of LED and general lighting sources.",
    specs: [
      { label: "Luminous Flux", value: "0.015 to 150 lm" },
      { label: "Signal to Noise Ratio", value: "1000:1" },
      { label: "Optical FWHM", value: "12 nm" },
      { label: "Weight", value: "120 gm" },
      { label: "Number of Pixels", value: "256" },
    ],
    keyFeatures: [
      {
        title: "Compact Spectroradiometer",
        text: "256-pixel array with 12 nm optical FWHM, sized to fit in a hand at just 120 gm while delivering laboratory-grade spectral measurements.",
      },
      {
        title: "Wide Flux Range",
        text: "Measures luminous flux from 0.015 lm to 150 lm with a 1000:1 signal-to-noise ratio, covering everything from single LEDs to small luminaires.",
      },
      {
        title: "Photometric and Colorimetric",
        text: "Simultaneous spectral power distribution, luminous flux, colour temperature, CRI and chromaticity coordinates in a single measurement.",
      },
    ],
    whatItDoes: [
      {
        title: "Light Source Characterisation",
        text: "Captures the full spectrum of LED and general lighting sources and computes the photometric and colorimetric values required by LM-79 and CIE specifications.",
      },
      {
        title: "Pass / Fail",
        text: "Measured flux, CCT, CRI and chromaticity are compared with the manufacturer's declared ratings; values outside the tolerance band mean the luminaire batch fails its specification.",
      },
    ],
  },
  {
    slug: "gl-spectis-1-0-touch",
    name: "GL Spectis 1.0 Touch",
    price: 575000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-spectis-spectroradiometers",
    description:
      "GL Spectis 1.0 Touch spectroradiometer with an integrated touch interface for fast on-site spectral measurements.",
    specs: [
      { label: "Spectral Range", value: "340–780 nm or 640–1050 nm" },
      { label: "Detector", value: "CMOS" },
      { label: "Pixels", value: "256" },
      { label: "Physical Resolution", value: "about 1.7 nm" },
      { label: "Optical FWHM", value: "12 nm" },
      { label: "Integration Time", value: "5 ms–100 s" },
      { label: "Illuminance", value: "1–200,000 lx" },
      { label: "Luminous Flux", value: "0.015–150 lm" },
      { label: "Fibre Connector", value: "SMA905" },
      { label: "Weight", value: "120 gm" },
      { label: "Ambient Temperature", value: "5–35 °C" },
    ],
    keyFeatures: [
      {
        title: "Integrated Touch Interface",
        text: "Built-in touch screen lets the operator trigger and review measurements on the spot — no laptop tethered to the instrument on the factory floor or at the installation site.",
      },
      {
        title: "Portable Form Factor",
        text: "120 gm and pocket-sized (115 x 72 mm), designed for field verification of installed lighting and production-line sampling.",
      },
      {
        title: "Field-Ready Operating Range",
        text: "Rated for ambient temperatures from 5 to 35 °C for use in warehouses, factories and outdoor test rigs.",
      },
    ],
    whatItDoes: [
      {
        title: "On-Site Spectral Measurement",
        text: "Measures the spectrum, flux and colour of luminaires where they are installed, replacing subjective visual checks with objective, logged data.",
      },
      {
        title: "Pass / Fail",
        text: "On-screen results are compared with the luminaire's rated values; out-of-tolerance colour or flux identifies defective lamps and drivers before the site is handed over.",
      },
    ],
  },
  {
    slug: "gl-spectis-5-0-touch",
    name: "GL Spectis 5.0 Touch",
    price: 25000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-spectis-spectroradiometers",
    description:
      "GL Spectis 5.0 Touch high performance spectroradiometer with lithium-ion battery power for portable spectral measurements.",
    specs: [
      { label: "Sensor", value: "Back-thinned CCD" },
      { label: "Pixels", value: "2048" },
      { label: "Physical Resolution", value: "about 0.5 nm" },
      { label: "Optical FWHM", value: "2.5–3.5 nm" },
      { label: "Wavelength Reproducibility", value: "0.5 nm" },
      { label: "Stray Light", value: "2×10⁻⁴" },
      { label: "Integration Time", value: "10 ms–60 s" },
      { label: "A/D Conversion", value: "16 bit" },
      { label: "Illuminance", value: "0.1–200,000 lx" },
      { label: "Luminous Flux", value: "0.005–150 lm" },
      { label: "Size", value: "111 × 210 × 58 mm" },
      { label: "Interface", value: "USB 2.0" },
      {
        label: "Spectral Range",
        value: "340-850nm / 200-800nm / 380-1050nm / 200-1050nm",
      },
      { label: "Weight", value: "1500 gm" },
      { label: "Power", value: "Lithium-ion battery 4000 mAh" },
    ],
    keyFeatures: [
      {
        title: "High Performance Spectroscopy",
        text: "Choose from four spectral ranges — 340–850 nm, 200–800 nm, 380–1050 nm or 200–1050 nm — to match visible, UV or near-IR characterisation needs.",
      },
      {
        title: "Battery Powered Portability",
        text: "4000 mAh lithium-ion battery frees the instrument from mains power for full-shift measurements around the plant or at customer sites.",
      },
      {
        title: "Touch Operation",
        text: "Integrated touch interface for configuration, measurement and review in the field, with the 1.5 kg body still hand-portable.",
      },
    ],
    whatItDoes: [
      {
        title: "Versatile Spectral Characterisation",
        text: "Measures spectral power distribution, flux and colour across a configurable wavelength window, supporting LED binning checks, SSL product development and LM-79 reporting.",
      },
      {
        title: "Pass / Fail",
        text: "Measured wavelength peaks, flux and colour coordinates are checked against bin limits and product datasheets; out-of-bin samples are rejected before packaging.",
      },
    ],
  },
  {
    slug: "gl-spectis-6-0",
    name: "GL Spectis 6.0",
    price: 25000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-spectis-spectroradiometers",
    description:
      "GL Spectis 6.0 research grade spectroradiometer with back-thinned CCD sensor for demanding photometric applications.",
    specs: [
      {
        label: "Spectral Range",
        value: "340-850nm / 200-800nm / 380-1050nm / 200-1050nm",
      },
      { label: "Sensor", value: "Back-thinned type CCD image sensor" },
    ],
    keyFeatures: [
      {
        title: "Research-Grade Sensor",
        text: "Back-thinned CCD image sensor delivers high quantum efficiency across the full spectral range, with the sensitivity needed for low-light and UV measurements.",
      },
      {
        title: "Configurable Spectral Range",
        text: "Four selectable wavelength windows from 200 nm UV to 1050 nm near-IR, one instrument covering visible, UV and NIR characterisation programs.",
      },
      {
        title: "High Accuracy",
        text: "Research-grade optics and electronics built for demanding photometric work — spectral libraries, calibration labs and SSL R&D.",
      },
    ],
    whatItDoes: [
      {
        title: "Precision Photometry",
        text: "Acquires high-fidelity spectral power distributions for LED research, spectral matching, phosphor characterisation and reference-laboratory photometry.",
      },
      {
        title: "Pass / Fail",
        text: "Reference measurements from the instrument establish the golden spectrum; production samples outside the defined spectral tolerance envelope fail binning.",
      },
    ],
  },
  {
    slug: "gl-spectis-8-0-spectroradiometer",
    name: "GL Spectis 8.0 Spectroradiometer",
    price: 25000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-spectis-spectroradiometers",
    description:
      "GL Spectis 8.0 premium spectroradiometer with 1 nm optical resolution for high accuracy laboratory spectral measurements.",
    specs: [
      { label: "Spectral Range", value: "360-830 nm" },
      { label: "Optical FWHM", value: "1 nm" },
      { label: "Detector", value: "Back-thinned type CCD image sensor" },
    ],
    keyFeatures: [
      {
        title: "1 nm Optical Resolution",
        text: "1 nm FWHM resolves the narrow emission lines of LEDs and lasers that coarser instruments blur, revealing true peak wavelengths and narrow-band features.",
      },
      {
        title: "Premium Detector",
        text: "Back-thinned CCD sensor with high quantum efficiency over the 360–830 nm photometric range for accurate CIE photopic-weighted measurements.",
      },
      {
        title: "Laboratory Accuracy",
        text: "The top of the GL Spectis range, specified for reference laboratories, certification bodies and high-end SSL development.",
      },
    ],
    whatItDoes: [
      {
        title: "High-Resolution Spectrometry",
        text: "Delivers laboratory-grade spectra and derived photometric/colorimetric quantities — flux, CCT, Duv, CRI, TM-30 values — for LED and luminaire characterisation.",
      },
      {
        title: "Pass / Fail",
        text: "Results are checked against IES LM-79 and CIE tolerances; spectra outside the permitted uncertainty or product limits are flagged as failures.",
      },
    ],
  },

  // LUMINARY - GL OPTIC SPHERE
  {
    slug: "aluminum-baso4-gl-optic-sphere-205",
    name: "GL OPTI SPHERE 205 (Aluminum / BaSO4)",
    price: 92000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-optic-sphere-integrating-sphere",
    description:
      "205 mm integrating sphere with aluminum body and BaSO4 coating for luminous flux and color measurements.",
    specs: [
      { label: "Material", value: "Aluminum / BaSO4" },
      { label: "Weight", value: "3.3 kg" },
      { label: "Sphere Inner Diameter", value: "205 mm" },
      { label: "Entrance Aperture Diameter", value: "50 mm" },
    ],
    keyFeatures: [
      {
        title: "205 mm BaSO4 Sphere",
        text: "205 mm inner diameter barium-sulphate-coated cavity with a 50 mm entrance aperture, sized for small to medium light sources.",
      },
      {
        title: "Aluminum Body",
        text: "Lightweight aluminium construction keeps the sphere at 3.3 kg for benchtop and portable measurement setups.",
      },
      {
        title: "High-Reflectance Coating",
        text: "BaSO4 diffuse coating provides a uniform, wavelength-stable reflective surface essential for accurate spatial integration of the source output.",
      },
    ],
    whatItDoes: [
      {
        title: "Total Flux Collection",
        text: "Collects and spatially homogenises all light emitted by the source, allowing a single spectroradiometer reading at the detector port to represent the total luminous flux and colour.",
      },
    ],
  },
  {
    slug: "baso4-gl-optic-sphere-1100",
    name: "BaSO4 GL OPTI SPHERE 1100",
    price: 92000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-optic-sphere-integrating-sphere",
    description:
      "1100 mm BaSO4 coated integrating sphere for large luminaire photometric and colorimetric testing.",
    specs: [
      { label: "Material", value: "BaSO4" },
      { label: "Weight", value: "60 kg" },
      { label: "Sphere Inside Diameter", value: "1100 mm" },
      { label: "Entrance Aperture Diameter", value: "168 mm" },
      { label: "Outside Size", value: "1200 × 1125 × 1800 mm" },
      { label: "Spectral Range", value: "340–1700 nm" },
      { label: "Auxiliary Light Source", value: "White LED" },
    ],
    keyFeatures: [
      {
        title: "1100 mm Large-Aperture Sphere",
        text: "1.1 m inner diameter with a 168 mm entrance aperture, accommodating large luminaires, high-bay fixtures and street-lighting products whole.",
      },
      {
        title: "BaSO4 Coating",
        text: "Barium-sulphate diffuse coating maintains high, uniform reflectance for repeatable photometric and colorimetric measurements.",
      },
      {
        title: "Laboratory Scale",
        text: "60 kg bench-mounted sphere designed for photometric test rooms and certification laboratories running full LM-79 programmes.",
      },
    ],
    whatItDoes: [
      {
        title: "Large Luminaire Flux Measurement",
        text: "Integrates the complete output of large luminaires so total luminous flux, power distribution and colour can be measured without goniometric scanning.",
      },
    ],
  },
  {
    slug: "baso4-gl-optic-sphere-500",
    name: "BaSO4 GL OPTI SPHERE 500",
    price: 92000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-optic-sphere-integrating-sphere",
    description:
      "500 mm BaSO4 coated integrating sphere, ideal for mid-size luminaire testing as per LM-79.",
    specs: [
      { label: "Material", value: "BaSO4" },
      { label: "Weight", value: "17.5 kg" },
      { label: "Sphere Inside Diameter", value: "500 mm" },
      { label: "Entrance Aperture Diameter", value: "80 mm" },
    ],
    keyFeatures: [
      {
        title: "500 mm Mid-Size Sphere",
        text: "500 mm cavity with 80 mm entrance aperture — the workhorse size for downlights, tubes, bulbs and mid-size LED luminaires as per LM-79.",
      },
      {
        title: "BaSO4 Coating",
        text: "High-reflectance barium-sulphate interior for stable, repeatable spatial integration of the emitted light.",
      },
      {
        title: "Portable Weight",
        text: "At 17.5 kg the sphere can be moved between test benches without crane handling while remaining rigid enough for repeatable setups.",
      },
    ],
    whatItDoes: [
      {
        title: "LM-79 Flux and Colour Testing",
        text: "Holds the luminaire under test while the spectroradiometer at the detector port records total flux, spectral power distribution and colour metrics per IES LM-79.",
      },
    ],
  },
  {
    slug: "gl-opti-sphere-48",
    name: "GL OPTI SPHERE 48",
    price: 92000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-optic-sphere-integrating-sphere",
    description:
      "Compact 48 mm integrating sphere with aluminum body and BaSO4 coating for small source measurements.",
    specs: [
      { label: "Material", value: "Aluminum / BaSO4" },
      { label: "Weight", value: "0.126 kg" },
      { label: "Sphere Inner Diameter", value: "48 mm" },
      { label: "Entrance Aperture Diameter", value: "9 mm" },
      { label: "Outside Size", value: "52 × 88 × 51 mm" },
      { label: "Spectral Range", value: "340–1700 nm" },
    ],
    keyFeatures: [
      {
        title: "Ultra-Compact 48 mm Sphere",
        text: "48 mm cavity with 9 mm aperture, purpose-built for bare LED chips, emitters and miniature indicator sources.",
      },
      {
        title: "Aluminum / BaSO4 Construction",
        text: "Aluminium shell with BaSO4 diffuse coating at just 126 gm — light enough for probe-station and integrating-into OEM fixtures use.",
      },
      {
        title: "Small-Source Accuracy",
        text: "Cavity-to-source proportions chosen to minimise self-absorption errors that plague large spheres when measuring tiny emitters.",
      },
    ],
    whatItDoes: [
      {
        title: "LED Chip Characterisation",
        text: "Measures the flux, spectrum and colour of individual LED emitters at the die and package level for binning and research applications.",
      },
    ],
  },
  {
    slug: "gl-optic-sphere-2000",
    name: "GL OPTI SPHERE 2000",
    price: 720000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "gl-optic-sphere-integrating-sphere",
    description:
      "2000 mm carbon steel integrating sphere with barium sulfate coating for large scale photometric testing.",
    specs: [
      { label: "Material", value: "Carbon Steel / Barium sulfate (BaSO4)" },
      { label: "Weight", value: "200 kg" },
      { label: "Sphere Inside Diameter", value: "2000 mm" },
    ],
    keyFeatures: [
      {
        title: "2000 mm Full-Size Sphere",
        text: "2 m inner diameter accommodates the largest luminaires — high-bay, floodlight, street-light and stage-light fixtures — with room to spare.",
      },
      {
        title: "Carbon Steel / BaSO4 Build",
        text: "Rigid carbon steel shell coated with barium sulphate, engineered for permanent installation in photometric test facilities.",
      },
      {
        title: "200 kg Laboratory Fixture",
        text: "A fixed 200 kg installation forming the core of a full photometric laboratory alongside GL Spectis spectroradiometers.",
      },
    ],
    whatItDoes: [
      {
        title: "Full-Scale Photometric Testing",
        text: "Integrates the total output of large luminaires for total flux, efficacy, spectral power distribution and colour measurements per LM-79 and CIE standards.",
      },
    ],
  },

  // SPRING HAMMER
  {
    slug: "spring-hammer-test-apparatus-as-per-iec-60068-2-75",
    name: "Spring Hammer Test Apparatus as per IEC 60068-2-75",
    price: 60000,
    categorySlug: "spring-hammer-test-apparatus",
    description:
      "Spring impact hammer test apparatus delivering 0.14 J, 0.2 J, 0.35 J, 0.5 J, 0.7 J and 1.0 J impact energy as per IEC 60068-2-75.",
    specs: [
      { label: "Standard", value: "IEC 60068-2-75" },
      { label: "Used in", value: "IEC 61010-1 cl. 8.2.2" },
      { label: "Impact energies", value: "0.14 J / 0.2 J / 0.35 J / 0.5 J / 0.7 J / 1.0 J" },
      { label: "Type of hammer", value: "Spring impact hammer" },
      { label: "Finish", value: "Polished" },
    ],
    dimensions: [
      {
        parameter: "Main body length",
        value: "211 mm",
        tolerance: "±0.5 mm",
      },
      {
        parameter: "Main body diameter",
        value: "50 mm",
        tolerance: "As per standard",
      },
      {
        parameter: "Hammer head radius",
        value: "10 mm",
        tolerance: "As per standard",
      },
      {
        parameter: "Hammer head diameter",
        value: "18.5 mm",
        tolerance: "±0.1 mm",
      },
      {
        parameter: "Release cone length",
        value: "27.5 mm",
        tolerance: "±0.1 mm",
      },
      {
        parameter: "Release cone front diameter",
        value: "26 mm",
        tolerance: "As per standard",
      },
      {
        parameter: "Release cone rear diameter",
        value: "47 mm",
        tolerance: "As per standard",
      },
    ],
    materials: [
      {
        part: "Striking element (hammer head, shaft and cocking knob)",
        material: "Polyamide, 85 to 100 HRR (ISO 2039-2)",
      },
      {
        part: "Body",
        material: "Rigid housing with striking-element guide and release mechanism",
      },
    ],
    testConditions: [
      { parameter: "Impact energy tolerance", value: "±10% (Table 1)" },
      { parameter: "Striking element mass", value: "250 g (200 g historic) (cl. 6.1)" },
      { parameter: "Number of impacts", value: "3 per location unless otherwise specified" },
      { parameter: "Release force", value: "Not exceeding 10 N" },
      { parameter: "Energy release point", value: "Approximately 1 mm before the impact plane" },
      { parameter: "Free travel after impact plane", value: "8 mm to 12 mm" },
      { parameter: "Mounting", value: "Rigid plane support; displacement not exceeding 0.1 mm when struck" },
      { parameter: "Impact direction", value: "Perpendicular to the tested surface unless otherwise specified" },
      { parameter: "Gravity correction", value: "ΔE = 10 × m × d × sin α when used other than horizontally" },
    ],
    keyFeatures: [
      {
        title: "Graded Impact Energies",
        text: "Covers the six standard energies 0.14 J, 0.2 J, 0.35 J, 0.5 J, 0.7 J and 1.0 J specified in IEC 60068-2-75 for different enclosure mass and class of equipment.",
      },
      {
        title: "Spring Impact Mechanism",
        text: "Calibrated spring releases a defined strike energy independent of operator technique, so results are repeatable between labs and operators.",
      },
      {
        title: "Construction and Finish",
        text: "Polished spring-loaded impact head on a rigid body, branded by Standard Test Equipment and supplied boxed with its energy settings.",
      },
    ],
    whatItDoes: [
      {
        title: "Impact Resistance Check",
        text: "Strikes the equipment enclosure — covers, grilles, user interfaces — with a measured blow to simulate accidental knocks and drops a product meets in service.",
      },
      {
        title: "Pass / Fail",
        text: "After the strike, the enclosure must not crack, shatter or open such that a live or hazardous part becomes accessible; if it does, the housing fails and must be strengthened.",
      },
    ],
  },
  {
    slug: "universal-spring-hammer-0-14-1-joule-as-per-iec-60068-2-75",
    name: "Universal Spring Hammer (0.14 - 1 Joule) as per IEC 60068-2-75",
    price: 135000,
    categorySlug: "spring-hammer-test-apparatus",
    description:
      "Universal spring hammer covering 0.14 to 1 Joule impact energy ranges as per IEC 60068-2-75 for enclosure impact testing.",
    specs: [
      { label: "Standard", value: "IEC 60068-2-75" },
      { label: "Impact energies", value: "0.14 J / 0.2 J / 0.35 J / 0.5 J / 0.7 J / 1.0 J" },
      { label: "Used in", value: "IEC 61010-1 cl. 8.2.2" },
    ],
    dimensions: [
      {
        parameter: "Body length",
        value: "217 mm",
        tolerance: "±2 mm",
      },
      {
        parameter: "Body diameter",
        value: "50 mm",
        tolerance: "±0.5 mm",
      },
      {
        parameter: "Hammer head radius",
        value: "10 mm",
        tolerance: "As per standard",
      },
    ],
    materials: [
      {
        part: "Striking element (hammer head, shaft and cocking knob)",
        material: "Polyamide, 85 to 100 HRR (ISO 2039-2)",
      },
      {
        part: "Body",
        material: "Rigid housing with striking-element guide and release mechanism",
      },
    ],
    testConditions: [
      { parameter: "Impact energy tolerance", value: "±10% (Table 1)" },
      { parameter: "Striking element mass", value: "250 g (200 g historic) (cl. 6.1)" },
      { parameter: "Number of impacts", value: "3 per location unless otherwise specified" },
      { parameter: "Release force", value: "Not exceeding 10 N" },
      { parameter: "Energy release point", value: "Approximately 1 mm before the impact plane" },
      { parameter: "Free travel after impact plane", value: "8 mm to 12 mm" },
      { parameter: "Mounting", value: "Rigid plane support; displacement not exceeding 0.1 mm when struck" },
      { parameter: "Impact direction", value: "Perpendicular to the tested surface unless otherwise specified" },
      { parameter: "Gravity correction", value: "ΔE = 10 × m × d × sin α when used other than horizontally" },
    ],
    keyFeatures: [
      {
        title: "Universal Energy Range",
        text: "Single adjustable instrument covering 0.14 J to 1 J, replacing several fixed-energy hammers and matching the impact levels required by most appliance and IT standards.",
      },
      {
        title: "IEC 60068-2-75 Compliant",
        text: "Delivers strikes within the tolerances defined in IEC 60068-2-75 so test reports are accepted internationally.",
      },
      {
        title: "Adjustable Setting",
        text: "Energy is selected on the instrument, letting the lab move quickly between enclosure classes without swapping tools.",
      },
    ],
    whatItDoes: [
      {
        title: "Enclosure Impact Testing",
        text: "Applies a controlled spring-driven impact to every vulnerable surface of the enclosure to verify mechanical integrity under foreseeable mishandling.",
      },
      {
        title: "Pass / Fail",
        text: "A pass requires no rupture, no exposed hazardous parts and no impaired safety functions after impact; any breach of these conditions is a failure requiring a stronger enclosure.",
      },
    ],
  },

  // IP TEST APPARATUS
  {
    slug: "rain-test-chamber-ip-x1-x2-as-per-iec-60529",
    name: "Rain Test Chamber (IP X1/X2) as per IEC 60529",
    price: 30000,
    categorySlug: "ip-test-apparatus",
    description:
      "Rain test chamber for IP X1 and IP X2 dripping water testing as per IEC 60529, manufactured by Standard Test Equipment.",
    specs: [
      { label: "Standard", value: "IEC 60529 cl. 14.2.1 and 14.2.2" },
      { label: "IPX1 drip rate", value: "1 mm/min" },
      { label: "IPX2 drip rate", value: "3 mm/min" },
      { label: "IPX2 tilt", value: "15 deg from vertical" },
      { label: "Chamber size", value: "Made to sample size; stated on request" },
    ],
    dimensions: [
      { parameter: "Drip hole diameter", value: "0.4 mm", tolerance: "As per standard" },
      { parameter: "Drip hole spacing", value: "20 × 20 mm", tolerance: "As per standard" },
      { parameter: "IPX2 tilting angle", value: "15°", tolerance: "As per standard" },
    ],
    keyFeatures: [
      {
        title: "IP X1 / IP X2 Drip Testing",
        text: "Simulates vertically falling and tilted dripping water — the first two water-ingress degrees of IEC 60529 — with controlled drop rate and drip tray.",
      },
      {
        title: "Tiltable Specimen Mounting",
        text: "Supports the 15 degree tilt required for the IPX2 test so the enclosure receives drips at the angle specified by IEC 60529 cl. 14.2.2.",
      },
      {
        title: "Standard-Compliant Flow",
        text: "Delivers the drip rates defined in IEC 60529 Table 5, ensuring the severity of the exposure matches the rating being tested.",
      },
    ],
    whatItDoes: [
      {
        title: "Drip Water Ingress Test",
        text: "Exposes the enclosure to vertically falling (IP X1) and tilted (IP X2) dripping water to verify protection against rain-like conditions.",
      },
      {
        title: "Pass / Fail",
        text: "After the timed exposure the enclosure must show no water ingress that would impair safety or function; any internal moisture beyond the permitted traces is a fail.",
      },
    ],
  },
  {
    slug: "sand-and-dust-chamber-as-per-iec-60529",
    name: "Sand and Dust Chamber as per IEC 60529",
    price: 30000,
    categorySlug: "ip-test-apparatus",
    description:
      "Sand and dust chamber for IP 5X and 6X dust protection testing as per IEC 60529 with structured design for reliable results.",
    specs: [
      { label: "Standard", value: "IEC 60529 cl. 13.4" },
      { label: "Tests", value: "IP5X and IP6X dust testing" },
      { label: "Dust concentration", value: "2 kg/m3 talc" },
      { label: "Sieve", value: "75 um" },
      { label: "Inner volume", value: "On request" },
    ],
    dimensions: [
      {
        parameter: "Reference sieve opening",
        value: "75 µm",
        tolerance: "IEC 60529 reference",
      },
      {
        parameter: "Reference sieve wire diameter",
        value: "50 µm",
        tolerance: "IEC 60529 reference",
      },
      {
        parameter: "Internal chamber dimensions",
        value: "Model-specific",
        tolerance: "On request",
      },
      {
        parameter: "Specimen platform dimensions",
        value: "Model-specific",
        tolerance: "On request",
      },
    ],
    materials: [
      { part: "Chamber body", material: "Stainless steel" },
      { part: "Viewing window", material: "Toughened glass" },
      { part: "Door sealing", material: "Rubber gasket" },
      { part: "Specimen platform", material: "Stainless steel" },
      { part: "Surface finish", material: "Corrosion-resistant finish" },
    ],
    testConditions: [
      { parameter: "Test duration", value: "8 h" },
      { parameter: "Pressure differential", value: "Up to 2 kPa (partial vacuum)" },
      { parameter: "Dust circulation", value: "Continuous during test" },
    ],
    keyFeatures: [
      {
        title: "IP 5X / IP 6X Dust Testing",
        text: "Built for the two dust-ingress degrees of IEC 60529 — dust-protected (5X) and dust-tight (6X) — using talcum powder as the ingress medium.",
      },
      {
        title: "Partial Vacuum Method",
        text: "Supports the negative-pressure (partial vacuum) cycling the standard requires, drawing airborne dust into any enclosure leak paths.",
      },
      {
        title: "Structured, Reliable Design",
        text: "Controlled dust suspension and defined exposure time deliver repeatable severity, so dust-ingress results are consistent between runs.",
      },
    ],
    whatItDoes: [
      {
        title: "Dust Ingress Test",
        text: "Circulates fine airborne dust around the enclosure under specified conditions, with internal partial vacuum, to challenge every seal, gasket and vent.",
      },
      {
        title: "Pass / Fail",
        text: "On opening, the interior must be free of dust beyond the permitted trace for IP 5X, and entirely free of dust for IP 6X; deposits inside beyond that mean the seal failed.",
      },
    ],
  },
  {
    slug: "stainless-steel-ipx7-ipx8-immersion-water-tank-as-per-iec-60529",
    name: "Stainless Steel IPX7/IPX8 Immersion Water Tank as per IEC 60529",
    price: 275000,
    categorySlug: "ip-test-apparatus",
    description:
      "Stainless steel immersion water tank for IPX7 and IPX8 water ingress testing as per IEC 60529.",
    specs: [
      { label: "Standard", value: "IEC 60529 cl. 14.2.7" },
      { label: "Diameter", value: "600 mm (approx.)" },
      { label: "IPX7 immersion", value: "1 m over the lowest point and at least 0.15 m over the top of the sample" },
      { label: "Largest sample", value: "Up to the 600 mm tank opening" },
    ],
    dimensions: [
      {
        parameter: "Tank wall thickness",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Access opening diameter",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Specimen holder dimensions",
        value: "Model-specific",
        tolerance: "As per standard",
      },
    ],
    materials: [
      { part: "Tank body", material: "Stainless steel" },
      { part: "Specimen holder", material: "Stainless steel" },
      { part: "Base frame", material: "Stainless steel" },
      { part: "Surface finish", material: "Corrosion-resistant finish" },
    ],
    testConditions: [
      { parameter: "IPX7 duration", value: "30 min" },
      { parameter: "IPX8 immersion depth", value: "By agreement; more severe than IPX7" },
      { parameter: "IPX8 duration", value: "As specified by the manufacturer" },
      { parameter: "Water supply", value: "Clean fresh water" },
    ],
    keyFeatures: [
      {
        title: "IP X7 / IP X8 Immersion",
        text: "Purpose-built tank for the immersion degrees of IEC 60529 — temporary immersion (X7) and continuous immersion at depth (X8).",
      },
      {
        title: "Stainless Steel Build",
        text: "SS construction resists corrosion from continuous water contact and maintains a clean, contaminant-free test bath over years of use.",
      },
      {
        title: "Sized for Enclosure Testing",
        text: "Approximately 600 mm working dimension accommodates typical enclosures, sensors and outdoor equipment for full submersion.",
      },
    ],
    whatItDoes: [
      {
        title: "Water Immersion Test",
        text: "Submerges the enclosure to the depth and duration defined for IP X7 or X8, forcing water against every seam, gland and connector under hydrostatic pressure.",
      },
      {
        title: "Pass / Fail",
        text: "After removal and wipe-down, no water may be found inside beyond the permitted trace, and the unit must operate normally; any ingress is a fail and the sealing must be improved.",
      },
    ],
  },
  {
    slug: "turn-table-for-ip-testing-for-laboratory",
    name: "Turntable for IP Testing as per IEC 60529",
    price: 135000,
    categorySlug: "ip-test-apparatus",
    description:
      "Stainless steel turn table for laboratory IP testing with 30 kg load capacity, used where IEC 60529 requires a rotating specimen table.",
    standard: "IEC 60529",
    specs: [
      { label: "Load capacity", value: "30 kg" },
      { label: "Table diameter", value: "On request" },
      { label: "Tilt angle", value: "15°" },
    ],
    materials: [
      { part: "Platform material", material: "Stainless steel" },
      {
        part: "Supporting frame",
        material: "Stainless steel or powder-coated mild steel",
      },
      { part: "Surface finish", material: "Smooth, corrosion-resistant finish" },
      { part: "Drive mechanism", material: "Motorized rotary mechanism" },
      { part: "Construction", material: "Suitable for wet testing environments" },
    ],
    testConditions: [
      { parameter: "IPX1 rotational speed", value: "1 RPM" },
      {
        parameter: "IPX9 rotational speed",
        value: "5 ± 1 RPM (small enclosures)",
      },
      { parameter: "IPX1 specimen eccentricity", value: "Approx. 100 mm" },
      {
        parameter: "IPX5/IPX6 rotational speed",
        value: "Not specified by IEC 60529",
      },
      { parameter: "Rotation", value: "Continuous 360° rotation" },
      { parameter: "Power supply", value: "As per motor specifications" },
    ],
    dimensions: [
      {
        parameter: "Platform diameter",
        value: "600 mm (original STE catalogue)",
        tolerance: "On request",
      },
      {
        parameter: "Platform height adjustment range",
        value: "Model-specific",
        tolerance: "On request",
      },
      {
        parameter: "Platform thickness",
        value: "On request",
        tolerance: "As per standard",
      },
    ],
    keyFeatures: [
      {
        title: "Rotating Specimen Platform",
        text: "Turns the enclosure under test during IEC 60529 ingress tests without the operator repositioning the sample by hand.",
      },
      {
        title: "30 kg Load Capacity",
        text: "Stainless steel table rated to 30 kg, covering the majority of enclosures, luminaires and consumer electronics tested for IP degrees.",
      },
      {
        title: "For Rotating IP Test Procedures",
        text: "Used where the applicable IEC 60529 test clause calls for a rotating specimen table.",
      },
    ],
    whatItDoes: [
      {
        title: "Controlled Rotation",
        text: "Rotates the specimen at the rate specified by the applicable IEC 60529 clause so test exposure is repeatable.",
      },
      {
        title: "Supports Ingress Assessment",
        text: "The enclosure is assessed against the standard's ingress criteria for the degree claimed; the turntable supports the exposure procedure.",
      },
    ],
  },

  // LABORATORY TEST APPARATUS
  {
    slug: "ball-pressure-test-apparatus",
    name: "Ball Pressure Test Apparatus",
    price: 22000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Ball pressure test apparatus made of stainless steel for verification of heat resistance of materials as per IEC 60695-10-2.",
    specs: [
      { label: "Standard", value: "IEC 60695-10-2:2014, Clauses 5, 8 and 9" },
      { label: "Used in", value: "IEC 61010-1 cl. 10.5.3" },
      { label: "Ball diameter", value: "5 mm" },
    ],
    dimensions: [
      {
        parameter: "Specimen support diameter",
        value: "50 mm",
        tolerance: "On request",
      },
      {
        parameter: "Specimen support height",
        value: "100 mm",
        tolerance: "On request",
      },
    ],
    materials: [
      { part: "Ball material", material: "Hardened bearing-grade steel as per ISO 3290-1" },
      { part: "Loading assembly", material: "Stainless steel construction (recommended)" },
      { part: "Ball surface finish", material: "Smooth, precision-finished spherical surface" },
      { part: "Specimen support", material: "Rigid, heat-resistant metallic support" },
      { part: "Support surface finish", material: "Smooth and flat" },
    ],
    testConditions: [
      { parameter: "Applied force", value: "20 ± 0.2 N" },
      {
        parameter: "Test temperature",
        value: "As per applicable product standard; typically 75°C or 125°C minimum",
      },
      { parameter: "Test duration", value: "60 minutes (+2/−0 min)" },
      { parameter: "Cooling water temperature", value: "20 ± 5°C" },
      { parameter: "Cooling duration", value: "6 ± 2 minutes" },
      { parameter: "Maximum permissible indentation", value: "2 mm" },
      { parameter: "Heating arrangement", value: "External temperature-controlled oven" },
    ],
    latest: true,
    keyFeatures: [
      {
        title: "IEC 60695 Ball Pressure Test",
        text: "Implements the ball pressure test of IEC 60695-10-2, checking that non-metallic materials used in enclosures soften too little under elevated temperature.",
      },
      {
        title: "Stainless Steel Construction",
        text: "SS ball and fixture resist oxidation and maintain accurate contact geometry through repeated heating cycles in the test oven.",
      },
      {
        title: "Analog Indication",
        text: "Analog display for straightforward monitoring, supplied boxed for laboratory use.",
      },
    ],
    whatItDoes: [
      {
        title: "Heat Resistance Verification",
        text: "A heated steel ball is pressed into a specimen of the enclosure material inside an oven; the diameter of the resulting indentation indicates how much the material softened at the test temperature.",
      },
      {
        title: "Pass / Fail",
        text: "The indentation must not exceed 2.0 mm after the specified time and temperature; a larger mark means the material softens too much and is unsuitable for that part of the enclosure.",
      },
    ],
  },
  {
    slug: "dielectric-strength-tester-as-per-iec-62368",
    name: "Dielectric Strength Tester Fixture to IEC 62368-1",
    price: 30000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Dielectric strength test fixture made by Standard Test Equipment for electric strength tests referenced by IEC 62368-1. It holds the specimen under a 5 mm metal pole electrode loaded by a 100 g weight, for test voltages up to 12 kV (below 2000 m altitude), and is used together with a high-voltage tester. Share your test clause and we will confirm suitability.",
    standard: "IEC 62368-1:2023, Clause 5.4.9, Figure 29",
    specs: [
      { label: "Application", value: "Laboratory dielectric strength testing" },
      { label: "Electrode diameter", value: "5 +/- 0.1 mm" },
      { label: "Measurement range", value: "20 mm" },
      { label: "Maximum test voltage", value: "up to 12 kV below 2000 m altitude" },
      { label: "Creepage distance", value: "> 35 mm" },
    ],
    materials: [
      { part: "Electrode material", material: "Stainless steel" },
      { part: "Supporting frame", material: "Rigid metallic construction" },
      { part: "Base material", material: "Electrical-grade insulating material" },
      {
        part: "Electrode surface finish",
        material: "Smooth, polished and burr-free",
      },
      { part: "Electrode edge radius", material: "0.5 mm" },
      { part: "Electrode movement", material: "Vertically movable upper electrode" },
    ],
    testConditions: [
      { parameter: "Upper metal pin mass", value: "100 ± 5 g" },
      {
        parameter: "Test voltage",
        value:
          "According to insulation type and applicable voltage requirements of IEC 62368-1",
      },
      {
        parameter: "Test voltage frequency",
        value: "50/60 Hz AC or DC test voltage",
      },
      { parameter: "Type test duration", value: "60 seconds" },
      {
        parameter: "Routine test duration",
        value: "1–4 seconds, where required",
      },
      { parameter: "Acceptance criterion", value: "No insulation breakdown" },
      {
        parameter: "Scope of supply",
        value:
          "Test fixture with electrodes, insulating base and voltage connection terminals",
      },
    ],
    dimensions: [
      {
        parameter: "Electrode length",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Base plate dimensions",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Overall fixture height",
        value: "On request",
        tolerance: "As per standard",
      },
    ],
    latest: true,
    keyFeatures: [
      {
        title: "Rated for High Test Voltages",
        text: "Insulated construction rated for test voltages up to 12 kV below 2000 m altitude, with creepage distances over 35 mm.",
      },
      {
        title: "Defined Electrode and Load",
        text: "5 mm metal pole electrode with a 100 g weight, so every specimen is tested with the same contact geometry and pressure.",
      },
      {
        title: "Specimen Range",
        text: "Maximum measuring range of 20 mm, on a rigid insulating base for laboratory use.",
      },
    ],
    whatItDoes: [
      {
        title: "Insulation Withstand Test",
        text: "The specimen is placed under the electrode and the test voltage from a separate high-voltage tester is applied through the fixture to stress the insulation.",
      },
      {
        title: "Pass / Fail",
        text: "The insulation passes if no breakdown occurs at the test voltage for the specified time; a breakdown means the insulation is inadequate.",
      },
    ],
  },
  {
    slug: "salt-spray-test-chamber",
    name: "Salt Spray Test Chamber",
    price: 30000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Neutral salt spray corrosion test chamber available in 600 x 450 x 400 mm and 900 x 600 x 500 mm inner sizes, built for neutral salt spray (NSS) testing to ISO 9227 / ASTM B117.",
    specs: [
      { label: "Standard", value: "ISO 9227 / ASTM B117 (NSS)" },
      { label: "Inner box sizes", value: "600 x 450 x 400 mm / 900 x 600 x 500 mm" },
      { label: "Chamber temperature", value: "35 deg C" },
      { label: "Salt solution", value: "5% NaCl" },
      { label: "Test", value: "Neutral salt spray (NSS)" },
    ],
    dimensions: [
      {
        parameter: "Collection funnel diameter",
        value: "100 mm",
        tolerance: "ISO 9227 reference",
      },
      {
        parameter: "Collection surface area",
        value: "Approximately 80 cm²",
        tolerance: "Approximate",
      },
      {
        parameter: "Specimen mounting angle",
        value: "20°",
        tolerance: "±5° from vertical",
      },
    ],
    latest: true,
    keyFeatures: [
      {
        title: "Neutral Salt Spray (NSS)",
        text: "Runs neutral salt fog corrosion testing, atomising a saline solution into a uniform fog that settles on all exposed specimen surfaces.",
      },
      {
        title: "Multiple Chamber Sizes",
        text: "Inner box options from 600 x 450 x 400 mm up to 900 x 600 x 500 mm, letting the lab choose capacity for small components or larger assemblies.",
      },
      {
        title: "Continuous Fog Exposure",
        text: "Maintains the defined fog density and chamber temperature for the hours or days a corrosion rating requires, unattended.",
      },
    ],
    whatItDoes: [
      {
        title: "Corrosion Resistance Testing",
        text: "Exposes coatings, platings and finished parts to continuous salt fog to accelerate corrosion, ranking how long a finish protects the underlying material.",
      },
      {
        title: "Pass / Fail",
        text: "Specimens are assessed for red rust, blistering or base-metal corrosion after the specified exposure hours; appearance beyond the acceptance criteria is a fail and the finish must be revised.",
      },
    ],
  },
  {
    slug: "water-jet-nozzle-ipx5-x6-fig-6",
    name: "Water Jet Nozzle IPX5 and IPX6, Fig-6 (both tips)",
    price: 37000,
    categorySlug: "ip-test-apparatus",
    description:
      "Water jet nozzle built to Figure 6 of IEC 60529 for IPX5 and IPX6 jet tests. The nozzle delivers the specified jet stream at the standard distance and flow rate to verify that water projected against the enclosure does not cause harmful ingress.",
    specs: [
      { label: "Standard", value: "IEC 60529, Clauses 14.2.5 and 14.2.6" },
      { label: "Tests", value: "IPX5 and IPX6" },
      { label: "Flow meter", value: "Optional accessory; available separately" },
    ],
    dimensions: [
      { parameter: "Internal chamber diameter", value: "23 mm", tolerance: "As per standard" },
      { parameter: "Inlet bore diameter", value: "16 mm", tolerance: "As per standard" },
      { parameter: "Outlet bore section length", value: "8 mm", tolerance: "As per standard" },
      { parameter: "Internal chamber length", value: "20 mm", tolerance: "As per standard" },
      { parameter: "Tapered transition length", value: "13 mm", tolerance: "As per standard" },
      { parameter: "Outlet flare length", value: "4 mm", tolerance: "As per standard" },
      { parameter: "Outlet flare angle", value: "60°", tolerance: "As per standard" },
      { parameter: "Inlet transition length", value: "5 mm", tolerance: "As per standard" },
    ],
    keyFeatures: [
      {
        title: "Standard Jet Geometry",
        text: "Nozzle bore and profile machined to Figure 6 of IEC 60529 so the jet matches the specified IPX5/IPX6 stream.",
      },
      {
        title: "IPX5 and IPX6 Testing",
        text: "Suitable for the 6.3 mm IPX5 jet and the 12.5 mm IPX6 jet when fitted with the matching nozzle tip.",
      },
      {
        title: "Optional Flow Meter",
        text: "An electronic flow meter can be supplied with the nozzle set when required, or ordered separately.",
      },
    ],
  },
  {
    slug: "flow-meter-iec-60529",
    name: "Electronic Flow Meter for Water Jet Nozzle IPX5/IPX6",
    price: 14000,
    categorySlug: "ip-test-apparatus",
    description:
      "Electronic flow meter for measuring water delivery during IEC 60529 IPX5/IPX6 water-jet tests. It is an optional accessory for the Water Jet Nozzle IPX5/IPX6 set and can also be quoted and sold individually when required.",
    specs: [
      { label: "Standard", value: "IEC 60529 IPX5/IPX6 water-jet tests" },
      { label: "Meter type", value: "Electronic, digital display" },
      { label: "IPX5 test flow reference", value: "12.5 L/min" },
      { label: "IPX6 test flow reference", value: "100 L/min" },
      { label: "Supply", value: "Optional with nozzle set or available individually" },
    ],
    dimensions: [
      {
        parameter: "Inlet connection size",
        value: "Model-specific",
        tolerance: "As per standard",
      },
      {
        parameter: "Outlet connection size",
        value: "Model-specific",
        tolerance: "As per standard",
      },
      {
        parameter: "Overall body length",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Body diameter",
        value: "On request",
        tolerance: "As per standard",
      },
    ],
    materials: [
      { part: "Meter body", material: "Stainless steel" },
      { part: "Seals", material: "Water-resistant sealing" },
      { part: "Display", material: "Digital LCD display" },
      { part: "Connections", material: "Threaded inline fittings" },
      { part: "Surface finish", material: "Corrosion-resistant finish" },
    ],
    testConditions: [
      { parameter: "Test medium", value: "Water" },
      { parameter: "Installation", value: "Inline in the supply line ahead of the nozzle" },
      { parameter: "Flow readout", value: "Continuous digital display during the test" },
      { parameter: "Flow measurement range", value: "As per meter specification" },
    ],
    keyFeatures: [
      {
        title: "Flow Measurement",
        text: "Monitors water flow supplied to the IPX5/IPX6 water-jet nozzle during a test.",
      },
      {
        title: "Inline Fitting",
        text: "Fitted in the supply line ahead of the nozzle so the flow can be read while the test runs.",
      },
      {
        title: "Available Separately",
        text: "Can be ordered as an optional nozzle accessory or supplied individually when a separate meter is needed.",
      },
    ],
    whatItDoes: [
      {
        title: "Setting the Flow Rate",
        text: "Displays the measured flow so the water delivery can be checked against the IPX5 or IPX6 test condition.",
      },
      {
        title: "Use with the Water Jet Nozzle",
        text: "Install the meter inline with the water supply to the nozzle; order it with the nozzle set or separately as required.",
      },
    ],
  },
  {
    slug: "dust-powder-per-kg-iec-60068-2-68",
    name: "Dust Powder (Per Kg)",
    price: 2200,
    categorySlug: "ip-test-apparatus",
    description:
      "Standard dust powder for sand and dust testing as per IEC 60068-2-68, supplied per kilogram. Used to charge dust test chambers for IP5X/IP6X and related ingress tests.",
    specs: [
      { label: "Standard", value: "IEC 60068-2-68" },
      { label: "Grade", value: "sieved talc dust for ingress testing" },
      { label: "Sieve", value: "75 um" },
      { label: "Minimum order quantity", value: "1 kg" },
    ],
    dimensions: [
      {
        parameter: "Reference sieve opening",
        value: "75 µm",
        tolerance: "IEC 60529 reference",
      },
      {
        parameter: "Reference sieve wire diameter",
        value: "50 µm",
        tolerance: "IEC 60529 reference",
      },
    ],
    materials: [
      { part: "Dust medium", material: "Talcum powder" },
    ],
    testConditions: [
      { parameter: "Dust concentration", value: "2 kg/m³ for IP5X/IP6X tests" },
      { parameter: "Test duration", value: "As specified by the applicable test standard" },
    ],
    keyFeatures: [
      {
        title: "Supplied per Kilogram",
        text: "Test dust sold by the kilogram so the chamber can be charged with the quantity your test needs.",
      },
      {
        title: "For Dust Chambers",
        text: "Used in sand and dust chambers for IP5X / IP6X ingress tests and IEC 60068-2-68 dust tests.",
      },
    ],
    whatItDoes: [
      {
        title: "Charging the Chamber",
        text: "The powder is loaded into the dust chamber and kept in suspension around the specimen during the test.",
      },
      {
        title: "Check the Grade",
        text: "Different standards call for different dusts (for example talcum powder in IEC 60529); tell us your test standard so we supply the right grade.",
      },
    ],
  },
  {
    slug: "ip-x3-x4-spray-nozzle-iec-60529",
    name: "IP X3/X4 Spray Nozzle",
    price: 32000,
    categorySlug: "ip-test-apparatus",
    description:
      "Spray nozzle for IPX3 and IPX4 water spray testing as per IEC 60529, producing the specified spray pattern for enclosure ingress verification.",
    specs: [
      { label: "Standard", value: "IEC 60529" },
      { label: "Tests", value: "IPX3 and IPX4" },
      { label: "Flow rate", value: "10 L/min" },
      { label: "Spray pattern", value: "oscillating sector per IEC 60529 Fig. 5" },
    ],
    dimensions: [
      { parameter: "Outer head diameter", value: "102 mm", tolerance: "As per standard" },
      { parameter: "Inner head diameter", value: "100 mm", tolerance: "As per standard" },
      { parameter: "Spray hole diameter", value: "0.5 mm", tolerance: "As per standard" },
      { parameter: "Connection tube diameter", value: "15 mm", tolerance: "As per standard" },
      { parameter: "Shield angle", value: "30°", tolerance: "As per standard" },
      { parameter: "Angular hole spacing", value: "6° 30′", tolerance: "As per standard" },
    ],
    materials: [
      { part: "Nozzle head", material: "Stainless steel" },
      { part: "Spray plate", material: "Stainless steel" },
      { part: "Connection tube", material: "Stainless steel" },
      { part: "Surface finish", material: "Corrosion-resistant finish" },
      { part: "Spray holes", material: "Precision-machined spray holes" },
    ],
    testConditions: [
      { parameter: "Test duration", value: "1 min/m², minimum 5 min" },
      { parameter: "Water supply", value: "Fresh water" },
      { parameter: "Testing direction", value: "All practicable directions" },
    ],
    keyFeatures: [
      {
        title: "IPX3 and IPX4 Spraying",
        text: "Spray nozzle for the water spraying (IPX3) and splashing (IPX4) tests of IEC 60529.",
      },
      {
        title: "Defined Spray Pattern",
        text: "Produces the spray pattern of the standard so results can be compared between laboratories.",
      },
    ],
    whatItDoes: [
      {
        title: "Spray Test",
        text: "Water is sprayed onto the enclosure from the angles required for IPX3 or IPX4 for the specified time.",
      },
      {
        title: "Pass / Fail",
        text: "The enclosure is then inspected; water that has entered in harmful quantity or reached live parts is a fail.",
      },
    ],
  },
  {
    slug: "spillage-tester-as-per-iec-60335-1",
    name: "Spillage Tester as per IEC 60335-1 cl. 15.2",
    price: 35000,
    categorySlug: "ip-test-apparatus",
    description:
      "Spillage tester for IEC 60335-1 cl. 15.2, used to apply the specified liquid spillage over appliances to verify that liquid does not reach live parts or cause a hazard.",
    specs: [
      { label: "Standard", value: "IEC 60335-1 cl. 15.2" },
      { label: "Serves", value: "applicable IEC 60335-2 Part 2 standards" },
      { label: "Pour quantity", value: "as specified in IEC 60335-1 cl. 15.2" },
    ],
    dimensions: [
      {
        parameter: "Container internal dimensions",
        value: "Model-specific",
        tolerance: "As per standard",
      },
      {
        parameter: "Outlet opening diameter",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Overall apparatus height",
        value: "On request",
        tolerance: "As per standard",
      },
    ],
    keyFeatures: [
      {
        title: "Spillage Test Apparatus",
        text: "Apparatus for the spillage test of IEC 60335-1 clause 15.2 and the relevant Part 2 standard.",
      },
      {
        title: "Controlled Pouring",
        text: "Lets the operator pour the specified quantity of liquid onto the appliance in a repeatable way.",
      },
    ],
    whatItDoes: [
      {
        title: "Spillage Test",
        text: "Liquid is poured over the appliance where spillage is likely in normal use, as the standard describes.",
      },
      {
        title: "Pass / Fail",
        text: "The appliance must then pass the electric strength test and show no reduction of clearances or creepage distances caused by the liquid.",
      },
    ],
  },
  {
    slug: "test-probe-b-test-finger-fig-2-with-measuring-unit",
    name: "Test Probe B (Test Finger) as per IEC 61032 Fig. 2 with Measuring Unit",
    price: 30000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe B (test finger) of Figure 2 of IEC 61032 supplied with a measuring unit. The jointed finger verifies protection against access to hazardous parts, while the measuring unit allows the applied force and access condition to be assessed during the test.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "Test Probe B" },
      { label: "Accessory", value: "Measuring unit" },
    ],
    keyFeatures: [
      {
        title: "Jointed Test Finger",
        text: "Test Probe B of Figure 2 of IEC 61032 — the jointed test finger used for access to hazardous parts and for IP2X.",
      },
      {
        title: "With Measuring Unit",
        text: "Supplied with a force-measuring unit; IEC 61010-1 clause 7.1 covers the means of measuring force.",
      },
      {
        title: "Figure 2 Finger Dimensions",
        text: "The finger is 12 mm in diameter and 80 mm long from the 50 mm stop face.",
      },
      {
        title: "Articulated Joint Movement",
        text: "Both joints move in the same plane and direction through 90 deg (0 / +10 deg); the tip radii are R2 mm and R4 mm.",
      },
    ],
    whatItDoes: [
      {
        title: "Access Test",
        text: "The finger is pushed into openings with the specified force and bent through its joints to check that hazardous parts cannot be touched.",
      },
      {
        title: "Pass / Fail",
        text: "If the finger touches a hazardous live or moving part, the enclosure fails and the opening or guard must be redesigned.",
      },
    ],
  },
  {
    slug: "test-probe-1-sphere-50mm-fig-5",
    name: "Test Probe 1 (Sphere 50 mm) as per IEC 61032 Fig. 5",
    price: 7000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 1 is the 50 mm rigid sphere of Figure 5 of IEC 61032. It is the test object for protection of equipment against ingress of solid foreign objects of 50 mm diameter and greater (first IP code digit 1 of IEC 60529). It is not the same as Test Probe A, which checks access to hazardous parts by the back of a hand.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "Test Probe 1" },
    ],
    keyFeatures: [
      {
        title: "50 mm Rigid Sphere",
        text: "Test Probe 1 of Figure 5 of IEC 61032 — a rigid 50 mm sphere.",
      },
      {
        title: "Solid Foreign Objects",
        text: "Used for protection of equipment against solid foreign objects of 50 mm and greater (IP code first digit 1).",
      },
      {
        title: "IEC 61032 Figure 5",
        text: "A handle-less test sphere used in the test configuration specified for Probe 1; distinct from Test Probe A.",
      },
    ],
    whatItDoes: [
      {
        title: "Ingress Test",
        text: "The sphere is pressed against openings of the enclosure with the force given in IEC 60529.",
      },
      {
        title: "Pass / Fail",
        text: "The enclosure passes if the full diameter of the sphere does not pass through any opening.",
      },
    ],
  },
  {
    slug: "test-probe-2-sphere-12-5-mm-fig-6",
    name: "Test Probe 2 (Sphere 12.5 mm) as per IEC 61032 Fig. 6",
    price: 7000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Handle-less rigid 12.5 mm sphere object probe of IEC 61032 Figure 6. It verifies protection of equipment against ingress of solid foreign objects 12.5 mm in diameter or greater; it is not an access probe for persons.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "Test Probe 2" },
    ],
    keyFeatures: [
      {
        title: "12.5 mm Test Sphere",
        text: "Handle-less rigid sphere made to IEC 61032 Figure 6 dimensions for solid-object ingress testing.",
      },
      {
        title: "Specified Test Force",
        text: "The IEC 61032 Table 1 force for Test Probe 2 is 30 N; apply it only where the relevant product test procedure requires it.",
      },
    ],
    whatItDoes: [
      {
        title: "Ingress Test",
        text: "Checks whether solid foreign objects 12.5 mm in diameter or greater can enter equipment through enclosure openings.",
      },
      {
        title: "Pass / Fail",
        text: "Assess access to hazardous parts using the applicable product standard's test procedure and acceptance criteria.",
      },
    ],
  },
  {
    slug: "test-hook-fig-7-as-per-iec-60601",
    name: "Test Hook, IEC 60601-1 Figure 7, 8 mm Width and 1 mm Thickness",
    price: 4000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Hook built to Figure 7 of IEC 60601-1, with an overall length of 180 mm, width of 8 mm and thickness of 1 mm. It is used to check whether an opening or guard permits a rigid hook-shaped object to reach or withdraw hazardous parts.",
    specs: [
      { label: "Standard", value: "IEC 60601-1" },
      { label: "Shape", value: "Rigid hook-shaped test probe" },
    ],
    keyFeatures: [
      {
        title: "Hook-Shaped Probe",
        text: "Rigid test hook made to the dimensions shown in Figure 7 of IEC 60601-1: 180 mm overall length, 8 mm width and 1 mm thickness.",
      },
      {
        title: "IEC 60601-1 Application",
        text: "Used in the accessibility and mechanical hazard checks specified by the applicable IEC 60601-1 clause.",
      },
      {
        title: "Hazard-Access Check",
        text: "The hook is inserted and manipulated as required to determine whether openings, guards or enclosures allow hazardous parts to be reached.",
      },
    ],
    whatItDoes: [
      {
        title: "Access Test",
        text: "The test hook is applied to openings and moving or removable parts to check whether a hook-shaped object can reach hazardous live or moving components.",
      },
      {
        title: "Pass / Fail",
        text: "If the hook reaches a hazardous part or can withdraw it as defined by the applicable clause, the product fails the access requirement and the enclosure or guard must be redesigned.",
      },
    ],
  },
  {
    slug: "wedge-probe-fig-ee-1-as-per-iec-60950-1",
    name: "Wedge Probe (Fig. EE.1) as per IEC 60950-1 / IS 13252 (Part 1)",
    price: 15000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Wedge probe built to Figure EE.1 of IEC 60950-1 (Indian equivalent IS 13252 Part 1), used to check that openings in IT equipment such as paper shredders do not give access to hazardous parts. IEC 60950-1 has since been replaced by IEC 62368-1; contact us to confirm the probe required by your test specification.",
    specs: [
      { label: "Standard", value: "IEC 60950-1 / IS 13252 (Part 1)" },
      { label: "Figure", value: "EE.1" },
      { label: "Dimensions", value: "As per Figure EE.1 of IEC 60950-1" },
    ],
    dimensions: [
      {
        parameter: "Figure-specific dimensions",
        value: "As per Figure EE.1 of IEC 60950-1",
        tolerance: "On request",
      },
    ],
    keyFeatures: [
      {
        title: "Figure EE.1 Wedge",
        text: "Wedge probe made to Figure EE.1 of IEC 60950-1 (IS 13252 Part 1).",
      },
      {
        title: "Shredder Openings",
        text: "Used on the feed openings of paper shredders and similar equipment.",
      },
    ],
    whatItDoes: [
      {
        title: "Access Test",
        text: "The wedge is pushed into the opening to check that it cannot reach the hazardous moving parts inside.",
      },
      {
        title: "Current Standard",
        text: "IEC 60950-1 has been replaced by IEC 62368-1; confirm which probe your test specification requires.",
      },
    ],
  },
  {
    slug: "test-probe-18-small-finger-probe-dia-8-6mm",
    name: "Test Probe 18 (Small Finger Probe, 8.6 mm) as per IEC 61032 Fig. 12",
    price: 16000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 18 of Figure 12 of IEC 61032 is an 8.6 mm small-finger probe for assessing protection against access by children over 36 months and under 14 years.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "Test Probe 18" },
    ],
    keyFeatures: [
      {
        title: "8.6 mm Small Finger",
        text: "Test Probe 18 of Figure 12 of IEC 61032, an 8.6 mm diameter small finger probe.",
      },
      {
        title: "Children 36 Months to 14 Years",
        text: "Represents a child over 36 months and under 14 years.",
      },
    ],
    whatItDoes: [
      {
        title: "Handle Extension",
        text: "Apply the probe with or without its handle extension, whichever condition is more onerous.",
      },
      {
        title: "Access Test",
        text: "Used where a product standard requires protection against access by children's fingers, for example on household appliances.",
      },
      {
        title: "Pass / Fail",
        text: "If the probe touches a hazardous part through an opening, the product fails the access test.",
      },
    ],
  },
  {
    slug: "test-probe-19-small-finger-probe-dia-5-6mm",
    name: "Test Probe 19 (Small Finger Probe, 5.6 mm) as per IEC 61032 Fig. 13",
    price: 18000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Test Probe 19 of Figure 13 of IEC 61032 is a 5.6 mm small-finger probe for assessing protection against access by children 36 months or under.",
    specs: [
      { label: "Standard", value: "IEC 61032" },
      { label: "Probe Number", value: "Test Probe 19" },
    ],
    keyFeatures: [
      {
        title: "5.6 mm Small Finger",
        text: "Test Probe 19 of Figure 13 of IEC 61032, a 5.6 mm diameter small finger probe.",
      },
      {
        title: "Children Under 36 Months",
        text: "Represents a child 36 months or under.",
      },
    ],
    whatItDoes: [
      {
        title: "Handle Extension",
        text: "Apply the probe with or without its handle extension, whichever condition is more onerous.",
      },
      {
        title: "Access Test",
        text: "Used where a product standard requires protection against access by very young children's fingers.",
      },
      {
        title: "Pass / Fail",
        text: "If the probe touches a hazardous part through an opening, the product fails the access test.",
      },
    ],
  },
  {
    slug: "b22-not-go-gauge-finished-lamps-iec-60061-3",
    name: "B22 Not-Go Gauge for Finished Lamps as per IEC 60061-3",
    price: 15000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "B22 not-go gauge for checking the maximum dimensions of B22d caps on finished lamps as specified in IEC 60061-3. The gauge is used to verify that the completed lamp cap does not exceed the applicable limit dimensions.",
    specs: [
      { label: "Standard", value: "IEC 60061-3" },
      { label: "Lamp Cap", value: "B22d" },
      { label: "Gauge Type", value: "Not-Go Gauge" },
      { label: "Application", value: "Finished lamps" },
      { label: "Test Purpose", value: "Maximum dimension check" },
    ],
    keyFeatures: [
      {
        title: "B22 Not-Go Gauge",
        text: "Not-go gauge for B22d caps on finished lamps, manufactured to the applicable dimensions of the IEC 60061-3 gauge sheet.",
      },
      {
        title: "Limit Check",
        text: "Confirms that the finished lamp cap does not pass or exceed the maximum limit dimensions specified by the standard.",
      },
      {
        title: "Controlled Acceptance",
        text: "Suitable for routine dimensional verification in lamp-cap manufacturing and incoming inspection.",
      },
    ],
    whatItDoes: [
      {
        title: "Cap Dimension Check",
        text: "The gauge is offered to the B22d cap of a finished lamp in the manner required by the applicable IEC 60061-3 gauge sheet.",
      },
      {
        title: "Pass / Fail",
        text: "If the not-go gauge accepts the finished lamp cap, the cap is outside the permitted maximum limits and the lamp fails the dimensional check.",
      },
    ],
  },
  {
    slug: "b22-go-gauge-finished-lamps-iec-60061-3",
    name: "B22 Go Gauge for Finished Lamps as per IEC 60061-3",
    price: 15000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "B22 go gauge for checking the minimum dimensions of B22d caps on finished lamps as specified in IEC 60061-3. The gauge is used to verify that the completed lamp cap meets the applicable minimum limit dimensions.",
    specs: [
      { label: "Standard", value: "IEC 60061-3" },
      { label: "Lamp Cap", value: "B22d" },
      { label: "Gauge Type", value: "Go Gauge" },
      { label: "Application", value: "Finished lamps" },
      { label: "Test Purpose", value: "Minimum dimension check" },
    ],
    keyFeatures: [
      {
        title: "B22 Go Gauge",
        text: "Go gauge for B22d caps on finished lamps, manufactured to the applicable dimensions of the IEC 60061-3 gauge sheet.",
      },
      {
        title: "Limit Check",
        text: "Confirms that the finished lamp cap meets the minimum limit dimensions specified by the standard.",
      },
      {
        title: "Controlled Acceptance",
        text: "Suitable for routine dimensional verification in lamp-cap manufacturing and incoming inspection.",
      },
    ],
    whatItDoes: [
      {
        title: "Cap Dimension Check",
        text: "The gauge is offered to the B22d cap of a finished lamp in the manner required by the applicable IEC 60061-3 gauge sheet.",
      },
      {
        title: "Pass / Fail",
        text: "If the go gauge does not fully accept the finished lamp cap, the cap is outside the permitted minimum limits and the lamp fails the dimensional check.",
      },
    ],
    materials: [
      {
        part: "Material",
        material: "Hardened tool steel",
      },
      {
        part: "Surface Finish",
        material: "Precision-ground and polished",
      },
      {
        part: "Construction",
        material: "Solid metal construction",
      },
      {
        part: "Wear Resistance",
        material: "High wear resistance",
      },
      {
        part: "Surface Quality",
        material: "Smooth and burr-free gauging surfaces",
      },
      {
        part: "Dimensional Accuracy",
        material: "As per applicable IEC 60061-3 gauge drawing",
      },
    ],
    testConditions: [
      {
        parameter: "Test Type",
        value: "Dimensional and interchangeability verification",
      },
      {
        parameter: "Test Specimen",
        value: "Finished lamps with B22d caps",
      },
      {
        parameter: "Test Method",
        value: "Mechanical Go gauge inspection",
      },
      {
        parameter: "Operating Conditions",
        value: "Clean and dry laboratory environment",
      },
      {
        parameter: "Acceptance Criteria",
        value: "Lamp cap satisfies the insertion and positioning requirements specified in IEC 60061-3",
      },
    ],
  },
  {
    slug: "conduit-gauge-for-plastic-pipe-iec-61386-23",
    name: "Conduit Gauge for Flexible Plastic Conduit as per IEC 61386-23",
    price: 8000,
    categorySlug: "test-probes-and-test-pins",
    description:
      "Conduit gauge for flexible plastic conduit as per IEC 61386-23, used to verify conduit dimensions and fit during routine testing.",
    specs: [
      { label: "Standard", value: "IEC 61386-23" },
      { label: "Application", value: "Flexible plastic conduit" },
    ],
    dimensions: [
      {
        parameter: "Gauge diameter (D)",
        value: "80% of declared minimum conduit internal diameter",
        tolerance: "+0.05 / 0 mm",
      },
      {
        parameter: "Overall length",
        value: "2D",
        tolerance: "±0.2 mm",
      },
      {
        parameter: "Central cylindrical section length",
        value: "0.2D",
        tolerance: "±0.2 mm",
      },
      {
        parameter: "Tapered section length (each side)",
        value: "0.9D",
        tolerance: "±0.2 mm",
      },
      {
        parameter: "Taper angle",
        value: "15°",
        tolerance: "±5°",
      },
      {
        parameter: "Permissible wear",
        value: "0.01 mm",
        tolerance: "Maximum",
      },
    ],
    keyFeatures: [
      {
        title: "Plastic Conduit Gauge",
        text: "Gauge for checking the dimensions of plastic conduit to the IEC 61386 series.",
      },
      {
        title: "Rigid or Flexible",
        text: "Made to suit the conduit type and size you test — rigid (IEC 61386-21) or flexible (IEC 61386-23).",
      },
    ],
    whatItDoes: [
      {
        title: "Dimension Check",
        text: "Used to check conduit outside diameter and fit during type and routine testing.",
      },
      {
        title: "Pass / Fail",
        text: "Conduit that does not gauge correctly does not meet the dimensional requirement of the standard.",
      },
    ],
  },
  {
    slug: "weld-bend-jig",
    name: "Weld Bend Jig",
    price: 75000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Weld bend jig for bending welded test specimens to the specified angle and radius, used to assess weld integrity and ductility in the laboratory.",
    specs: [
      { label: "Application", value: "Weld bend testing" },
      { label: "Bend angle", value: "On request" },
      { label: "Former radius", value: "On request" },
      { label: "Specimen size", value: "On request" },
      { label: "Standard", value: "On request" },
    ],
    dimensions: [
      {
        parameter: "Support roller radius",
        value: "Minimum 20 mm",
        tolerance: "Applicable ISO 5173 roller arrangement",
      },
      {
        parameter: "Former diameter",
        value: "Specimen-specific",
        tolerance: "On request",
      },
      {
        parameter: "Support roller spacing",
        value: "Adjustable; specimen-specific",
        tolerance: "On request",
      },
      {
        parameter: "Base plate dimensions",
        value: "On request",
        tolerance: "As per standard",
      },
    ],
    keyFeatures: [
      {
        title: "Guided Bend Testing",
        text: "Jig for bending welded test specimens around a former to the specified angle.",
      },
      {
        title: "Use With Spindle and U Block",
        text: "Used with bending spindles and U blocks such as our 50 mm radius spindle and 25 mm U block.",
      },
    ],
    whatItDoes: [
      {
        title: "Weld Ductility Check",
        text: "The welded specimen is bent so the weld zone is stretched on the outside of the bend.",
      },
      {
        title: "Pass / Fail",
        text: "After bending, the outer surface is inspected for cracks or openings beyond the limits of the welding standard.",
      },
    ],
  },
  {
    slug: "spindle-of-50mm-radius-and-u-block-for-25mm",
    name: "Spindle of 50 mm Radius and U Block for 25 mm",
    price: 35000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Bending spindle of 50 mm radius supplied with a U block for 25 mm specimens, used as the tooling set for weld bend tests.",
    specs: [
      { label: "Spindle radius", value: "50 mm" },
      { label: "U block", value: "for 25 mm specimens" },
      { label: "Material", value: "On request" },
      { label: "Standard", value: "On request" },
    ],
    dimensions: [
      {
        parameter: "Spindle axial length",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "U-block opening width",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "U-block depth",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Base plate thickness",
        value: "On request",
        tolerance: "As per standard",
      },
    ],
    keyFeatures: [
      {
        title: "50 mm Radius Spindle",
        text: "Bending spindle with a 50 mm radius for guided bend tests.",
      },
      {
        title: "U Block for 25 mm",
        text: "Matching U block for 25 mm specimens, used with the weld bend jig.",
      },
    ],
    whatItDoes: [
      {
        title: "Bend Tooling",
        text: "The spindle presses the specimen into the U block so it bends around a defined radius.",
      },
      {
        title: "Consistent Results",
        text: "Using the specified radius keeps bend tests comparable from specimen to specimen.",
      },
    ],
  },
  {
    slug: "cone-tool-iec-60601-2-52",
    name: "Cone Tool as per IEC 60601-2-52 (Medical)",
    price: 12000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Conical test tool for evaluating patient-entrapment risks in openings and gaps on adult medical beds under IEC 60601-2-52. Use it at the prescribed bed locations and orientation for the applicable standard edition; see the key dimensions below and verify application and acceptance criteria against that edition.",
    specs: [
      { label: "Standard", value: "IEC 60601-2-52" },
      { label: "Equipment Under Test", value: "Adult medical beds" },
      { label: "Tool Geometry", value: "Conical entrapment test tool" },
      { label: "Typical Assessment Areas", value: "Bed-frame openings and gaps around rails and mattress interfaces" },
      { label: "Test Orientation and Load", value: "As specified by the applicable test clause and edition" },
      { label: "Dimensions and Acceptance Criteria", value: "See key dimensions below; verify application and acceptance criteria against the applicable standard edition" },
    ],
    dimensions: [
      {
        parameter: "Overall length",
        value: "228 mm",
        tolerance: "±1 mm",
      },
      {
        parameter: "Cylindrical section length",
        value: "115 mm",
        tolerance: "±1 mm",
      },
      {
        parameter: "Tapered section length",
        value: "113 mm",
        tolerance: "Nominal",
      },
      {
        parameter: "Larger end diameter",
        value: "120 mm",
        tolerance: "+0 / −0.5 mm",
      },
      {
        parameter: "Smaller end diameter",
        value: "60 mm",
        tolerance: "+0 / −0.5 mm",
      },
    ],
    keyFeatures: [
      {
        title: "Conical Test Geometry",
        text: "A tapered gauge for assessing specified openings and gaps on adult medical beds.",
      },
      {
        title: "Patient-Entrapment Assessment",
        text: "Helps evaluate openings around bed rails, mattress interfaces and bed structures that may present an entrapment hazard.",
      },
      {
        title: "Edition-Specific Testing",
        text: "Use the dimensions, application points and acceptance criteria from the applicable IEC 60601-2-52 edition and test clause.",
      },
    ],
    whatItDoes: [
      {
        title: "Typical Use",
        text: "Apply the cone at the specified openings and gaps around the mattress, side rails and other bed structures to assess entrapment risk.",
      },
      {
        title: "Pass / Fail",
        text: "Evaluate the result using the test location, orientation and acceptance criteria in the applicable standard clause.",
      },
    ],
  },
  {
    slug: "cylinder-tool-iec-60601-2-52",
    name: "Cylinder Tool as per IEC 60601-2-52 (Medical)",
    price: 10000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Cylindrical test tool for assessing patient-entrapment risks in openings and gaps on adult medical beds under IEC 60601-2-52. Apply it only at the locations and in the orientation prescribed by the applicable edition; see the key dimensions below and verify application and acceptance criteria against that edition.",
    specs: [
      { label: "Standard", value: "IEC 60601-2-52" },
      { label: "Equipment Under Test", value: "Adult medical beds" },
      { label: "Tool Geometry", value: "Cylindrical entrapment test tool" },
      { label: "Typical Assessment Areas", value: "Bed-frame openings and gaps around rails and mattress interfaces" },
      { label: "Test Orientation and Load", value: "As specified by the applicable test clause and edition" },
      { label: "Dimensions and Acceptance Criteria", value: "See key dimensions below; verify application and acceptance criteria against the applicable standard edition" },
    ],
    dimensions: [
      {
        parameter: "Overall length",
        value: "318 mm",
        tolerance: "+1 / −0 mm",
      },
      {
        parameter: "Internal bore diameter",
        value: "43.9 mm",
        tolerance: "±0.2 mm",
      },
      {
        parameter: "External diameter",
        value: "60 mm",
        tolerance: "+0 / −0.5 mm",
      },
    ],
    keyFeatures: [
      {
        title: "Cylindrical Test Geometry",
        text: "A cylindrical gauge for assessing specified openings and gaps on adult medical beds.",
      },
      {
        title: "Patient-Entrapment Assessment",
        text: "Used to evaluate bed openings and gaps that may present an entrapment hazard to a patient.",
      },
      {
        title: "Edition-Specific Testing",
        text: "Use the dimensions, application points and acceptance criteria from the applicable IEC 60601-2-52 edition and test clause.",
      },
    ],
    whatItDoes: [
      {
        title: "Typical Use",
        text: "Apply the cylinder at the specified openings and gaps around the mattress, side rails and other bed structures to assess entrapment risk.",
      },
      {
        title: "Pass / Fail",
        text: "Evaluate the result using the test location, orientation and acceptance criteria in the applicable standard clause.",
      },
    ],
  },
  {
    slug: "wedge-tool-iec-60601-2-52",
    name: "Wedge Tool as per IEC 60601-2-52 (Medical)",
    price: 35000,
    categorySlug: "laboratory-test-apparatus",
    description:
      "Wedge-shaped test tool for assessing patient-entrapment risks in openings and gaps on adult medical beds under IEC 60601-2-52. Apply it at the locations and in the orientation prescribed by the applicable edition; see the key dimensions below and verify application and acceptance criteria against that edition.",
    specs: [
      { label: "Standard", value: "IEC 60601-2-52" },
      { label: "Equipment Under Test", value: "Adult medical beds" },
      { label: "Tool Geometry", value: "Wedge-shaped entrapment test tool" },
      { label: "Typical Assessment Areas", value: "Bed-frame openings and gaps around rails and mattress interfaces" },
      { label: "Test Orientation and Load", value: "As specified by the applicable test clause and edition" },
      { label: "Dimensions and Acceptance Criteria", value: "See key dimensions below; verify application and acceptance criteria against the applicable standard edition" },
    ],
    dimensions: [
      {
        parameter: "Overall length",
        value: "318 mm",
        tolerance: "As per standard",
      },
      {
        parameter: "Body thickness",
        value: "60 mm",
        tolerance: "As per standard",
      },
      {
        parameter: "Cylindrical end diameter",
        value: "60 mm",
        tolerance: "As per standard",
      },
      {
        parameter: "Wedge angle",
        value: "75°",
        tolerance: "As per standard",
      },
      {
        parameter: "Outer corner radius",
        value: "R30 mm",
        tolerance: "As per standard",
      },
      {
        parameter: "Inner corner radius",
        value: "R15 mm",
        tolerance: "As per standard",
      },
    ],
    keyFeatures: [
      {
        title: "Wedge Test Geometry",
        text: "A wedge-shaped gauge for assessing specified openings and gaps on adult medical beds.",
      },
      {
        title: "Patient-Entrapment Assessment",
        text: "Helps evaluate bed openings around rails, mattress interfaces and bed structures that may present an entrapment hazard.",
      },
      {
        title: "Edition-Specific Testing",
        text: "Use the dimensions, application points and acceptance criteria from the applicable IEC 60601-2-52 edition and test clause.",
      },
    ],
    whatItDoes: [
      {
        title: "Typical Use",
        text: "Apply the wedge at the specified openings and gaps around the mattress, side rails and other bed structures to assess entrapment risk.",
      },
      {
        title: "Pass / Fail",
        text: "Evaluate the result using the test location, orientation and acceptance criteria in the applicable standard clause.",
      },
    ],
  },
  {
    slug: "standard-test-lamp-100w-24v",
    name: "Standard Test Lamp, 100W/24V",
    price: 30000,
    categorySlug: "testing-apparatus-luminary-test",
    subcategorySlug: "standard-test-lamp-sources",
    description:
      "Standard test lamp source, 100 W / 24 V, for photometric and spectroradiometric calibration and luminaire testing as per LM-79 and related standards.",
    specs: [
      { label: "Power", value: "100 W" },
      { label: "Voltage", value: "24 V" },
      { label: "Application", value: "Standard test lamp source" },
    ],
    materials: [
      { part: "Light source", material: "Tungsten-halogen filament*" },
      { part: "Lamp envelope", material: "Transparent heat-resistant glass*" },
      { part: "Lamp base", material: "Metallic screw-type base" },
      { part: "Insulation", material: "Heat-resistant insulating material" },
      { part: "Electrical contacts", material: "Conductive metal contacts" },
    ],
    testConditions: [
      { parameter: "Rated power", value: "100 W" },
      { parameter: "Rated voltage", value: "24 V" },
      { parameter: "Nominal operating current", value: "Approximately 4.17 A" },
      { parameter: "Power supply", value: "Compatible stabilized 24 V power supply" },
      { parameter: "Operating conditions", value: "Stable electrical input and controlled laboratory conditions" },
      { parameter: "Stabilization time", value: "As per applicable test procedure" },
    ],
    dimensions: [
      {
        parameter: "Bulb envelope diameter",
        value: "Model-specific",
        tolerance: "As per standard",
      },
      {
        parameter: "Overall lamp length",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Light centre length",
        value: "On request",
        tolerance: "As per standard",
      },
      {
        parameter: "Lamp base dimensions",
        value: "Model-specific",
        tolerance: "As per standard",
      },
      {
        parameter: "Filament dimensions",
        value: "On request",
        tolerance: "As per standard",
      },
    ],
    keyFeatures: [
      {
        title: "100 W / 24 V Lamp",
        text: "Standard test lamp rated 100 W at 24 V.",
      },
      {
        title: "Reference Light Source",
        text: "Used as a stable reference source with spectroradiometers and integrating spheres.",
      },
    ],
    whatItDoes: [
      {
        title: "Calibration Checks",
        text: "The lamp is operated at its rated voltage to check or calibrate a photometric measuring system.",
      },
      {
        title: "Stable Operation",
        text: "Run from a stable 24 V supply and allowed to warm up so its output is steady before measuring.",
      },
    ],
  },
];

export const products: Product[] = baseProducts
  .filter((product) => !hiddenProductSlugs.has(product.slug))
  .map((product) => ({
    ...product,
    ...(probeSpecs[product.slug] ?? {}),
    code: productCodeFor(product, baseProducts),
    priceOnRequest:
      priceOnRequestSlugs.has(product.slug) ||
      product.slug.includes("gl-") ||
      product.slug.startsWith("gl") ||
      product.slug.includes("tape"),
  }));

categories.forEach((c) => {
  c.count = products.filter((p) => p.categorySlug === c.slug).length;
});

export const getProductCode = (product: Product): string =>
  product.code ?? productCodeFor(product, products);

export const productImages: Record<string, string> = {
  "test-probe-b-test-finger-fig-2-with-measuring-unit": "/image.png",
  "test-probe-1-sphere-50mm-fig-5": "/test probe1.webp.jpg",
  "test-probe-2-sphere-12-5-mm-fig-6": "/ball.webp",
  "cone-tool-iec-60601-2-52": "/conetool.webp",
  "test-probe-18-small-finger-probe-dia-8-6mm": "/test-probe-18-small-finger-probe-8-6mm.jpg",
  "test-probe-19-small-finger-probe-dia-5-6mm": "/test-probe-19-small-finger-probe-5-6mm.jpg",
  "ball-pressure-test-apparatus": "/ball-pressure-test-apparatus.jpg",
  "3-mm-test-pin-iec-61010-1-cl-6-2-4": "/mm3.jpeg",
  "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3": "/4mm.jpeg",
  "test-probe-14-as-per-iec-61032": "/test-probe-14.jpg",
  "b22-not-go-gauge-finished-lamps-iec-60061-3":
    "/gauge.webp.jpg",
  "b22-go-gauge-finished-lamps-iec-60061-3":
    "/GAUGE.jpg",
  "wedge-probe-fig-ee-1-as-per-iec-60950-1":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1795667543/unnamed_qthttp.jpg",
  "dust-powder-per-kg-iec-60068-2-68":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1795667634/unnamed_pv55zl.jpg",
  "conduit-gauge-for-plastic-pipe-iec-61386-23":
    "/gau.jpg",
  "cylinder-tool-iec-60601-2-52":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1795668302/unnamed_hxgcib.jpg",
  "wedge-tool-iec-60601-2-52":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1795668352/unnamed_e9rsv6.jpg",
  "standard-test-lamp-100w-24v": "/standard-test-lamp-100w-24v.png",
  "test-hook-fig-7-as-per-iec-60601": "/test-hook-iec-60601-1-fig-7.jpeg",
  "dielectric-strength-tester-as-per-iec-62368":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1795668603/mail.google_eiz3ip.jpg",
  "test-probe-13-short-test-pin-as-per-iec-61032": "/test-probe-13.jpg",
  "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032":
    "/ip1x-test-probe-a.jpg",
  "ip4x-test-probe-d-as-per-iec-60529-and-61032": "/ip4x-test-probe-d.jpg",
  "test-probe-11-as-per-iec-61032": "/test-probe-11.jpg",
  "test-probe-12-as-per-iec-61032": "/probe12.jpg",
  "test-probe-17-as-per-iec-61032": "/test-probe-17.jpg",
  "test-probe-31-as-per-iec-61032": "/test-probe-31.jpg",
  "test-probe-32-as-per-iec-61032": "/test-probe-32.jpg",
  "test-probe-43-as-per-iec-61032": "/test-probe-43.jpg",

  "test-probe-41-as-per-iec-61032": "/test-probe-41.jpg",
  "aluminium-tape":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791782545/aluminium-tape-330x409_yzi5xx.jpg",
  "amucor-foil-and-tape":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791782650/amucor-foil-and-tape-330x409_vsifsd.jpg",
  "conductive-non-woven-fabric":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791783237/conductive-non-woven-fabric-500x500-330x409_dsvbwc.jpg",
  "conductive-textile-tape":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791783316/conductive-textile-330x409_wi1scw.jpg",
  "contact-surface-tape":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791783350/contact-surface-tape-330x409_aactuk.png",
  "electrically-conductive-foam-tape":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791783403/electrically-conductive-foam-tape-330x409_f4h7ad.jpg",
  "mu-copper-tape": "/mu-copper-tape-330x409_rtcxes.jpg",
  "non-woven-semi-conductive-tape":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791783474/semiconductive-non-woven-330x409_le6m8x.jpg",
  "sand-and-dust-chamber-as-per-iec-60529":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791783969/dust-chamber-pic-330x409_wqpesj.jpg",
  "stainless-steel-ipx7-ipx8-immersion-water-tank-as-per-iec-60529":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791784123/img-20190112-110525-330x409_jgw71g.jpg",
  "turn-table-for-ip-testing-for-laboratory":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791784342/unnamed_hgydhd.jpg",
  "flow-meter-iec-60529": "/flow-meter-iec-60529-2026.jpg",
  "ip-x3-x4-spray-nozzle-iec-60529":
    "/ip-x3-x4-spray-nozzle-iec-60529-2026.jpg",
  "spring-hammer-test-apparatus-as-per-iec-60068-2-75":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791784480/0-2-j-1-j-spring-hammer-test-apparatus-500x500-330x409_yi7olu.jpg",
  "universal-spring-hammer-0-14-1-joule-as-per-iec-60068-2-75":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791784526/universal-spring-hammer-0-14-0-7-joule--330x409_asyltz.jpg",
  "gl-spectis-1-0-touch":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791784809/image_0901-330x409_dn46lx.jpg",
  "gl-spectis-6-0":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791785205/32-330x409_jgdh2a.jpg",
  "gl-spectis-5-0-touch":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791785676/34-330x409_drhg5j.jpg",
  "aluminum-baso4-gl-optic-sphere-205":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791786286/gl-opti-sphere-205-330x409_bxusfn.jpg",
  "baso4-gl-optic-sphere-1100":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791786389/gl-opti-sphere-1100-330x409_sw0nt3.jpg",
  "baso4-gl-optic-sphere-500":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791786594/gl-opti-sphere-500-330x409_kavb3h.jpg",
  "gl-opti-sphere-48":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791786767/48-gl-optic-sphere-500x500-330x409_k4row9.jpg",
  "gl-optic-sphere-2000":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1791786807/gl-opti-sphere-2000-330x409_ee1wog.jpg",
  "white-ip-2x-test-finger-test-probe-b-as-per-iec-60529-and-61032":
    "/ip2x-test-probe-b.jpg",
  "white-stainless-steel-ip3x-test-probe-c-as-per-iec-60529-and-61032":
    "/ip3x-test-probe-c.jpg",
  "water-jet-nozzle-ipx5-x6-fig-6":
    "https://res.cloudinary.com/didtfhfme/image/upload/v1795666170/unnamed_cavhmr.jpg",
};

export function formatPrice(price: number): string {
  return `₹${Math.round(price).toLocaleString("en-IN")} + GST`;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getSubcategory(slug: string): Subcategory | undefined {
  return subcategories.find((s) => s.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

function iec61032FigureOrder(product: Product): number {
  if (!product.standard?.includes("IEC 61032")) return Number.MAX_SAFE_INTEGER;
  const match = product.figure?.match(/^Fig\. (\d+)$/);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

const medicalBedToolSlugs = new Set([
  "cone-tool-iec-60601-2-52",
  "cylinder-tool-iec-60601-2-52",
  "wedge-tool-iec-60601-2-52",
]);

export function getProductsInCatalogueOrder(): Product[] {
  const orderedProducts = products
    .map((product, index) => ({ product, index }))
    .sort((a, b) => {
      const aFigure = iec61032FigureOrder(a.product);
      const bFigure = iec61032FigureOrder(b.product);
      const aGroup = aFigure !== Number.MAX_SAFE_INTEGER
        ? 0
        : medicalBedToolSlugs.has(a.product.slug)
          ? 1
          : 2;
      const bGroup = bFigure !== Number.MAX_SAFE_INTEGER
        ? 0
        : medicalBedToolSlugs.has(b.product.slug)
          ? 1
          : 2;

      return (
        aGroup - bGroup ||
        (aGroup === 0 ? aFigure - bFigure : 0) ||
        a.index - b.index
      );
    })
    .map(({ product }) => product);
  const firstMovedIndex = orderedProducts.findIndex(
    (product) => product.slug === "aluminium-tape",
  );
  const lastMovedIndex = orderedProducts.findIndex(
    (product) => product.slug === "gl-optic-sphere-2000",
  );
  const lastEmiMaterialIndex = orderedProducts.findIndex(
    (product) => product.slug === "silver-aluminum-foil",
  );
  const conduitIndex = orderedProducts.findIndex(
    (product) => product.slug === "conduit-gauge-for-plastic-pipe-iec-61386-23",
  );
  const testLampIndex = orderedProducts.findIndex(
    (product) => product.slug === "standard-test-lamp-100w-24v",
  );

  if (
    firstMovedIndex < 0 ||
    lastMovedIndex < firstMovedIndex ||
    lastEmiMaterialIndex < firstMovedIndex ||
    lastEmiMaterialIndex > lastMovedIndex ||
    conduitIndex < 0 ||
    testLampIndex < 0
  ) {
    throw new Error("Could not place the requested products in catalogue order.");
  }

  const movedProducts = orderedProducts.splice(
    firstMovedIndex,
    lastMovedIndex - firstMovedIndex + 1,
  );
  const emiProducts = movedProducts.splice(
    0,
    lastEmiMaterialIndex - firstMovedIndex + 1,
  );
  const targetLampIndex = orderedProducts.findIndex(
    (product) => product.slug === "standard-test-lamp-100w-24v",
  );
  orderedProducts.splice(targetLampIndex + 1, 0, ...emiProducts);

  const targetConduitIndex = orderedProducts.findIndex(
    (product) => product.slug === "conduit-gauge-for-plastic-pipe-iec-61386-23",
  );
  orderedProducts.splice(targetConduitIndex + 1, 0, ...movedProducts);

  const conduitIndexFinal = orderedProducts.findIndex(
    (product) => product.slug === "conduit-gauge-for-plastic-pipe-iec-61386-23",
  );
  const lampIndexFinal = orderedProducts.findIndex(
    (product) => product.slug === "standard-test-lamp-100w-24v",
  );
  if (conduitIndexFinal >= 0 && lampIndexFinal >= 0 && lampIndexFinal !== conduitIndexFinal + 1) {
    const [lampProduct] = orderedProducts.splice(lampIndexFinal, 1);
    const conduitIndexAfterMove = orderedProducts.findIndex(
      (product) => product.slug === "conduit-gauge-for-plastic-pipe-iec-61386-23",
    );
    orderedProducts.splice(conduitIndexAfterMove + 1, 0, lampProduct);
  }

  const sphere2000Index = orderedProducts.findIndex(
    (product) => product.slug === "gl-optic-sphere-2000",
  );
  const sandDustIndex = orderedProducts.findIndex(
    (product) => product.slug === "sand-and-dust-chamber-as-per-iec-60529",
  );
  if (sphere2000Index >= 0 && sandDustIndex >= 0 && sandDustIndex !== sphere2000Index + 1) {
    const [sandDust] = orderedProducts.splice(sandDustIndex, 1);
    const sphere2000AfterMove = orderedProducts.findIndex(
      (product) => product.slug === "gl-optic-sphere-2000",
    );
    orderedProducts.splice(sphere2000AfterMove + 1, 0, sandDust);
  }

  return orderedProducts;
}

export function getProductsByCategory(slug: string): Product[] {
  const categoryProducts = products.filter((p) => p.categorySlug === slug);
  if (slug !== "test-probes-and-test-pins") return categoryProducts;

  return categoryProducts
    .map((product, index) => ({ product, index }))
    .sort(
      (a, b) =>
        iec61032FigureOrder(a.product) - iec61032FigureOrder(b.product) ||
        a.index - b.index,
    )
    .map(({ product }) => product);
}

export function getProductsBySubcategory(slug: string): Product[] {
  return products.filter((p) => p.subcategorySlug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getLatestProducts(): Product[] {
  return products.filter((p) => p.latest);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) => p.categorySlug === product.categorySlug && p.slug !== product.slug,
    )
    .slice(0, limit);
}


