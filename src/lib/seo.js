const SITE_URL = "https://www.cinrental.com";
const SHARE_IMAGE = {
  url: "/film-set-rental-los-angeles.jpg",
  alt: "Cin Rental film set in Los Angeles",
};

export function pageMetadata({ title, description, path, absoluteTitle = false }) {
  const socialTitle = absoluteTitle ? title : `${title} | Cin Rental`;
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "Cin Rental",
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
