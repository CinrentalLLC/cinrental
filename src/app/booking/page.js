"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BookingPage() {
  const [items, setItems] = useState([]);
  const [step, setStep] = useState("review");
  const [sending, setSending] = useState(false);

  const [rentalInfo, setRentalInfo] = useState({
    startDate: "",
    endDate: "",
    rentalDays: 1,
  });

  const [client, setClient] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("bookingItems")) || [];
    setItems(savedItems);
  }, []);

  const calculateRentalDays = (start, end) => {
    if (!start || !end) return 1;

    const startDate = new Date(start);
    const endDate = new Date(end);

    const difference = endDate - startDate;
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    return days > 0 ? days : 1;
  };

  const handleDateChange = (field, value) => {
    const updatedInfo = {
      ...rentalInfo,
      [field]: value,
    };

    const days = calculateRentalDays(
      field === "startDate" ? value : updatedInfo.startDate,
      field === "endDate" ? value : updatedInfo.endDate
    );

    updatedInfo.rentalDays = days;
    setRentalInfo(updatedInfo);
  };

  const totalPrice = items.reduce((total, item) => {
    return (
      total +
      Number(item.dailyPrice || 0) *
        Number(item.qty || 0) *
        Number(rentalInfo.rentalDays || 1)
    );
  }, 0);

  const removeItem = (name) => {
    const updated = items.filter((item) => item.name !== name);
    setItems(updated);
    localStorage.setItem("bookingItems", JSON.stringify(updated));
  };

  const clearBooking = () => {
    localStorage.removeItem("bookingItems");
    setItems([]);
  };

  const buildMessage = (type) => {
    const itemList = items
      .map((item) => {
        const lineTotal =
          Number(item.dailyPrice || 0) *
          Number(item.qty || 0) *
          Number(rentalInfo.rentalDays || 1);

        return `${item.name} | Qty: ${item.qty} | $${item.dailyPrice}/day | Total: $${lineTotal}`;
      })
      .join("\n");

    return `
Cin Rental ${type}

Name: ${client.name}
Phone: ${client.phone}
Email: ${client.email}

Rental Start Date: ${rentalInfo.startDate}
Rental End Date: ${rentalInfo.endDate}
Rental Days: ${rentalInfo.rentalDays}

Selected Items:
${itemList}

Estimated Total: $${totalPrice}

Message:
${client.message}
`;
  };

  const sendRequest = async (type) => {
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: client.name,
          phone: client.phone,
          email: client.email,
          projectType: type,
          message: buildMessage(type),
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Request was sent successfully!");
        clearBooking();
        setStep("review");
      } else {
        alert("Failed to send request.");
      }
    } catch (error) {
      alert("Something went wrong.");
    }

    setSending(false);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "14px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, #5a2d0c 0%, #1a0f08 60%, #000 100%)",
        color: "white",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          ← Back Home
        </Link>

        <h1>CHECK OUT / QUOTE</h1>

        <button
          onClick={clearBooking}
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.3)",
            color: "white",
            padding: "8px 14px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>

      {step === "review" && (
        <>
          {items.length === 0 ? (
            <div style={{ textAlign: "center", marginTop: "100px" }}>
              <h2>No items selected</h2>
              <p style={{ opacity: 0.8 }}>Please add rental equipment first.</p>
            </div>
          ) : (
            <div style={{ maxWidth: "900px", margin: "0 auto" }}>
              {items.map((item) => {
                const itemTotal =
                  Number(item.dailyPrice || 0) *
                  Number(item.qty || 0) *
                  Number(rentalInfo.rentalDays || 1);

                return (
                  <div
                    key={item.name}
                    style={{
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "14px",
                      padding: "18px",
                      marginBottom: "18px",
                      background: "rgba(255,255,255,0.05)",
                    }}
                  >
                    <h2>{item.name}</h2>
                    <p>Quantity: {item.qty}</p>
                    <p>${item.dailyPrice} / day</p>
                    <p>
                      Item Total: ${itemTotal} for {rentalInfo.rentalDays} day
                      {rentalInfo.rentalDays > 1 ? "s" : ""}
                    </p>

                    <button
                      onClick={() => removeItem(item.name)}
                      style={{
                        marginTop: "10px",
                        padding: "8px 14px",
                        background: "#991b1b",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: "30px",
                  padding: "25px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <label>Rental Start Date</label>
                <input
                  type="date"
                  value={rentalInfo.startDate}
                  onChange={(e) =>
                    handleDateChange("startDate", e.target.value)
                  }
                  style={inputStyle}
                />

                <label>Rental End Date</label>
                <input
                  type="date"
                  value={rentalInfo.endDate}
                  onChange={(e) => handleDateChange("endDate", e.target.value)}
                  style={inputStyle}
                />

                <h3>
                  Rental Days: {rentalInfo.rentalDays} day
                  {rentalInfo.rentalDays > 1 ? "s" : ""}
                </h3>

                <h2>Estimated Total: ${totalPrice}</h2>

                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginTop: "20px",
                  }}
                >
                  <button
                    onClick={() => setStep("checkout")}
                    style={{
                      flex: 1,
                      minWidth: "220px",
                      padding: "16px",
                      background: "linear-gradient(45deg, #22c55e, #16a34a)",
                      color: "white",
                      border: "none",
                      borderRadius: "12px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      fontSize: "16px",
                    }}
                  >
                    CHECK OUT
                  </button>

                  <button
                    onClick={() => setStep("quote")}
                    style={{
                      flex: 1,
                      minWidth: "220px",
                      padding: "16px",
                      background: "linear-gradient(45deg, #f5c542, #ffb300)",
                      color: "black",
                      border: "none",
                      borderRadius: "12px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      fontSize: "16px",
                    }}
                  >
                    ASK FOR PACKAGE QUOTE
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {(step === "checkout" || step === "quote") && (
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            marginTop: "30px",
            background: "rgba(255,255,255,0.05)",
            padding: "30px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>
            {step === "checkout" ? "Complete Check Out" : "Request Package Quote"}
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            value={client.name}
            onChange={(e) => setClient({ ...client, name: e.target.value })}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={client.phone}
            onChange={(e) => setClient({ ...client, phone: e.target.value })}
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email"
            value={client.email}
            onChange={(e) => setClient({ ...client, email: e.target.value })}
            style={inputStyle}
          />

          <textarea
            placeholder="Project details or additional notes..."
            value={client.message}
            onChange={(e) => setClient({ ...client, message: e.target.value })}
            rows={5}
            style={inputStyle}
          />

          <button
            disabled={sending}
            onClick={() =>
              sendRequest(
                step === "checkout" ? "CHECK OUT" : "PACKAGE QUOTE REQUEST"
              )
            }
            style={{
              width: "100%",
              padding: "16px",
              background:
                step === "checkout"
                  ? "linear-gradient(45deg, #22c55e, #16a34a)"
                  : "linear-gradient(45deg, #f5c542, #ffb300)",
              color: step === "checkout" ? "white" : "black",
              border: "none",
              borderRadius: "12px",
              fontWeight: "bold",
              cursor: sending ? "not-allowed" : "pointer",
              fontSize: "16px",
              marginTop: "10px",
              opacity: sending ? 0.7 : 1,
            }}
          >
            {sending
              ? "SENDING..."
              : step === "checkout"
              ? "SEND CHECK OUT"
              : "SEND QUOTE REQUEST"}
          </button>
        </div>
      )}
    </main>
  );
}