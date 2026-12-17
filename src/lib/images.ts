const CLOUDINARY_UPLOAD = "/image/upload/";

const productImageTransforms: Record<string, string> = {
  "test-probe-13-short-test-pin-as-per-iec-61032":
    "c_crop,w_620,h_470,x_1510,y_680/w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "water-jet-nozzle-ipx5-x6-fig-6":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "3-mm-test-pin-iec-61010-1-cl-6-2-4":
    "c_crop,w_2950,h_850,x_200,y_250/w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3":
    "c_crop,w_2950,h_650,x_200,y_600/w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "test-probe-14-as-per-iec-61032":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "b22-not-go-gauge-finished-lamps-iec-60061-3":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "wedge-probe-fig-ee-1-as-per-iec-60950-1":
    "c_crop,w_2850,h_1100,x_500,y_280/w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "dust-powder-per-kg-iec-60068-2-68":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "conduit-gauge-for-plastic-pipe-iec-61386-23":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "cone-tool-iec-60601-2-52":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "cylinder-tool-iec-60601-2-52":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "wedge-tool-iec-60601-2-52":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "white-stainless-steel-ip3x-test-probe-c-as-per-iec-60529-and-61032":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "dielectric-strength-tester-as-per-iec-62368":
    "w_1200,h_1200,c_fit,q_auto:good,f_webp",
  "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032":
    "c_crop,w_330,h_170,x_0,y_140/w_1200,h_1200,c_fit,q_auto:good,f_webp",
};

const productLightboxTransforms: Record<string, string> = {
  "test-probe-13-short-test-pin-as-per-iec-61032":
    "c_crop,w_620,h_470,x_1510,y_680/q_auto:best,f_webp",
  "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032":
    "c_crop,w_330,h_170,x_0,y_140/w_1200,h_1200,c_fit,q_auto:best,f_webp",
};

const productCardFits: Record<string, string> = {
  "3-mm-test-pin-iec-61010-1-cl-6-2-4": "object-contain",
  "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3": "object-contain",
  "test-probe-1-sphere-50mm-fig-5": "object-contain",
  "test-probe-2-sphere-12-5-mm-fig-6": "object-contain",
  "conduit-gauge-for-plastic-pipe-iec-61386-23": "object-contain",
  "standard-test-lamp-100w-24v": "object-contain",
  "test-hook-fig-7-as-per-iec-60601": "object-contain",
  "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032":
    "object-contain",
  "flow-meter-iec-60529": "object-contain",
};

export function productCardImageClass(slug: string): string {
  return productCardFits[slug] ?? "object-cover";
}

export function optimizedImageUrl(src: string, slug?: string): string {
  if (!src.startsWith("http") || !src.includes(CLOUDINARY_UPLOAD)) return src;
  const transformations =
    (slug ? productImageTransforms[slug] : undefined) ??
    "w_1200,h_1200,c_fill,g_center,q_auto:good,f_webp";
  return src.replace(CLOUDINARY_UPLOAD, `${CLOUDINARY_UPLOAD}${transformations}/`);
}

export function lightboxImageUrl(src: string, slug?: string): string {
  if (!src.startsWith("http") || !src.includes(CLOUDINARY_UPLOAD)) return src;
  const transformations =
    (slug ? productLightboxTransforms[slug] : undefined) ??
    "w_1800,c_fit,q_auto:good,f_webp";
  return src.replace(CLOUDINARY_UPLOAD, `${CLOUDINARY_UPLOAD}${transformations}/`);
}


export function optimizedBannerUrl(src: string): string {
  if (!src.startsWith("http") || !src.includes(CLOUDINARY_UPLOAD)) return src;
  return src.replace(
    CLOUDINARY_UPLOAD,
    `${CLOUDINARY_UPLOAD}w_1400,q_auto:good,f_webp/`,
  );
}

export const categoryImages: Record<string, { src: string; alt: string }> = {
  "test-probes-and-test-pins": {
    src: "https://res.cloudinary.com/didtfhfme/image/upload/v1791786934/iec-60529-and-61032-ip-2x-test-finger-test-probe-500x500-330x409_qnykvj.jpg",
    alt: "Stainless steel IP2X articulated test finger with insulated handle",
  },
  "emi-shielding-material": {
    src: "https://res.cloudinary.com/didtfhfme/image/upload/v1791782545/aluminium-tape-330x409_yzi5xx.jpg",
    alt: "Roll of aluminium shielding tape supplied by Standard Test Equipment",
  },
  "testing-apparatus-luminary-test": {
    src: "https://res.cloudinary.com/didtfhfme/image/upload/v1791785205/32-330x409_jgdh2a.jpg",
    alt: "GL Spectis photometric measurement system for luminaire testing",
  },
  "spring-hammer-test-apparatus": {
    src: "https://res.cloudinary.com/didtfhfme/image/upload/v1791784480/0-2-j-1-j-spring-hammer-test-apparatus-500x500-330x409_yi7olu.jpg",
    alt: "Spring impact hammer apparatus with interchangeable energy springs",
  },
  "ip-test-apparatus": {
    src: "https://res.cloudinary.com/didtfhfme/image/upload/v1791783863/rain-test-chamber-330x409_u2dpxq.jpg",
    alt: "IPX1 and IPX2 rain test chamber with drip tray and sample platform",
  },
  "laboratory-test-apparatus": {
    src: "https://res.cloudinary.com/didtfhfme/image/upload/v1794547250/ball-pressure-test-apparatus-500x500-330x409_n1ikxa.png",
    alt: "Ball pressure test apparatus with loading weight and specimen holder",
  },
};

