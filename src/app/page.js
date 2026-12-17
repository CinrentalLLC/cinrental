"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cinzel } from "next/font/google";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default function Home() {
  const [itemsCount, setItemsCount] = useState(0);
  const [showQuoteHint, setShowQuoteHint] = useState(false);

  useEffect(() => {
    const checkItems = () => {
      const items = JSON.parse(localStorage.getItem("bookingItems")) || [];
      const total = items.reduce((sum, item) => sum + Number(item.qty || 0), 0);
      setItemsCount(total);
    };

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

  const browseBtn = {
    marginTop: "8px",
    padding: "7px 20px",
    background: "transparent",
    color: "white",
    border: "1px solid rgba(255,255,255,0.5)",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  };

  const quoteBtn = {
    padding: "10px 22px",
    background: hasItems
      ? "linear-gradient(45deg, #22c55e, #16a34a)"
      : "linear-gradient(45deg, #f5c542, #ffb300)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: hasItems ? "0 0 20px rgba(34,197,94,0.9)" : "none",
    animation: hasItems ? "pulse 1.2s infinite" : "none",
  };

  const iconBase = {
    fontSize: "24px",
    cursor: "pointer",
  };

  const topCards = [
    ["/los-angeles-cinema-camera-rental.jpg", "CAMERAS", "Cinema camera rental in Los Angeles", "/cameras"],
    ["/cinema-lens-rental-los-angeles.jpg", "LENSES", "Professional cine lenses in LA", "/lenses"],
    ["/film-lighting-rental-los-angeles.jpg", "LIGHTING", "Film lighting rental Los Angeles", "/lighting"],
    ["/grip-equipment-rental-los-angeles.jpg", "GRIP", "Grip equipment rental LA", "/grip"],
  ];

  const bottomCards = [
    ["/sound-equipment-rental-los-angeles.jpg", "SOUND", "Sound equipment rental Los Angeles", "/sound"],
    ["/cin-rental-professional-monitors-production-page.jpg", "MONITORS", "Camera monitors and production display rentals", "/monitors"],
    ["/production-services-los-angeles.jpg", "PRODUCTION", "Full production services in LA", "/production"],
    ["/film-set-rental-los-angeles.jpg", "PACKAGES", "Custom film production packages in Los Angeles", "/packages"],
    ["/studio-podcast-audio-interview-rental-los-angeles.jpg", "STUDIO", "Podcast, interview, and audio studio rentals", "/studio"],
  ];

  const renderCard = ([img, title, desc, link]) => (
    <Link key={title} href={link} style={{ textDecoration: "none", color: "white" }}>
      <div
        style={{
          width: "260px",
          height: "245px",
          border: "1px solid rgba(255,255,255,0.25)",
          borderRadius: "16px",
          overflow: "hidden",
          position: "relative",
          background: "black",
        }}
      >
        <img
          src={img}
          alt={desc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.75)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            padding: "14px",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0))",
            textAlign: "center",
          }}
        >
          <h3 style={{ margin: "0 0 4px" }}>{title}</h3>
          <p style={{ margin: 0, fontSize: "12px", opacity: 0.85 }}>
            {desc}
          </p>

          <button
            style={browseBtn}
            onMouseEnter={(e) => {
              e.target.style.background = "white";
              e.target.style.color = "black";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "white";
            }}
          >
            BROWSE
          </button>
        </div>
      </div>
    </Link>
  );

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, #5a2d0c 0%, #1a0f08 60%, #000 100%)",
        color: "white",
        textAlign: "center",
        paddingBottom: "25px",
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
        <Link href="/about-us" style={{ color: "white", textDecoration: "none" }}>
         About Us
         </Link>

        <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>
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
        {showQuoteHint && !hasItems && (
          <div
            style={{
              position: "absolute",
              bottom: "-38px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(0,0,0,0.85)",
              color: "white",
              padding: "7px 12px",
              borderRadius: "6px",
              fontSize: "13px",
              border: "1px solid rgba(255,255,255,0.25)",
              whiteSpace: "nowrap",
            }}
          >
            Select Items
          </div>
        )}

        <Link href="/booking">
          <button
            style={quoteBtn}
            onMouseEnter={() => {
              if (!hasItems) setShowQuoteHint(true);
            }}
            onMouseLeave={() => setShowQuoteHint(false)}
          >
            {hasItems ? `CHECK OUT / QUOTE (${itemsCount})` : "CHECK OUT / QUOTE"}
          </button>
        </Link>
      </div>

      <img
        src="/logo.png"
        alt="CinRental"
        style={{
          width: "300px",
          margin: "25px auto",
          display: "block",
          filter: "brightness(0) invert(1)",
        }}
      />

      <h1 className={cinzel.className}>
        CINEMA EQUIPMENT RENTALS IN LOS ANGELES
      </h1>

      <p style={{ maxWidth: "700px", margin: "0 auto 20px" }}>
        Professional cinema equipment rentals, studio rentals, and production support for filmmakers and creative teams.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {topCards.map(renderCard)}
      </div>

      <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {bottomCards.map(renderCard)}
      </div>

      <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "20px" }}>
        <a href="https://www.instagram.com/cinrental/" target="_blank" rel="noopener noreferrer" aria-label="Cin Rental on Instagram">
          <FaInstagram aria-hidden="true" style={{ ...iconBase, color: "#E4405F" }} />
        </a>

        <a href="https://www.facebook.com/cinrental" target="_blank" rel="noopener noreferrer" aria-label="Cin Rental on Facebook">
          <FaFacebookF aria-hidden="true" style={{ ...iconBase, color: "#1877F2" }} />
        </a>

        <a href="https://x.com/CinRental" target="_blank" rel="noopener noreferrer" aria-label="Cin Rental on X">
          <FaXTwitter aria-hidden="true" style={{ ...iconBase, color: "#fff" }} />
        </a>

        <a href="https://www.tiktok.com/@cinrental" target="_blank" rel="noopener noreferrer" aria-label="Cin Rental on TikTok">
          <FaTiktok aria-hidden="true" style={{ ...iconBase, color: "#fff" }} />
        </a>

        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Cin Rental on YouTube">
          <FaYoutube aria-hidden="true" style={{ ...iconBase, color: "#FF0000" }} />
        </a>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
      `}</style>
    </main>
  );
}