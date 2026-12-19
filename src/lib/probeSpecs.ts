export type ProbeDimension = {
  parameter: string;
  value: string;
  tolerance: string;
};

export type ProbeMaterial = { part: string; material: string };

export type ProbeTestCondition = { parameter: string; value: string };

export type ProbeUse = { standard: string; clause: string; test: string };

export type ProbeSpecFields = {
  standard: string;
  figure: string;
  probeCode: string;
  definition: string;
  dimensions: ProbeDimension[];
  materials: ProbeMaterial[];
  testConditions?: ProbeTestCondition[];
  testForce?: string;
  usedIn: ProbeUse[];
  supplied: string;
};

export const sharedProbeNote =
  "IEC 61032 clause 7.2: metal surfaces have Ra <= 1.6 um, and parts that touch the test sample have a hardness of at least 50 HRC. Clause 7.1 describes means of measuring force.";

export const notMentionedInStandard = "Not mentioned in standard";

export function probeMaterialNote(standard?: string): string | undefined {
  return standard?.includes("IEC 61032") ? sharedProbeNote : undefined;
}

const inspectionReport =
  "Dimensional inspection report (not an accredited calibration certificate)";

const iec61032Use = (figure: string, test: string): ProbeUse => ({
  standard: "IEC 61032",
  clause: figure,
  test,
});

