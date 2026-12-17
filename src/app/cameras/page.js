"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CamerasPage() {
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [itemsCount, setItemsCount] = useState(0);

  const cameras = [
    {
      img: "/sony-fx6-camera-rental-los-angeles.jpg",
      title: "Sony FX6",
      price: 180,
      stock: 2,
      type: "rental",
    },
    {
      img: "/sony-fx3-camera-rental-los-angeles.jpg",
      title: "Sony FX3",
      price: 120,
      stock: 2,
      type: "rental",
    },
    {
      img: "/blackmagic-pocket-cinema-camera-rental-los-angeles.jpg",
      title: "Blackmagic Pocket Cinema Camera",
      price: 95,
      stock: 1,
      type: "rental",
    },
    {
      img: "/canon-r5-mark-ii-camera-rental-los-angeles.jpg",
      title: "Canon R5 Mark II",
      price: 130,
      stock: 1,
      type: "rental",
    },
    {
      img: "/ptz-optics-producer-4k-camera-system-los-angeles.jpg",
      title: "PTZ Optics Producer 4K",
      price: 150,
      stock: 1,
      type: "rental",
    },
    {
      img: "/camera-accessories-rental-los-angeles.jpg",
      title: "Camera Accessories",
      price: null,
      type: "link",
      href: "/camera-accessories",
      stockText: "5 accessory categories",
      description:
        "Follow focus, matte box, rigs, mounts, cages, batteries, and camera support accessories.",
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

  const renderRentalCard = (item) => (
    <div key={item.title} style={cardStyle}>
      <img
        src={item.img}
        alt={item.title}
        style={{
          width: "100%",
          height: "190px",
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
  );

  const renderLinkCard = (item) => (
    <Link
      key={item.title}
      href={item.href}
      style={{ textDecoration: "none", color: "white" }}
    >
      <div style={cardStyle}>
        <img
          src={item.img}
          alt={item.title}
          style={{
            width: "100%",
            height: "190px",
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
          <h3 style={{ margin: "0 0 8px" }}>{item.title}</h3>

          <div style={availableStyle}>Available: {item.stockText}</div>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.85,
              margin: "0 0 12px",
              lineHeight: "1.5",
            }}
          >
            {item.description}
          </p>

          <button style={btnStyle}>BROWSE ACCESSORIES</button>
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
                color: label === "Cameras" ? "#f5c542" : "white",
                fontWeight: label === "Cameras" ? "bold" : "normal",
                fontSize: "14px",
              }}
            >
              {label}
            </div>
          </Link>
        ))}
      </div>

      <h1 style={{ marginTop: "35px" }}>Camera Rentals in Los Angeles</h1>

      <p style={{ opacity: 0.85 }}>
        1–3 day rentals available. Weekly & package deals by quote.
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
        {cameras.map((item) =>
          item.type === "link" ? renderLinkCard(item) : renderRentalCard(item)
        )}
      </div>
    </main>
  );
}