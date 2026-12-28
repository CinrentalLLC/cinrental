export const cameraModels = [
  {
    slug: "sony-fx6-rental-los-angeles",
    name: "Sony FX6",
    title: "Sony FX6 Rental in Los Angeles | Cin Rental",
    description:
      "Rent the Sony FX6 cinema camera from Cin Rental & Production in North Hollywood, Los Angeles. $180 / day. 1–3 day rentals. Weekly and package deals by quote.",
    h1: "Sony FX6 Rental in Los Angeles",
    image: "/sony-fx6-camera-rental-los-angeles.jpg",
    imageAlt: "Sony FX6 cinema camera rental in Los Angeles",
    intro: "Rent the Sony FX6 from Cin Rental & Production in North Hollywood, Los Angeles.",
    dailyRate: "$180 / day",
    packagesHeading: "Sony FX6 packages",
    packagesLead: "The Sony FX6 is also available in ready-to-shoot packages:",
    packages: [
      "Sony FX6 Cinema Kit – 4x Prime Lens Package, $280 – $350 / day. Professional Sony FX6 cinema package with 4 cinematic prime lenses for narrative filmmaking, commercials, and music videos.",
      "Sony FX6 Run & Gun Kit – Zoom Lens Package, $220 – $300 / day. Versatile Sony FX6 package with zoom lenses for documentaries, events, interviews, and fast-paced productions.",
      "Sony FX6 Full Production Kit – Cinema Package, $450 – $600 / day. Complete cinematic production package with camera, lenses, professional audio, lighting, and tripod.",
    ],
    extra: null,
    howToRent: [
      "Add the Sony FX6 or a package to your quote.",
      "Pick your dates and see the estimated total before you send the request.",
      "Our team confirms availability and gets your kit ready in North Hollywood.",
    ],
  },
  {
    slug: "sony-fx3-rental-los-angeles",
    name: "Sony FX3",
    title: "Sony FX3 Rental in Los Angeles | Cin Rental",
    description:
      "Rent the Sony FX3 cinema camera from Cin Rental & Production in North Hollywood, Los Angeles. $120 / day. 1–3 day rentals. Weekly and package deals by quote.",
    h1: "Sony FX3 Rental in Los Angeles",
    image: "/sony-fx3-camera-rental-los-angeles.jpg",
    imageAlt: "Sony FX3 cinema camera rental in Los Angeles",
    intro: "Rent the Sony FX3 from Cin Rental & Production in North Hollywood, Los Angeles.",
    dailyRate: "$120 / day",
    packagesHeading: "Sony FX3 package",
    packagesLead: null,
    packages: [
      "Sony FX3 Cinema Kit – Power Zoom Package, $130 – $220 / day. Compact Sony FX3 cinema package designed for creators, interviews, events, and fast productions.",
    ],
    extra: null,
    howToRent: [
      "Add the Sony FX3 or the package to your quote.",
      "Pick your dates and see the estimated total before you send the request.",
      "Our team confirms availability and gets your kit ready in North Hollywood.",
    ],
  },
  {
    slug: "canon-r5-mark-ii-rental-los-angeles",
    name: "Canon R5 Mark II",
    title: "Canon R5 Mark II Rental in Los Angeles | Cin Rental",
    description:
      "Rent the Canon R5 Mark II from Cin Rental & Production in North Hollywood, Los Angeles. $130 / day. 1–3 day rentals. Weekly and package deals by quote.",
    h1: "Canon R5 Mark II Rental in Los Angeles",
    image: "/canon-r5-mark-ii-camera-rental-los-angeles.jpg",
    imageAlt: "Canon R5 Mark II camera rental in Los Angeles",
    intro: "Rent the Canon R5 Mark II from Cin Rental & Production in North Hollywood, Los Angeles.",
    dailyRate: "$130 / day",
    packagesHeading: null,
    packagesLead: null,
    packages: [],
    extra:
      "Canon lenses listed for rent on our lenses page: Canon 15-35mm, Canon 24-70mm, and Canon 70-200mm. See https://www.cinrental.com/lenses",
    howToRent: [
      "Add the Canon R5 Mark II to your quote.",
      "Pick your dates and see the estimated total before you send the request.",
      "Our team confirms availability and gets your kit ready in North Hollywood.",
    ],
  },
  {
    slug: "blackmagic-pocket-cinema-camera-rental-los-angeles",
    name: "Blackmagic Pocket Cinema Camera",
    title: "Blackmagic Pocket Cinema Camera Rental in Los Angeles | Cin Rental",
    description:
      "Rent the Blackmagic Pocket Cinema Camera from Cin Rental & Production in North Hollywood, Los Angeles. $55 / day. 1–3 day rentals. Weekly and package deals by quote.",
    h1: "Blackmagic Pocket Cinema Camera Rental in Los Angeles",
    image: "/blackmagic-pocket-cinema-camera-rental-los-angeles.jpg",
    imageAlt: "Blackmagic Pocket Cinema Camera rental in Los Angeles",
    intro:
      "Rent the Blackmagic Pocket Cinema Camera from Cin Rental & Production in North Hollywood, Los Angeles.",
    dailyRate: "$55 / day",
    packagesHeading: null,
    packagesLead: null,
    packages: [],
    extra: null,
    howToRent: [
      "Add the Blackmagic Pocket Cinema Camera to your quote.",
      "Pick your dates and see the estimated total before you send the request.",
      "Our team confirms availability and gets your kit ready in North Hollywood.",
    ],
  },
];

export function getCameraModel(slug) {
  return cameraModels.find((model) => model.slug === slug) || null;
}
