"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function LensesPage() {
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [itemsCount, setItemsCount] = useState(0);

  const lenses = [
    {
      img: "/sony-fe-70-200-f2-8-gm-lens-rental-los-angeles.jpg",
      title: "Sony FE 70-200 f/2.8",
      price: 75,
      stock: 1,
    },
    {
      img: "/sony-24-70-f2-8-gm-lens-rental-los-angeles.jpg",
      title: "Sony FE 24-70 f/2.8",
      price: 65,
      stock: 1,
    },
    {
      img: "/sony-fe-pz-28-135mm-f4-lens-rental-los-angeles.jpg",
      title: "Sony FE PZ 28-135mm f/4",
      price: 85,
      stock: 2,
    },
    {
      img: "/sigma-35mm-t1-5-high-speed-prime-lens-rental-los-angeles.jpg",
      title: "Sigma 35mm T1.5 High Speed Prime",
      price: 80,
      stock: 1,
    },
    {
      img: "/sigma-40mm-t1-5-high-speed-prime-lens-rental-los-angeles.jpg",
      title: "Sigma 40mm T1.5 High Speed Prime",
      price: 80,
      stock: 1,
    },
    {
      img: "/sigma-50mm-t1-5-high-speed-prime-lens-rental-los-angeles.jpg",
      title: "Sigma 50mm T1.5 High Speed Prime",
      price: 80,
      stock: 1,
    },
    {
      img: "/sigma-85mm-t1-5-high-speed-prime-lens-rental-los-angeles.jpg",
      title: "Sigma 85mm T1.5 High Speed Prime",
      price: 80,
      stock: 1,
    },
    {
      img: "/metabones-canon-ef-to-sony-e-mount-adapter-rental-los-angeles.jpg",
      title: "Metabones Canon EF to Sony E Mount Adapter",
      price: 25,
      stock: 1,
    },
    {
      img: "/canon-70-200mm-f2-8l-is-usm-rental-los-angeles.jpg",
      title: "Canon 70-200mm",
      price: 75,
      stock: 1,
    },
    {
      img: "/canon-15-35mm-f2-8l-is-usm-rental-los-angeles.jpg",
      title: "Canon 15-35mm",
      price: 65,
      stock: 1,
    },
    {
      img: "/canon-24-70mm-f2-8l-is-usm-rental-los-angeles.jpg",
      title: "Canon 24-70mm",
      price: 65,
      stock: 1,
    },
  ];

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

  const addToBooking = (item) => {
    let existing = JSON.parse(localStorage.getItem("bookingItems")) || [];
    const index = existing.findIndex((cartItem) => cartItem.name === item.title);

    const currentQty = index !== -1 ? Number(existing[index].qty || 0) : 0;
    const newQty = currentQty + Number(quantity);

    if (newQty > item.stock) {
      alert(`Only ${item.stock} ${item.title} available.`);
      return;
    }

    if (index !== -1) {
      existing[index].qty = newQty;
    } else {
      existing.push({
        name: item.title,
        qty: Number(quantity),
        dailyPrice: item.price,
        stock: item.stock,
      });
    }

    localStorage.setItem("bookingItems", JSON.stringify(existing));
    checkItems();
    setSelected(null);
    setQuantity(1);
  };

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
    width: "270px",
    minHeight: "410px",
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

  const availableStyle = {
    display: "inline-block",
    margin: "6px auto 10px",
    padding: "5px 10px",
    borderRadius: "999px",
    background: "rgba(34,197,94,0.18)",
    border: "1px solid rgba(34,197,94,0.55)",
    color: "#22c55e",
    fontSize: "13px",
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

        <Link href="/about-us" style={{ color: "white", textDecoration: "none" }}>
          About Us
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
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        {categories.map(([label, href]) => (
          <Link key={label} href={href} style={{ textDecoration: "none" }}>
            <div
              style={{
                padding: "8px 14px",
                border: "1px solid rgba(255,255,255,0.4)",
                borderRadius: "8px",
                color: label === "Lenses" ? "#f5c542" : "white",
                fontWeight: label === "Lenses" ? "bold" : "normal",
                fontSize: "14px",
              }}
            >
              {label}
            </div>
          </Link>
        ))}
      </div>

      <h1 style={{ marginTop: "35px" }}>Lens Rentals in Los Angeles</h1>

      <p style={{ opacity: 0.85 }}>
        1–3 day lens rentals available. Weekly & package deals by quote.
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
        {lenses.map((item) => (
          <div key={item.title} style={cardStyle}>
            <img
              src={item.img}
              alt={`${item.title} lens rental Los Angeles`}
              style={{
                width: "100%",
                height: "190px",
                objectFit: "cover",
                background: "black",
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
              <h3 style={{ margin: "0 0 8px" }}>{item.title}</h3>

              <p
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                  margin: "0 0 6px",
                  color: "#f5c542",
                }}
              >
                ${item.price} / day
              </p>

              <div style={availableStyle}>Available: {item.stock}</div>

              <p style={{ fontSize: "12px", opacity: 0.8, margin: "0 0 10px" }}>
                Weekly or package? Ask for quote.
              </p>

              {selected === item.title ? (
                <>
                  <label style={{ fontSize: "13px", marginBottom: "6px" }}>
                    Quantity:
                  </label>

                  <input
                    type="number"
                    min="1"
                    max={item.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    style={{
                      width: "65px",
                      padding: "7px",
                      textAlign: "center",
                    }}
                  />

                  <button style={btnStyle} onClick={() => addToBooking(item)}>
                    ADD
                  </button>
                </>
              ) : (
                <button
                  style={btnStyle}
                  onClick={() => {
                    setSelected(item.title);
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