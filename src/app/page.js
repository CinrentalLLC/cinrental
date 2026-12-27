import { readFileSync } from "node:fs";
import { join } from "node:path";
import HomePage from "@/components/HomePage";

export const metadata = {
  alternates: { canonical: "/" },
};

const localBusinessJsonLd = readFileSync(
  join(process.cwd(), "src/seo/localbusiness.jsonld"),
  "utf8",
);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: localBusinessJsonLd }}
      />
      <HomePage />
    </>
  );
}