export const probeSpecs: Record<string, ProbeSpecFields> = {
  "water-jet-nozzle-ipx5-x6-fig-6": {
    standard: "IEC 60529, Clauses 14.2.5 and 14.2.6, Figure 6",
    figure: "Fig. 6",
    probeCode: "Water Jet Nozzle",
    definition:
      "Water jet nozzle built to Figure 6 of IEC 60529 for IPX5 and IPX6 jet tests, supplied with interchangeable IPX5 and IPX6 tips.",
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
    materials: [
      { part: "Nozzle material", material: "Stainless steel" },
      { part: "Surface finish", material: "Smooth, precision-machined finish" },
      { part: "Internal finish", material: "Smooth, burr-free water passage" },
      { part: "Corrosion resistance", material: "Corrosion-resistant construction" },
      { part: "Nozzle configuration", material: "Interchangeable IPX5 and IPX6 tips" },
    ],
    testConditions: [
      { parameter: "IPX5 water flow rate", value: "12.5 L/min ± 5%" },
      { parameter: "IPX6 water flow rate", value: "100 L/min ± 5%" },
      { parameter: "Testing distance", value: "2.5–3 m" },
      { parameter: "Test duration", value: "1 min/m², minimum 3 minutes" },
      { parameter: "Water pressure", value: "Adjustable to achieve required flow rate" },
      { parameter: "IPX5 jet core diameter", value: "Approx. 40 mm at 2.5 m" },
      { parameter: "IPX6 jet core diameter", value: "Approx. 120 mm at 2.5 m" },
      { parameter: "Water supply", value: "Fresh water" },
      { parameter: "Testing direction", value: "All practicable directions" },
    ],
    usedIn: [
      {
        standard: "IEC 60529",
        clause: "14.2.5",
        test: "IPX5 water jet test with 6.3 mm nozzle",
      },
      {
        standard: "IEC 60529",
        clause: "14.2.6",
        test: "IPX6 water jet test with 12.5 mm nozzle",
      },
    ],
    supplied: inspectionReport,
  },
  "wedge-probe-fig-ee-1-as-per-iec-60950-1": {
    standard: "IEC 60950-1 / IS 13252 (Part 1)",
    figure: "Fig. EE.1 & Fig. EE.2",
    probeCode: "Wedge Probe",
    definition:
      "Hinged wedge probe used to check that feed openings in household and home/office document shredders do not allow contact with hazardous moving parts.",
    dimensions: [
      { parameter: "Overall length", value: "300 mm", tolerance: "±0.3 mm" },
      { parameter: "Probe width", value: "50 mm", tolerance: "±0.3 mm" },
      { parameter: "Tip section lengths", value: "30 / 60 / 100 mm", tolerance: "±0.3 mm" },
      { parameter: "Thickness at 0 mm from tip", value: "2 mm", tolerance: "±0.13 mm" },
      { parameter: "Thickness at 12 mm from tip", value: "4 mm", tolerance: "±0.13 mm" },
      { parameter: "Thickness at 180 mm from tip", value: "24 mm", tolerance: "±0.13 mm" },
    ],
    materials: [
      { part: "Probe and handle", material: notMentionedInStandard },
    ],
    testForce:
      "Not exceeding 45 N for strip-cut shredders and 90 N for cross-cut shredders (clause EE.5); the mass of the wedge probe is included in the applied force.",
    usedIn: [
      {
        standard: "IEC 60950-1",
        clause: "Annex EE, EE.5",
        test: "wedge probe access test on document shredder feed openings",
      },
      {
        standard: "IS 13252 (Part 1)",
        clause: "Annex EE, EE.5",
        test: "wedge probe access test on document shredder feed openings",
      },
    ],
    supplied: inspectionReport,
  },
  "conduit-gauge-for-plastic-pipe-iec-61386-23": {
    standard: "IEC 61386-23",
    figure: "Fig. 102",
    probeCode: "Conduit Gauge",
    definition:
      "Gauge for checking the minimum inside diameter of a flexible plastic conduit system after the flexing, impact and resistance to heat tests.",
    dimensions: [
      {
        parameter: "Gauge diameter (D)",
        value: "80% of declared minimum conduit inside diameter",
        tolerance: "+0.05 / 0 mm",
      },
      { parameter: "Overall length", value: "2D", tolerance: "±0.2 mm" },
      { parameter: "Central cylindrical section length", value: "0.2D", tolerance: "±0.2 mm" },
      { parameter: "Tapered section length (each side)", value: "0.9D", tolerance: "±0.2 mm" },
      { parameter: "Taper angle", value: "15°", tolerance: "±5°" },
      { parameter: "Permissible wear", value: "0.01 mm", tolerance: "Maximum" },
    ],
    materials: [
      { part: "Gauge", material: "Steel, hardened and polished; edges slightly rounded" },
    ],
    testForce:
      "No applied force: the gauge is passed through the conduit under its own weight and without any initial speed (IEC 61386-23 clauses 10.5.105 and 12.2.4).",
    usedIn: [
      {
        standard: "IEC 61386-23",
        clause: "10.5.105",
        test: "gauge check of minimum inside diameter after the flexing test",
      },
      {
        standard: "IEC 61386-23",
        clause: "12.2.4 / 12.3",
        test: "gauge check of minimum inside diameter after impact and resistance to heat tests",
      },
    ],
    supplied: inspectionReport,
  },
  "b22-not-go-gauge-finished-lamps-iec-60061-3": {
    standard: "IEC 60061-3",
    figure: "Applicable gauge sheet",
    probeCode: "B22d Not-Go Gauge",
    definition:
      "Not-go gauge used to check the maximum permitted dimensions of B22d caps on finished lamps.",
    dimensions: [
      { parameter: "Lamp cap designation", value: "B22d", tolerance: "not applicable" },
      { parameter: "Gauge dimensions", value: "as specified by the applicable IEC 60061-3 gauge sheet", tolerance: "per gauge sheet" },
    ],
    materials: [
      { part: "Gauge", material: "Hardened, corrosion-resistant gauge material" },
    ],
    testForce: "Hand applied without force unless otherwise stated by the applicable gauge sheet.",
    usedIn: [
      {
        standard: "IEC 60061-3",
        clause: "B22d finished lamp cap gauges",
        test: "Maximum dimension not-go check",
      },
    ],
    supplied: inspectionReport,
  },
  "test-hook-fig-7-as-per-iec-60601": {
    standard: "IEC 60601-1",
    figure: "Fig. 7",
    probeCode: "Test Hook",
    definition:
      "Rigid hook-shaped test object used to verify that openings and guards do not allow hazardous parts to be reached.",
    dimensions: [
      { parameter: "Overall length", value: "180 mm", tolerance: "as shown in Fig. 7" },
      { parameter: "Width", value: "8 mm", tolerance: "as shown in Fig. 7" },
      { parameter: "Thickness", value: "1 mm", tolerance: "as shown in Fig. 7" },
    ],
    materials: [
      { part: "Hook", material: "Rigid steel" },
    ],
    testForce: "Apply and test according to the applicable IEC 60601-1 clause.",
    usedIn: [
      {
        standard: "IEC 60601-1",
        clause: "Fig. 7",
        test: "Hook-shaped probe access test",
      },
    ],
    supplied: inspectionReport,
  },
  "ip1x-test-probe-a-50-mm-sphere-as-per-iec-60529-and-61032": {
    standard: "IEC 61032 / IEC 60529",
    figure: "Fig. 1",
    probeCode: "A",
    definition:
      "Rigid 50 mm sphere probe that verifies a hand cannot reach hazardous parts through an enclosure opening.",
    dimensions: [
      { parameter: "Sphere diameter", value: "50 mm", tolerance: "+0.05 / 0" },
      { parameter: "Guard diameter", value: "45 mm", tolerance: "As per standard" },
      { parameter: "Guard thickness", value: "4 mm", tolerance: "As per standard" },
      { parameter: "Handle diameter", value: "10 mm", tolerance: "As per standard" },
      { parameter: "Handle length", value: "approximately 100 mm", tolerance: "As per standard" },
    ],
    materials: [
      { part: "Sphere", material: "Metal" },
      { part: "Handle and guard", material: "Insulating Material" },
    ],
    testConditions: [
      { parameter: "Test duration", value: "1 min (IEC 60529 cl. 12.2)" },
    ],
    testForce: "50 N (IEC 61032 Table 1)",
    usedIn: [
      iec61032Use("Fig. 1", "Test Probe A, access by the back of the hand"),
      { standard: "IEC 60529", clause: "IP1X", test: "protection against access by the back of the hand" },
    ],
    supplied: inspectionReport,
  },
  "white-ip-2x-test-finger-test-probe-b-as-per-iec-60529-and-61032": {
    standard: "IEC 61032 / IEC 60529",
    figure: "Fig. 2",
    probeCode: "B",
    definition:
      "Two-joint articulated test finger that verifies a finger cannot reach hazardous live or moving parts.",
    dimensions: [
      { parameter: "Finger diameter", value: "12 mm", tolerance: "0 / -0.05" },
      { parameter: "Finger length from stop face", value: "80 mm", tolerance: "+/- 0.2" },
      { parameter: "Stop face diameter", value: "50 mm", tolerance: "+/- 0.2" },
      { parameter: "Guard diameter", value: "75 mm", tolerance: "+/- 0.2" },
      { parameter: "Distance to stop face", value: "180 mm", tolerance: "+/- 0.2" },
      { parameter: "Guard thickness", value: "5 mm", tolerance: "+/- 0.5" },
      { parameter: "Finger section lengths", value: "20 / 30 / 60 / 80 mm", tolerance: "20 mm: 0 / -0.05; 30, 60 and 80 mm: +/- 0.2" },
      { parameter: "Joint rotation", value: "90 deg in one direction, same plane for both joints", tolerance: "0 / +10 deg" },
      { parameter: "Tip radius 1", value: "R2 mm", tolerance: "+/- 0.05" },
      { parameter: "Tip radius 2", value: "R4 mm", tolerance: "+/- 0.05" },
    ],
    materials: [
      { part: "Finger", material: "Stainless steel / brass" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testConditions: [
      { parameter: "Test duration", value: "1 min (IEC 60529 cl. 12.2)" },
    ],
    testForce: "10 N (IEC 61032 Table 1)",
    usedIn: [
      iec61032Use("Fig. 2", "Test Probe B, articulated test finger"),
      { standard: "IEC 60529", clause: "IP2X", test: "protection against access by a finger" },
      { standard: "IEC 61010-1:2010+AMD1:2016", clause: "6.2.2", test: "jointed test finger (Fig. B.2)" },
    ],
    supplied: inspectionReport,
  },
  "test-probe-b-test-finger-fig-2-with-measuring-unit": {
    standard: "IEC 61032 / IEC 60529",
    figure: "Fig. 2",
    probeCode: "B",
    definition:
      "Articulated Test Probe B supplied with a force measuring unit so the 10 N test force can be read during access testing.",
    dimensions: [
      { parameter: "Finger diameter", value: "12 mm", tolerance: "0 / -0.05" },
      { parameter: "Finger length from stop face", value: "80 mm", tolerance: "+/- 0.2" },
      { parameter: "Stop face diameter", value: "50 mm", tolerance: "+/- 0.2" },
      { parameter: "Guard diameter", value: "75 mm", tolerance: "+/- 0.2" },
      { parameter: "Distance to stop face", value: "180 mm", tolerance: "+/- 0.2" },
      { parameter: "Guard thickness", value: "5 mm", tolerance: "+/- 0.5" },
      { parameter: "Finger section lengths", value: "20 / 30 / 60 / 80 mm", tolerance: "20 mm: 0 / -0.05; 30, 60 and 80 mm: +/- 0.2" },
      { parameter: "Joint rotation", value: "90 deg in one direction, same plane for both joints", tolerance: "0 / +10 deg" },
      { parameter: "Tip radii", value: "R2 and R4 mm", tolerance: "+/- 0.05" },
      { parameter: "Force measuring unit", value: "Supplied with probe", tolerance: "On request" },
    ],
    materials: [
      { part: "Finger", material: "Stainless steel / brass" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testConditions: [
      { parameter: "Test duration", value: "1 min (IEC 60529 cl. 12.2)" },
    ],
    testForce: "10 N (IEC 61032 Table 1)",
    usedIn: [
      iec61032Use("Fig. 2", "Test Probe B with applied-force measurement"),
      { standard: "IEC 60529", clause: "IP2X", test: "protection against access by a finger" },
      { standard: "IEC 61010-1:2010+AMD1:2016", clause: "6.2.2", test: "jointed test finger (Fig. B.2)" },
      { standard: "IEC 61010-1:2010+AMD1:2016", clause: "7.1", test: "means of measuring force with the supplied measuring unit" },
    ],
    supplied: "Dimensional inspection report and force measuring unit documentation",
  },
  "white-stainless-steel-ip3x-test-probe-c-as-per-iec-60529-and-61032": {
    standard: "IEC 61032 / IEC 60529",
    figure: "Fig. 3",
    probeCode: "C",
    definition:
      "2.5 mm spherical-ended rod that verifies small tools cannot reach hazardous parts.",
    dimensions: [
      { parameter: "Rod diameter", value: "2.5 mm", tolerance: "+0.05 / 0" },
      { parameter: "Rod length", value: "100 mm", tolerance: "+/- 0.2" },
      { parameter: "Stop sphere diameter", value: "35 mm", tolerance: "+/- 0.2" },
      { parameter: "Handle diameter", value: "10 mm", tolerance: "As per standard" },
      { parameter: "Handle length", value: "approximately 100 mm", tolerance: "As per standard" },
      { parameter: "Edges", value: "free from burrs", tolerance: "not applicable" },
    ],
    materials: [
      { part: "Handle and Stop Sphere", material: "Insulating Material" },
      { part: "Rod", material: "Stainless Steel" },
    ],
    testConditions: [
      { parameter: "Test duration", value: "1 min (IEC 60529 cl. 12.2)" },
    ],
    testForce: "3 N (IEC 61032 Table 1)",
    usedIn: [
      iec61032Use("Fig. 3", "Test Probe C"),
      { standard: "IEC 60529", clause: "IP3X", test: "protection against access by a tool" },
    ],
    supplied: inspectionReport,
  },
  "ip4x-test-probe-d-as-per-iec-60529-and-61032": {
    standard: "IEC 61032 / IEC 60529",
    figure: "Fig. 4",
    probeCode: "D",
    definition:
      "1.0 mm test wire that verifies thin wires cannot reach hazardous live or moving parts.",
    dimensions: [
      { parameter: "Wire diameter", value: "1.0 mm", tolerance: "+0.05 / 0" },
      { parameter: "Wire length", value: "100 mm", tolerance: "+/- 0.2" },
      { parameter: "Stop sphere diameter", value: "35 mm", tolerance: "+/- 0.2" },
      { parameter: "Handle diameter", value: "10 mm", tolerance: "As per standard" },
      { parameter: "Handle length", value: "approximately 100 mm", tolerance: "As per standard" },
    ],
    materials: [
      { part: "Wire", material: "Stainless steel" },
      { part: "Handle and stop sphere", material: "Insulating Material" },
    ],
    testConditions: [
      { parameter: "Test duration", value: "1 min (IEC 60529 cl. 12.2)" },
    ],
    testForce: "1 N (IEC 61032 Table 1)",
    usedIn: [
      iec61032Use("Fig. 4", "Test Probe D"),
      { standard: "IEC 60529", clause: "IP4X", test: "protection against access by a wire" },
    ],
    supplied: inspectionReport,
  },
  "test-probe-1-sphere-50mm-fig-5": {
    standard: "IEC 61032",
    figure: "Fig. 5",
    probeCode: "1",
    definition:
      "Handle-less rigid 50 mm sphere object probe for verifying protection against ingress of solid foreign objects 50 mm in diameter or greater.",
    dimensions: [
      { parameter: "Sphere diameter", value: "50 mm", tolerance: "+0.05 / 0" },
      { parameter: "Construction", value: "rigid sphere, no handle", tolerance: "not applicable" },
    ],
    materials: [{ part: "Sphere", material: "Rigid metal" }],
    testConditions: [
      { parameter: "Test duration", value: "As specified in the applicable product standard" },
    ],
    testForce: "50 N (IEC 61032 Table 1)",
    usedIn: [
      iec61032Use("Fig. 5", "Test Probe 1, object probe for ingress of solid foreign objects 50 mm or greater"),
      { standard: "IEC 60529", clause: "IP1X", test: "protection against ingress of solid foreign objects 50 mm in diameter or greater" },
    ],
    supplied: inspectionReport,
  },
  "test-probe-2-sphere-12-5-mm-fig-6": {
    standard: "IEC 61032",
    figure: "Fig. 6",
    probeCode: "2",
    definition:
      "Handle-less rigid 12.5 mm sphere object probe for verifying protection against ingress of solid foreign objects 12.5 mm in diameter or greater.",
    dimensions: [
      { parameter: "Sphere diameter", value: "12.5 mm", tolerance: "+0.2 / 0" },
      { parameter: "Construction", value: "rigid sphere, no handle", tolerance: "not applicable" },
    ],
    materials: [{ part: "Sphere", material: "Rigid Metal" }],
    testConditions: [
      { parameter: "Test duration", value: "As specified in the applicable product standard" },
    ],
    testForce: "30 N (IEC 61032 Table 1)",
    usedIn: [
      iec61032Use("Fig. 6", "Test Probe 2, 12.5 mm object probe for ingress protection"),
      { standard: "IEC 60529", clause: "IP2X", test: "protection against ingress of solid foreign objects 12.5 mm in diameter or greater" },
    ],
    supplied: inspectionReport,
  },
  "test-probe-11-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 7",
    probeCode: "11",
    definition:
      "Rigid unjointed test finger with a 50 mm stop face for checking access to hazardous parts.",
    dimensions: [
      { parameter: "Finger diameter", value: "12 mm", tolerance: "0 / -0.05" },
      { parameter: "Finger length", value: "80 mm", tolerance: "+/- 0.2" },
      { parameter: "Stop face diameter", value: "50 mm", tolerance: "+/- 0.2" },
      { parameter: "Stop face thickness", value: "5 mm", tolerance: "+/- 0.5" },
      { parameter: "Tip section length", value: "20 mm", tolerance: "0 / -0.05" },
      { parameter: "Tip profile", value: "as Fig. 2", tolerance: "per Fig. 2" },
    ],
    materials: [
      { part: "Finger", material: "Stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "IEC 61032 Table 1: 50 N; IEC 61010-1 clause 6.2.2: 10 N",
    usedIn: [
      iec61032Use("Fig. 7", "Test Probe 11, rigid test finger"),
      { standard: "IEC 61010-1:2010+AMD1:2016", clause: "6.2.2", test: "rigid test finger (Fig. B.1), apply 10 N" },
    ],
    supplied: inspectionReport,
  },
  "test-probe-12-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 8",
    probeCode: "12",
    definition:
      "Long cylindrical test pin that verifies a tool cannot touch hazardous live or moving parts.",
    dimensions: [
      { parameter: "Pin diameter", value: "4 mm", tolerance: "+/- 0.05" },
      { parameter: "Pin length", value: "50 mm", tolerance: "+/- 0.15" },
      { parameter: "Guard diameter", value: "25 mm", tolerance: "+/- 0.2" },
      { parameter: "Guard thickness", value: "4 mm", tolerance: "+/- 0.05" },
      { parameter: "Handle diameter", value: "10 mm", tolerance: "As per standard" },
      { parameter: "Handle length", value: "20 mm", tolerance: "As per standard" },
    ],
    materials: [
      { part: "Pin", material: "Hardened stainless steel" },
      { part: "Handle and guard", material: "Insulating Material" },
    ],
    testForce: "Without appreciable force",
    usedIn: [iec61032Use("Fig. 8", "Test Probe 12, long test pin")],
    supplied: inspectionReport,
  },
  "test-probe-13-short-test-pin-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 9",
    probeCode: "13",
    definition:
      "Short conical test pin used to verify protection against access to hazardous live parts in class 0 and class II equipment.",
    dimensions: [
      { parameter: "Pin diameter at guard", value: "4 mm", tolerance: "0 / -0.05" },
      { parameter: "Pin diameter at tip", value: "3 mm", tolerance: "0 / -0.05" },
      { parameter: "Pin length", value: "15 mm", tolerance: "0 / -0.1" },
      { parameter: "Guard diameter", value: "25 mm", tolerance: "+/- 0.2" },
      { parameter: "Guard thickness", value: "4 mm", tolerance: "As per standard" },
      { parameter: "Handle diameter", value: "10 mm", tolerance: "As per standard" },
      { parameter: "Handle length", value: "20 mm", tolerance: "As per standard" },
    ],
    materials: [
      { part: "Pin", material: "Hardened stainless steel" },
      { part: "Handle and guard", material: "Insulating Material" },
    ],
    testForce: "Without appreciable force",
    usedIn: [iec61032Use("Fig. 9", "Test Probe 13, short conical test pin")],
    supplied: inspectionReport,
  },
  "test-probe-14-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 10",
    probeCode: "14",
    definition:
      "Flat test bar used to check that socket-outlet shutters do not permit access to live parts.",
    dimensions: [
      { parameter: "Bar width", value: "3 mm", tolerance: "+0.03 / 0" },
      { parameter: "Bar thickness", value: "1 mm", tolerance: "+0.015 / 0" },
      { parameter: "Bar length", value: "80 mm", tolerance: "+/- 0.5" },
      { parameter: "Tip radius", value: "R 0.2 mm", tolerance: "+/- 0.05" },
    ],
    materials: [
      { part: "Bar", material: "Hardened stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "20 N (IEC 61032 Table 1)",
    usedIn: [iec61032Use("Fig. 10", "Test Probe 14, socket-outlet shutter test")],
    supplied: inspectionReport,
  },
  "test-probe-17-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 11",
    probeCode: "17",
    definition:
      "Fine 0.5 mm test wire used to check electrical toys for access to hazardous live parts.",
    dimensions: [
      { parameter: "Wire diameter", value: "0.5 mm", tolerance: "0 / -0.05" },
    ],
    materials: [
      { part: "Wire", material: "Hardened stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "Without appreciable force",
    usedIn: [iec61032Use("Fig. 11", "Test Probe 17, fine-wire access test")],
    supplied: inspectionReport,
  },
  "test-probe-18-small-finger-probe-dia-8-6mm": {
    standard: "IEC 61032",
    figure: "Fig. 12",
    probeCode: "18",
    definition:
      "8.6 mm small finger probe used to assess protection against access by children over 36 months and under 14 years.",
    dimensions: [
      { parameter: "Finger diameter", value: "8.6 mm", tolerance: "+/- 0.1" },
      { parameter: "Finger length", value: "57.9 mm", tolerance: "+/- 0.15" },
      { parameter: "Collar section", value: "101.6 mm", tolerance: "+/- 0.3" },
      { parameter: "Handle extension length", value: "451.6 mm", tolerance: "+/- 0.8" },
      { parameter: "Handle extension diameter", value: "38.1 mm", tolerance: "+/- 0.3" },
      { parameter: "Tip radius", value: "R4.3 mm", tolerance: "+/- 0.05" },
      { parameter: "Collar diameter", value: "38.4 mm", tolerance: "+/- 0.3" },
      { parameter: "Joints", value: "two joints, 90 deg each", tolerance: "As per standard" },
    ],
    materials: [
      { part: "Finger", material: "Hardened stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "10 N (IEC 61032 Table 1)",
    usedIn: [iec61032Use("Fig. 12", "Test Probe 18, small finger access test")],
    supplied: inspectionReport,
  },
  "test-probe-19-small-finger-probe-dia-5-6mm": {
    standard: "IEC 61032",
    figure: "Fig. 13",
    probeCode: "19",
    definition:
      "5.6 mm small finger probe used to assess protection against access by children 36 months or under.",
    dimensions: [
      { parameter: "Finger diameter", value: "5.6 mm", tolerance: "+/- 0.1" },
      { parameter: "Finger length", value: "44 mm", tolerance: "+/- 0.15" },
      { parameter: "Tip radius", value: "R 2.8 mm", tolerance: "+/- 0.05" },
      { parameter: "Collar section", value: "101.6 mm", tolerance: "+/- 0.3" },
      { parameter: "Handle extension length", value: "464.3 mm", tolerance: "+/- 0.8" },
      { parameter: "Handle extension diameter", value: "25.4 mm", tolerance: "+/- 0.2" },
      { parameter: "Collar diameter", value: "25.9 mm", tolerance: "+/- 0.2" },
      { parameter: "Joints", value: "two joints, 90 deg each", tolerance: "As per standard" },
    ],
    materials: [
      { part: "Finger", material: "Hardened stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "10 N (IEC 61032 Table 1)",
    usedIn: [iec61032Use("Fig. 13", "Test Probe 19, small finger access test")],
    supplied: inspectionReport,
  },
  "test-probe-31-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 14",
    probeCode: "31",
    definition:
      "Tapered test cone used to verify access to hazardous mechanical parts of food waste disposal units.",
    dimensions: [
      { parameter: "Cone large diameter", value: "110 mm", tolerance: "+/- 0.2" },
      { parameter: "Cone small diameter", value: "60 mm", tolerance: "+/- 0.2" },
      { parameter: "Shaft diameter", value: "25 mm", tolerance: "+/- 0.2" },
      { parameter: "Shaft length", value: "80 mm", tolerance: "+/- 0.2" },
      { parameter: "Overall length", value: "150 mm", tolerance: "+/- 0.2" },
    ],
    materials: [{ part: "Probe", material: notMentionedInStandard }],
    testForce: "50 N (IEC 61032 Table 1)",
    usedIn: [iec61032Use("Fig. 14", "Test Probe 31, food waste disposal grinder access test")],
    supplied: inspectionReport,
  },
  "test-probe-32-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 15",
    probeCode: "32",
    definition:
      "25 mm diameter metal rod used to verify fan guards prevent access to hazardous moving parts; the standard does not define the rod length or a handle.",
    dimensions: [
      { parameter: "Rod diameter", value: "25 mm", tolerance: "+/- 0.1" },
      { parameter: "Construction", value: "metal rod", tolerance: "not applicable" },
    ],
    materials: [
      { part: "Rod", material: "Metal" },
      { part: "Handle", material: "STE addition; not specified by IEC 61032" },
    ],
    testForce: "30 N (IEC 61032 Table 1)",
    usedIn: [iec61032Use("Fig. 15", "Test Probe 32, fan guard access test")],
    supplied: inspectionReport,
  },
  "test-probe-41-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 16",
    probeCode: "41",
    definition:
      "IEC 61032 Probe 41, Ø30, used to verify protection against access to hazardous hot or glowing parts.",
    dimensions: [
      { parameter: "Body diameter", value: "50 mm", tolerance: "+/- 0.2" },
      { parameter: "Body length", value: "80 mm", tolerance: "+/- 1" },
      { parameter: "Metal rod diameter", value: "30 mm", tolerance: "+/- 0.05" },
      { parameter: "Metal rod length", value: "80 mm", tolerance: "+/- 0.2" },
      { parameter: "Conical tip length", value: "21.5 mm", tolerance: "0 / -0.05" },
    ],
    materials: [
      { part: "Body", material: notMentionedInStandard },
      { part: "Rod and conical tip", material: "Metal" },
    ],
    testForce: "Without appreciable force",
    usedIn: [iec61032Use("Fig. 16", "IEC 61032 clause 6.2.4, access to hazardous hot or glowing parts")],
    supplied: inspectionReport,
  },
  "test-probe-43-as-per-iec-61032": {
    standard: "IEC 61032",
    figure: "Fig. 17",
    probeCode: "43",
    definition:
      "Flat metal bar used to verify that visibly glowing radiant heaters do not allow access to hot surfaces.",
    dimensions: [
      { parameter: "Bar width", value: "50 mm", tolerance: "+/- 0.15" },
      { parameter: "Bar thickness", value: "5 mm", tolerance: "+/- 0.05" },
    ],
    materials: [
      { part: "Bar", material: "Stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "Without appreciable force",
    usedIn: [iec61032Use("Fig. 17", "Test Probe 43, radiant heater access test")],
    supplied: inspectionReport,
  },
  "4-mm-x-100-mm-test-pin-iec-61010-1-cl-6-2-3": {
    standard: "IEC 61010-1:2010+AMD1:2016",
    figure: "Not an IEC 61032 figure",
    probeCode: "4 mm pin",
    definition:
      "Freely hanging 4 mm metal pin used to check that openings above live parts do not permit access.",
    dimensions: [
      { parameter: "Pin diameter", value: "4 mm", tolerance: "not specified in clause 6.2.3" },
      { parameter: "Pin length", value: "100 mm", tolerance: "not specified in clause 6.2.3" },
      { parameter: "Application", value: "hung freely", tolerance: "no applied force" },
    ],
    materials: [
      { part: "Pin", material: "Stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "Hung freely, no applied force",
    usedIn: [
      {
        standard: "IEC 61010-1:2010+AMD1:2016",
        clause: "6.2.3",
        test: "openings above live parts",
      },
    ],
    supplied: inspectionReport,
  },
  "3-mm-test-pin-iec-61010-1-cl-6-2-4": {
    standard: "IEC 61010-1:2010+AMD1:2016",
    figure: "Not an IEC 61032 figure",
    probeCode: "3 mm pin",
    definition:
      "3 mm metal pin used in openings for pre-set controls to verify access protection is maintained.",
    dimensions: [
      { parameter: "Pin diameter", value: "3 mm", tolerance: "not specified in clause 6.2.4" },
      { parameter: "Pin length", value: "100 mm", tolerance: "As per drawing" },
      { parameter: "Application", value: "openings for pre-set controls", tolerance: "not applicable" },
    ],
    materials: [
      { part: "Pin", material: "Stainless steel" },
      { part: "Handle", material: "Insulating Material" },
    ],
    testForce: "Applied by hand; clause 6.2.4 states no numerical force",
    usedIn: [
      {
        standard: "IEC 61010-1:2010+AMD1:2016",
        clause: "6.2.4",
        test: "openings for pre-set controls",
      },
    ],
    supplied: inspectionReport,
  },
};
