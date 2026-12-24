"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, isPriced } from "@/lib/catalog";
import { useQuote } from "@/components/QuoteProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function rentalDays(start, end) {
  if (!start || !end) return 1;
  const difference = new Date(end) - new Date(start);
  const days = Math.ceil(difference / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 1;
}

export default function BookingView() {
  const { items, ready, removeItem, clear, setQty } = useQuote();
  const [step, setStep] = useState("review");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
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

  const changeDate = (field, value) => {
    const next = { ...rentalInfo, [field]: value };
    next.rentalDays = rentalDays(
      field === "startDate" ? value : next.startDate,
      field === "endDate" ? value : next.endDate
    );
    setRentalInfo(next);
  };

  const days = rentalInfo.rentalDays || 1;
  const priced = items.filter(isPriced);
  const total = priced.reduce(
    (sum, item) => sum + Number(item.dailyPrice) * Number(item.qty || 0) * days,
    0
  );

  const buildMessage = (type) => {
    const lines = items
      .map((item) => {
        if (!isPriced(item)) {
          return `${item.name} | Qty: ${item.qty} | ${formatPrice(item)}`;
        }
        const lineTotal = Number(item.dailyPrice) * Number(item.qty || 0) * days;
        return `${item.name} | Qty: ${item.qty} | $${item.dailyPrice}/day | Total: $${lineTotal}`;
      })
      .join("\n");

    return `Cin Rental ${type}

Name: ${client.name}
Phone: ${client.phone}
Email: ${client.email}

Rental Start Date: ${rentalInfo.startDate}
Rental End Date: ${rentalInfo.endDate}
Rental Days: ${days}

Selected Items:
${lines}

Estimated Total: $${total}

Message:
${client.message}`;
  };

  const sendRequest = async (type) => {
    if (!client.name || !client.email) {
      setError(true);
      setStatus("Name and email are required.");
      return;
    }

    setSending(true);
    setError(false);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: client.name,
          phone: client.phone,
          email: client.email,
          projectType: type,
          dates: [rentalInfo.startDate, rentalInfo.endDate].filter(Boolean).join(" to "),
          message: buildMessage(type),
          items,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setStatus("Request sent. Cin Rental will confirm availability.");
        clear();
        setStep("review");
      } else {
        setError(true);
        setStatus(data.error || "Failed to send request.");
      }
    } catch {
      setError(true);
      setStatus("Something went wrong.");
    }

    setSending(false);
  };

  return (
    <main className="subpage">
      <div className="wrap">
        <header className="page-hero">
          <div className="sec-head">
            <p className="back-link">
              <Link href="/" className="text-link">← Back home</Link>
            </p>
            <span className="eyebrow">North Hollywood</span>
            <h1>Quote</h1>
            <p className="lead">Review the gear you selected, choose dates, and send it to Cin Rental.</p>
          </div>
        </header>

        {!ready ? (
          <p className="lead" style={{ textAlign: "center" }}>Loading your quote…</p>
        ) : items.length === 0 ? (
          <div className="sec-head" style={{ marginTop: 28 }}>
            <h2>No items selected</h2>
            <p className="lead">Add rental equipment first, then come back to send the quote.</p>
            <div className="ctas">
              <Link className="btn pri" href="/cameras">Browse cameras</Link>
              <Link className="btn gho" href="/#rentals">All departments</Link>
            </div>
            {status && <p className={`msg${error ? " bad" : ""}`}>{status}</p>}
          </div>
        ) : step === "review" ? (
          <>
            <div className="booking-list">
              {items.map((item) => {
                const lineTotal = isPriced(item)
                  ? Number(item.dailyPrice) * Number(item.qty || 0) * days
                  : null;
                return (
                  <article className="line rv" key={item.name}>
                    {item.img ? <img src={encodeURI(item.img)} alt="" /> : <span className="ph" />}
                    <div>
                      <h3>{item.name}</h3>
                      <p className="ghost">{formatPrice(item)}</p>
                      {lineTotal != null && (
                        <p className="ghost">
                          Line total ${lineTotal} for {days} day{days > 1 ? "s" : ""}
                        </p>
                      )}
                    </div>
                    <div className="side">
                      <div className="stepper">
                        <button aria-label={`Decrease ${item.name}`} onClick={() => {
                          if (Number(item.qty) <= 1) removeItem(item.name);
                          else setQty(item.name, Number(item.qty) - 1);
                        }}>−</button>
                        <span>{item.qty}</span>
                        <button aria-label={`Increase ${item.name}`} onClick={() => setQty(item.name, Number(item.qty) + 1)}>+</button>
                      </div>
                      <button className="ghost" onClick={() => removeItem(item.name)}>Remove</button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="totalbox rv">
              <div className="two">
                <label>
                  Rental start date
                  <input type="date" value={rentalInfo.startDate} onChange={(event) => changeDate("startDate", event.target.value)} />
                </label>
                <label>
                  Rental end date
                  <input type="date" value={rentalInfo.endDate} onChange={(event) => changeDate("endDate", event.target.value)} />
                </label>
              </div>
              <h3 style={{ marginTop: 8 }}>
                Rental days: {days} day{days > 1 ? "s" : ""}
              </h3>
              <h2 style={{ marginTop: 8 }}>
                {priced.length === 0 ? "Pricing confirmed by quote" : `Estimated total: $${total}`}
              </h2>
              {priced.length !== items.length && priced.length > 0 && (
                <p className="ghost">Packages and services marked by quote are confirmed separately.</p>
              )}
              <div className="row-actions">
                <button className="btn pri" type="button" onClick={() => setStep("checkout")}>Check out</button>
                <button className="btn gho" type="button" onClick={() => setStep("quote")}>Ask for package quote</button>
                <button className="btn gho" type="button" onClick={clear}>Clear</button>
              </div>
            </div>
          </>
        ) : (
          <form
            className="form rv"
            style={{ marginTop: 28 }}
            onSubmit={(event) => {
              event.preventDefault();
              sendRequest(step === "checkout" ? "CHECK OUT" : "PACKAGE QUOTE REQUEST");
            }}
          >
            <h2>{step === "checkout" ? "Complete check out" : "Request package quote"}</h2>
            <label>
              Full name
              <input required value={client.name} onChange={(event) => setClient({ ...client, name: event.target.value })} />
            </label>
            <label>
              Phone
              <input value={client.phone} onChange={(event) => setClient({ ...client, phone: event.target.value })} />
            </label>
            <label>
              Email
              <input type="email" required value={client.email} onChange={(event) => setClient({ ...client, email: event.target.value })} />
            </label>
            <label>
              Project details
              <textarea rows={5} value={client.message} onChange={(event) => setClient({ ...client, message: event.target.value })} />
            </label>
            <div className="row-actions">
              <button className="btn pri" type="submit" disabled={sending}>
                {sending ? "Sending..." : step === "checkout" ? "Send check out" : "Send quote request"}
              </button>
              <WhatsAppButton
                name={client.name}
                phone={client.phone}
                email={client.email}
                projectType={step === "checkout" ? "Check out" : "Package quote"}
                dates={[rentalInfo.startDate, rentalInfo.endDate].filter(Boolean).join(" to ")}
                items={items}
                message={client.message}
              />
              <button className="btn gho" type="button" onClick={() => setStep("review")}>Back</button>
            </div>
            <p className={`msg${error ? " bad" : ""}`} role="status">{status}</p>
          </form>
        )}
      </div>
    </main>
  );
}
