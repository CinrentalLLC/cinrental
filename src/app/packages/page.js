"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const packages = [
  {
    id: "fx6-prime-kit",
    name: "Sony FX6 Cinema Kit – 4x Prime Lens Package",
    image: "/sony-fx6-cinema-kit-4x-prime-lens-package.jpg",
    price: "$280 – $350 / day",
    shortDescription:
      "Professional Sony FX6 cinema package with 4 cinematic prime lenses for narrative filmmaking, commercials, and music videos.",
    details:
      "Includes Sony FX6 Cinema Line Camera, full-frame 4K sensor, dual base ISO 800 / 12800, built-in ND filters, 24mm / 35mm / 50mm / 85mm cinema prime lenses, Atomos external monitor, FX6 top handle, side grip, multiple Sony BP-U batteries, charger, AC power option, CFexpress Type-A cards, card case, RØDE NTG shotgun mic, and XLR input.",
  },
  {
    id: "fx6-run-gun-kit",
    name: "Sony FX6 Run & Gun Kit – Zoom Lens Package",
    image: "/sony-fx6-run-and-gun-zoom-lens-package.jpg",
    price: "$220 – $300 / day",
    shortDescription:
      "Versatile Sony FX6 package with zoom lenses for documentaries, events, interviews, and fast-paced productions.",
    details:
      "Includes Sony FX6 Cinema Line Camera, full-frame 4K sensor, dual base ISO 800 / 12800, built-in ND filters, 2 zoom lenses, fast autofocus, flexible focal range, Atomos external monitor, FX6 top handle, side grip, multiple Sony BP-U batteries, charger, AC power option, CFexpress Type-A cards, card case, RØDE NTG shotgun mic, and XLR input.",
  },
  {
    id: "fx6-full-production-kit",
    name: "Sony FX6 Full Production Kit – Cinema Package",
    image: "/sony-fx6-full-production-kit-cinema-package.jpg",
    price: "$450 – $600 / day",
    shortDescription:
      "Complete cinematic production package with camera, lenses, professional audio, lighting, and tripod.",
    details:
      "Includes Sony FX6 Cinema Line Camera, full-frame 4K sensor, dual base ISO 800 / 12800, built-in ND filters, 4 cinema prime lenses, Atomos external monitor, FX6 top handle, side grip, Sony BP-U batteries, CFexpress media, Sennheiser MKH 416 shotgun mic, boom pole, shock mount, XLR cable, field recorder, monitoring headphones, Aputure light, light modifiers, umbrella, light stands, tube lights, and Sachtler professional tripod.",
  },
  {
    id: "fx3-pz-kit",
    name: "Sony FX3 Cinema Kit – Power Zoom Package",
    image: "/sony-fx3-cinema-kit-power-zoom-package.jpg",
    price: "$130 – $220 / day",
    shortDescription:
      "Compact Sony FX3 cinema package designed for creators, interviews, events, and fast productions.",
    details:
      "Includes Sony FX3 Cinema Line Camera, full-frame 4K sensor, dual base ISO, compact lightweight body, Sony PZ lens, smooth electronic zoom, top handle XLR unit, camera cage / rig, external monitor if included, multiple batteries, charger, USB-C power option, memory cards, card case, RØDE NTG shotgun mic, and XLR input.",
  },
];