const imageAltOverrides: Record<string, string> = {
  "conduit-gauge-for-plastic-pipe-iec-61386-23":
    "Black conduit gauge for flexible plastic conduit testing",
  "standard-test-lamp-100w-24v":
    "100 W / 24 V standard test lamp with screw base and clear bulb envelope",
  "test-probe-19-small-finger-probe-dia-5-6mm":
    "IEC 61032 Test Probe 19 small finger probe, 5.6 mm diameter, Figure 13",
  "test-probe-1-sphere-50mm-fig-5":
    "IEC 61032 Test Probe 1, reflective 50 mm rigid sphere, Figure 5",
  "test-probe-2-sphere-12-5-mm-fig-6":
    "IEC 61032 Test Probe 2, reflective 12.5 mm rigid sphere, Figure 6",
  "test-probe-18-small-finger-probe-dia-8-6mm":
    "IEC 61032 Test Probe 18 small finger probe, 8.6 mm diameter, Figure 12",
  "cone-tool-iec-60601-2-52":
    "Cone Tool with tapered conical test body for IEC 60601-2-52 medical bed entrapment testing",
  "b22-not-go-gauge-finished-lamps-iec-60061-3":
    "B22d not-go gauge for dimensional inspection of finished lamp caps as per IEC 60061-3",
  "test-hook-fig-7-as-per-iec-60601":
    "Test Hook: rigid 180 mm hook-shaped steel probe with 8 mm width and 1 mm thickness as per IEC 60601-1 Figure 7",
  "test-probe-b-test-finger-fig-2-with-measuring-unit":
    "Test Probe B jointed test finger supplied with the PAAC accessibility test apparatus and measuring unit",
  "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032":
    "IP1X Test Probe A: stainless steel 50 mm sphere mounted on an insulating handle",
  "white-ip-2x-test-finger-test-probe-b-as-per-iec-60529-and-61032":
    "IP2X Test Probe B: white jointed test finger with two 90 degree joints and a round stop face",
  "white-stainless-steel-ip3x-test-probe-c-as-per-iec-60529-and-61032":
    "IP3X Test Probe C: stainless steel 2.5 mm rod with a 35 mm stop sphere and insulated handle",
  "ip4x-test-probe-d-as-per-iec-60529-and-61032":
    "IP4X Test Probe D: 1 mm stainless steel test wire with a 35 mm stop sphere",
  "test-probe-11-as-per-iec-61032":
    "Test Probe 11: rigid 12 mm steel test finger with a 50 mm circular stop",
  "test-probe-12-as-per-iec-61032":
    "Test Probe 12: long 4 mm steel pin on a brown insulating handle with a 25 mm guard",
  "test-probe-13-short-test-pin-as-per-iec-61032":
    "Test Probe 13: short conical steel pin on a brown insulating handle with a 25 mm guard",
  "test-probe-14-as-per-iec-61032":
    "Test Probe 14: flat 3 mm by 1 mm steel test bar with an insulated handle",
  "test-probe-17-as-per-iec-61032":
    "Test Probe 17: 0.5 mm test wire mounted in an insulating handle",
  "test-probe-31-as-per-iec-61032":
    "Test Probe 31: IEC 61032 truncated cone probe, tapering from 110 mm to 60 mm, on a 25 mm by 80 mm rod",
  "test-probe-32-as-per-iec-61032":
    "Test Probe 32: IEC 61032 metal rod with 25 mm diameter for fan guard testing",
  "test-probe-41-as-per-iec-61032":
    "Test Probe 41: IEC 61032 Probe 41, Ø30, for hot and glowing parts access testing",
  "test-probe-43-as-per-iec-61032":
    "Test Probe 43: flat steel test bar with a white insulating handle",
  "3-mm-test-pin-iec-61010-1-cl-6-2-4":
    "IEC 61010-1 test pin with a 3 mm diameter",
  "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3":
    "IEC 61010-1 test pin with a 4 mm diameter and 100 mm length",
  "flow-meter-iec-60529":
    "Electronic turbine flow meter with a digital display and threaded inline connections",
  "ip-x3-x4-spray-nozzle-iec-60529":
    "IP X3/X4 spray nozzle for IEC 60529 water spray testing",
  "ball-pressure-test-apparatus":
    "Ball pressure test apparatus with steel ball, loading weight and specimen holder",
  "spring-hammer-test-apparatus-as-per-iec-60068-2-75":
    "Spring impact hammer apparatus with interchangeable energy springs",
  "universal-spring-hammer-0-14-1-joule-as-per-iec-60068-2-75":
    "Universal spring hammer in its case with adjustable 0.14 to 1 joule impact setting",
  "rain-test-chamber-ip-x1-x2-as-per-iec-60529":
    "IPX1/IPX2 rain test chamber with drip tray and tiltable specimen platform",
  "sand-and-dust-chamber-as-per-iec-60529":
    "Sand and dust ingress test chamber with viewing window and specimen chamber",
  "stainless-steel-ipx7-ipx8-immersion-water-tank-as-per-iec-60529":
    "Stainless steel IPX7/IPX8 immersion tank filled with water for enclosure testing",
  "turn-table-for-ip-testing-for-laboratory":
    "Stainless steel IP test turntable with rotating specimen platform",
  "dielectric-strength-tester-as-per-iec-62368":
    "Dielectric strength test fixture with metal electrode and adjustable specimen gap",
  "salt-spray-test-chamber":
    "Salt spray corrosion test chamber with inner specimen rack and solution reservoir",
};

export function productImageAlt(
  slug: string,
  name: string,
  categorySlug?: string,
): string {
  const override = imageAltOverrides[slug];
  if (override) return override;
  if (categorySlug === "emi-shielding-material") {
    return `${name}: close view of the supplied shielding material and its packaging`;
  }
  return `Photograph of the Standard Test Equipment ${name}`;
}
