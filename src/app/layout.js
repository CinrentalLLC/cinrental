import { Cinzel, Manrope } from "next/font/google";
import SiteFrame from "@/components/SiteFrame";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.cinrental.com"),
  title: {
    default: "Camera, Lens & Lighting Rental in Los Angeles | Cin Rental",
    template: "%s | Cin Rental",
  },
  description:
    "Professional cinema equipment rentals, studio rentals, and production support for filmmakers and creative teams in North Hollywood, Los Angeles.",
  applicationName: "Cin Rental",
  openGraph: {
    title: "Camera, Lens & Lighting Rental in Los Angeles | Cin Rental",
    description:
      "Cinema cameras, lenses, lighting, grip, sound, monitors, studio rentals, and production support in Los Angeles.",
    url: "https://www.cinrental.com",
    siteName: "Cin Rental",
    type: "website",
    images: [{ url: "/film-set-rental-los-angeles.jpg", alt: "Cin Rental film set in Los Angeles" }],
  },
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${manrope.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.toggle('motion',!window.matchMedia('(prefers-reduced-motion: reduce)').matches)",
          }}
        />
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
