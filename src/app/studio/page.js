"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function StudioPage() {
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [itemsCount, setItemsCount] = useState(0);

  const checkItems = () => {
    const items = JSON.parse(localStorage.getItem("bookingItems")) || [];
    const total = items.reduce((sum, item) => sum + Number(item.qty || 0), 0);
    setItemsCount(total);
  };

  useEffect(() => {
    checkItems();
    window.addEventListener("focus", checkItems);
    return () => window.removeEventListener("focus", checkItems);
  }, []);

  const addToBooking = (title, price) => {
    let existing = JSON.parse(localStorage.getItem("bookingItems")) || [];
    const index = existing.findIndex((item) => item.name === title);

    if (index !== -1) {
      existing[index].qty += Number(quantity);
    } else {
      existing.push({
        name: title,
        qty: Number(quantity),
        dailyPrice: price,
      });
    }

    localStorage.setItem("bookingItems", JSON.stringify(existing));
    checkItems();
    setSelected(null);
    setQuantity(1);
  };

  const hasItems = itemsCount > 0;

  const studioItems = [
    ["/cin-rental-podcast-studio-set.jpg", "Podcast Studio Set", 250],
    ["/cin-rental-edit-studio-color-grading-suite.jpg", "Edit Studio / Color Grading Suite", 300],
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

  const cardStyle = {
    width: "290px",
    minHeight: "390px",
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
        <Link href="/" style={{ color: "white" }}>
          Home
        </Link>

        <Link href="/contact" style={{ color: "white" }}>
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
                color: label === "Studio" ? "#f5c542" : "white",
                fontWeight: label === "Studio" ? "bold" : "normal",
                fontSize: "14px",
              }}
            >
              {label}
            </div>
          </Link>
        ))}
      </div>

      <h1 style={{ marginTop: "35px" }}>Studio Rentals in Los Angeles</h1>

      <p style={{ opacity: 0.85 }}>
        Podcast studio, interview setup, edit room, and color grading suite rentals.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {studioItems.map(([img, title, price]) => (
          <div key={title} style={cardStyle}>
            <img
              src={img}
              alt={`${title} rental Los Angeles`}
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
              <h3 style={{ margin: "0 0 8px", minHeight: "48px" }}>
                {title}
              </h3>

              <p
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                  margin: "0 0 6px",
                  color: "#f5c542",
                }}
              >
                Starting at ${price}
              </p>

              <p
                style={{
                  fontSize: "12px",
                  opacity: 0.8,
                  marginBottom: "18px",
                  minHeight: "36px",
                }}
              >
                Studio rentals may vary by hours, setup, and production needs.
              </p>

              {selected === title ? (
                <>
                  <label style={{ fontSize: "13px", marginBottom: "6px" }}>
                    Quantity:
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    style={{
                      width: "65px",
                      padding: "7px",
                      textAlign: "center",
                      margin: "0 auto 14px",
                    }}
                  />

                  <button
                    style={btnStyle}
                    onClick={() => addToBooking(title, price)}
                  >
                    ADD
                  </button>
                </>
              ) : (
                <button
                  style={btnStyle}
                  onClick={() => {
                    setSelected(title);
                    setQuantity(1);
                  }}
                >
                  SELECT
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}