const SITE_URL = "https://www.cinrental.com";

const pages = [
  { path: "", lastModified: "2026-12-28" },
  { path: "/cameras", lastModified: "2026-12-28" },
  { path: "/cameras/sony-fx6-rental-los-angeles", lastModified: "2026-12-28" },
  { path: "/cameras/sony-fx3-rental-los-angeles", lastModified: "2026-12-28" },
  { path: "/cameras/canon-r5-mark-ii-rental-los-angeles", lastModified: "2026-12-28" },
  { path: "/cameras/blackmagic-pocket-cinema-camera-rental-los-angeles", lastModified: "2026-12-28" },
  { path: "/lenses", lastModified: "2026-12-28" },
  { path: "/lighting", lastModified: "2026-12-28" },
  { path: "/grip", lastModified: "2026-12-28" },
  { path: "/sound", lastModified: "2026-12-28" },
  { path: "/monitors", lastModified: "2026-12-28" },
  { path: "/camera-accessories", lastModified: "2026-12-28" },
  { path: "/packages", lastModified: "2026-12-28" },
  { path: "/custom-set", lastModified: "2026-12-28" },
  { path: "/production", lastModified: "2026-12-28" },
  { path: "/studio", lastModified: "2026-12-28" },
  { path: "/about-us", lastModified: "2026-12-28" },
  { path: "/contact", lastModified: "2026-12-28" },
  { path: "/faq", lastModified: "2026-12-28" },
];

export default function sitemap() {
  return pages.map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
