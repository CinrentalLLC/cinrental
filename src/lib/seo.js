export const SITE_URL = "https://www.cinrental.com";
export const BUSINESS_ID = `${SITE_URL}/#business`;

const SHARE_IMAGE = {
  url: "/film-set-rental-los-angeles.jpg",
  alt: "Cin Rental film set in Los Angeles",
};

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function absoluteUrl(path) {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function cameraProductJsonLd({ name, description, image, path, dailyPrice }) {
  const url = absoluteUrl(path);
  const price = Number(dailyPrice);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: absoluteUrl(image),
    url,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "USD",
      price,
      businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "USD",
        unitCode: "DAY",
      },
      seller: {
        "@id": BUSINESS_ID,
      },
    },
  };
}

export function faqPageJsonLd(faqs, answerText) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answerText(item),
      },
    })),
  };
}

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
