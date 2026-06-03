"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ProductionPage() {
  const [itemsCount, setItemsCount] = useState(0);

  useEffect(() => {
    const updateQuoteCount = () => {
      const items =
        JSON.parse(localStorage.getItem("bookingItems")) || [];

      const total = items.reduce(
        (sum, item) => sum + Number(item.qty || 0),
        0
      );

      setItemsCount(total);
    };

    updateQuoteCount();

    window.addEventListener("storage", updateQuoteCount);
    window.addEventListener("focus", updateQuoteCount);

    return () => {
      window.removeEventListener("storage", updateQuoteCount);
      window.removeEventListener("focus", updateQuoteCount);
    };
  }, []);

  const productions = [
    {
      title: "Short Film Production",
      image: "/short-film-documentary-production.jpg",
      description:
        "Professional short film production services in Los Angeles.",
    },
    {
      title: "Live Event Production",
      image: "/cin-rental-live-event-production.jpg",
      description:
        "Multi-camera live event and concert production solutions.",
    },
    {
      title: "Reality Show Production",
      image: "/reality-show-production-set.jpg",
      description:
        "Reality TV and studio production support for creators and brands.",
    },
    {
      title: "Party & Nightlife Production",
      image: "/party-event-production-nightlife.jpg",
      description:
        "Cinematic nightlife, DJ, and party event production coverage.",
    },
  ];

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
        <Link
          href="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          href="/contact"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Contact
        </Link>
      </div>

      <div
        style={{
          position: "absolute",
          right: "30px",
          top: "65px",
        }}
      >
        <Link href="/booking">
          <button
            style={{
              padding: "10px 22px",
              background:
                itemsCount > 0
                  ? "linear-gradient(45deg, #22c55e, #16a34a)"
                  : "linear-gradient(45deg, #f5c542, #ffb300)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow:
                itemsCount > 0
                  ? "0 0 20px rgba(34,197,94,0.9)"
                  : "none",
            }}
          >
            {itemsCount > 0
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
          <Link
            key={label}
            href={href}
            style={{
              textDecoration: "none",
            }}
          >
            <div
              style={{
                padding: "8px 14px",
                border: "1px solid rgba(255,255,255,0.4)",
                borderRadius: "8px",
                color:
                  label === "Production"
                    ? "#f5c542"
                    : "white",
                fontWeight:
                  label === "Production"
                    ? "bold"
                    : "normal",
                fontSize: "14px",
              }}
            >
              {label}
            </div>
          </Link>
        ))}
      </div>

      <h1
        style={{
          marginTop: "35px",
          fontSize: "54px",
          fontWeight: "bold",
        }}
      >
        Production Services in Los Angeles
      </h1>

      <p
        style={{
          opacity: 0.9,
          marginTop: "10px",
          marginBottom: "35px",
          fontSize: "20px",
        }}
      >
        Cinematic production solutions for films, live events,
        music videos, podcasts, and branded content.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        {productions.map((item) => (
          <div
            key={item.title}
            style={{
              width: "310px",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: "18px",
              overflow: "hidden",
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(6px)",
              boxShadow: "0 0 20px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "240px",
              }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                style={{
                  objectFit: "cover",
                }}
              />
            </div>

            <div
              style={{
                padding: "18px",
              }}
            >
              <h2
                style={{
                  fontSize: "30px",
                  marginBottom: "12px",
                }}
              >
                {item.title}
              </h2>

              <p
                style={{
                  fontSize: "16px",
                  opacity: 0.9,
                  lineHeight: "1.6",
                  minHeight: "80px",
                }}
              >
                {item.description}
              </p>

              <button
                style={{
                  marginTop: "10px",
                  width: "100%",
                  padding: "14px",
                  border: "none",
                  borderRadius: "10px",
                  background:
                    "linear-gradient(45deg, #f5c542, #ffb300)",
                  color: "black",
                  fontWeight: "bold",
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                REQUEST QUOTE
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}