export const glOpticMeasuredQuantities = [
  "CRI (Colour Rendering Index)",
  "CCT (Correlated Colour Temperature)",
  "TM-30 (Rf, Rg and hue bins)",
  "PAR / PPFD (Photosynthetically Active Radiation / Photosynthetic Photon Flux Density)",
  "EML (Equivalent Melanopic Lux)",
];

export type GlSpectisComparisonRow = {
  model: string;
  slug?: string;
  spectralRange: string;
  sensor: string;
  pixels: string;
  resolution: string;
  weight: string;
  use: string;
};

export const glSpectisComparison: GlSpectisComparisonRow[] = [
  {
    model: "GL Spectis 1.0",
    spectralRange: "Contact STE",
    sensor: "Contact STE",
    pixels: "256",
    resolution: "12 nm optical FWHM",
    weight: "120 gm",
    use: "Compact LED and general lighting photometry",
  },
  {
    model: "GL Spectis 1.0 Touch",
    slug: "gl-spectis-1-0-touch",
    spectralRange: "340–780 nm or 640–1050 nm",
    sensor: "CMOS",
    pixels: "256",
    resolution: "about 1.7 nm physical / 12 nm FWHM",
    weight: "120 gm",
    use: "On-site touch measurement of installed lighting",
  },
  {
    model: "GL Spectis 5.0 Touch",
    slug: "gl-spectis-5-0-touch",
    spectralRange: "340–850 / 200–800 / 380–1050 / 200–1050 nm",
    sensor: "Back-thinned CCD",
    pixels: "2048",
    resolution: "about 0.5 nm physical / 2.5–3.5 nm FWHM",
    weight: "1500 gm",
    use: "Battery-powered field and laboratory spectroscopy",
  },
  {
    model: "GL Spectis 6.0",
    slug: "gl-spectis-6-0",
    spectralRange: "340–850 / 200–800 / 380–1050 / 200–1050 nm",
    sensor: "Back-thinned CCD",
    pixels: "Contact STE",
    resolution: "Contact STE",
    weight: "Contact STE",
    use: "Research-grade photometry and low-light measurement",
  },
  {
    model: "GL Spectis 8.0",
    spectralRange: "360–830 nm",
    sensor: "Back-thinned CCD",
    pixels: "Contact STE",
    resolution: "1 nm optical FWHM",
    weight: "Contact STE",
    use: "Reference laboratory high-resolution spectrometry",
  },
];

export type GlOpticSphereComparisonRow = {
  model: string;
  slug: string;
  innerDiameter: string;
  aperture: string;
  weight: string;
  outsideSize: string;
  spectralRange: string;
};

export const glOpticSphereComparison: GlOpticSphereComparisonRow[] = [
  {
    model: "GL OPTI SPHERE 48",
    slug: "gl-opti-sphere-48",
    innerDiameter: "48 mm",
    aperture: "9 mm",
    weight: "0.126 kg",
    outsideSize: "52 × 88 × 51 mm",
    spectralRange: "340–1700 nm",
  },
  {
    model: "GL OPTI SPHERE 205 (Aluminum / BaSO4)",
    slug: "aluminum-baso4-gl-optic-sphere-205",
    innerDiameter: "205 mm",
    aperture: "50 mm",
    weight: "3.3 kg",
    outsideSize: "Contact STE",
    spectralRange: "Contact STE",
  },
  {
    model: "BaSO4 GL OPTI SPHERE 500",
    slug: "baso4-gl-optic-sphere-500",
    innerDiameter: "500 mm",
    aperture: "80 mm",
    weight: "17.5 kg",
    outsideSize: "Contact STE",
    spectralRange: "Contact STE",
  },
  {
    model: "BaSO4 GL OPTI SPHERE 1100",
    slug: "baso4-gl-optic-sphere-1100",
    innerDiameter: "1100 mm",
    aperture: "168 mm",
    weight: "60 kg",
    outsideSize: "1200 × 1125 × 1800 mm",
    spectralRange: "340–1700 nm",
  },
  {
    model: "GL OPTI SPHERE 2000",
    slug: "gl-optic-sphere-2000",
    innerDiameter: "2000 mm",
    aperture: "Contact STE",
    weight: "200 kg",
    outsideSize: "Contact STE",
    spectralRange: "Contact STE",
  },
];