export default function PackagesPage() {
  const [openPackage, setOpenPackage] = useState(null);
  const [itemsCount, setItemsCount] = useState(0);

  const checkItems = () => {
    const items = JSON.parse(localStorage.getItem("bookingItems")) || [];
    const total = items.reduce((sum, item) => sum + Number(item.qty || 0), 0);
    setItemsCount(total);
  };

  useEffect(() => {
    checkItems();
    window.addEventListener("focus", checkItems);
    window.addEventListener("pageshow", checkItems);
    document.addEventListener("visibilitychange", checkItems);

    return () => {
      window.removeEventListener("focus", checkItems);
      window.removeEventListener("pageshow", checkItems);
      document.removeEventListener("visibilitychange", checkItems);
    };
  }, []);

  const hasItems = itemsCount > 0;

  const categories = [
    ["Cameras", "/cameras"],
    ["Lenses", "/lenses"],
    ["Lighting", "/lighting"],
    ["Grip", "/grip"],
    ["Sound", "/sound"],
    ["Monitors", "/monitors"],
    ["Production", "/production"],
    ["Packages", "/packages"],
    ["Studio", "/studio"],
  ];

  const cardStyle = {
    width: "290px",
    minHeight: "500px",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: "16px",
    overflow: "hidden",
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    flexDirection: "column",
  };

  const btnStyle = {
    marginTop: "auto",
    padding: "10px 22px",
    background: "linear-gradient(45deg, #f5c542, #ffb300)",
    color: "black",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, #5a2d0c 0%, #1a0f08 60%, #000 100%)",
        color: "white",
        textAlign: "center",
        paddingBottom: "60px",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          paddingTop: "18px",
          paddingBottom: "10px",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>
          Contact
        </Link>
      </div>

      <div style={{ position: "absolute", right: "30px", top: "65px" }}>
        <Link href="/booking">
          <button
            style={{
              padding: "10px 22px",
              background: hasItems
                ? "linear-gradient(45deg, #22c55e, #16a34a)"
                : "linear-gradient(45deg, #f5c542, #ffb300)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: hasItems ? "0 0 20px rgba(34,197,94,0.9)" : "none",
            }}
          >
            {hasItems
              ? `CHECK OUT / QUOTE (${itemsCount})`
              : "CHECK OUT / QUOTE"}
          </button>
        </Link>
      </div>

      <div
        style={{
          marginTop: "25px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        {categories.map(([label, href]) => (
          <Link key={label} href={href} style={{ textDecoration: "none" }}>
            <div
              style={{
                padding: "8px 14px",
                border: "1px solid rgba(255,255,255,0.4)",
                borderRadius: "8px",
                color: label === "Packages" ? "#f5c542" : "white",
                fontWeight: label === "Packages" ? "bold" : "normal",
                fontSize: "14px",
              }}
            >
              {label}
            </div>
          </Link>
        ))}
      </div>

      <h1 style={{ marginTop: "35px" }}>
        Cinema Production Packages in Los Angeles
      </h1>

      <p style={{ opacity: 0.85, maxWidth: "760px", margin: "0 auto" }}>
        Ready-to-shoot camera packages for short films, commercials,
        documentaries, interviews, events, music videos, and full production
        setups.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginTop: "30px",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        {packages.map((pkg) => (
          <div key={pkg.id} style={cardStyle}>
            <img
              src={pkg.image}
              alt={`${pkg.name} rental Los Angeles`}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                padding: "14px",
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
              }}
            >
              <h3 style={{ margin: "0 0 8px", minHeight: "70px" }}>
                {pkg.name}
              </h3>

              <p
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                  margin: "0 0 8px",
                  color: "#f5c542",
                }}
              >
                {pkg.price}
              </p>

              <p
                style={{
                  fontSize: "12px",
                  opacity: 0.85,
                  marginBottom: "14px",
                  lineHeight: "1.5",
                }}
              >
                {pkg.shortDescription}
              </p>

              {openPackage === pkg.id && (
                <p
                  style={{
                    fontSize: "12px",
                    opacity: 0.9,
                    lineHeight: "1.6",
                    textAlign: "left",
                    marginBottom: "14px",
                    borderTop: "1px solid rgba(255,255,255,0.2)",
                    paddingTop: "12px",
                  }}
                >
                  {pkg.details}
                </p>
              )}

              <button
                style={{
                  ...btnStyle,
                  marginBottom: "10px",
                  background:
                    openPackage === pkg.id
                      ? "transparent"
                      : "linear-gradient(45deg, #f5c542, #ffb300)",
                  color: openPackage === pkg.id ? "white" : "black",
                  border:
                    openPackage === pkg.id
                      ? "1px solid rgba(255,255,255,0.5)"
                      : "none",
                }}
                onClick={() =>
                  setOpenPackage(openPackage === pkg.id ? null : pkg.id)
                }
              >
                {openPackage === pkg.id ? "HIDE DETAILS" : "VIEW PACKAGE"}
              </button>

              <Link href="/booking" style={{ textDecoration: "none" }}>
                <button style={btnStyle}>REQUEST PACKAGE QUOTE</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}