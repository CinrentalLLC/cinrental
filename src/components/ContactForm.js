"use client";

import { useState } from "react";
import { contact, formatPrice, projectTypes } from "@/lib/catalog";
import { useQuote } from "@/components/QuoteProvider";
import { Icon } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function quoteText(items) {
  if (!items.length) return "";
  return `Quote list:\n${items
    .map((item) => `- ${item.name} × ${item.qty} · ${formatPrice(item)}`)
    .join("\n")}`;
}

export function ContactForm({ presetType = "" }) {
  const { items } = useQuote();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: presetType || "",
    dates: "",
  });
  const [draft, setDraft] = useState("");
  const [edited, setEdited] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const message = edited ? draft : quoteText(items);

  const update = (event) => {
    const { name, value } = event.target;
    if (name === "message") {
      setEdited(true);
      setDraft(value);
      return;
    }
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    setError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, message, items }),
      });
      const data = await response.json();
      if (data.success) {
        setStatus("Message sent. We’ll reply from Cin Rental shortly.");
        setForm({
          name: "",
          phone: "",
          email: "",
          projectType: presetType || "",
          dates: "",
        });
        setDraft("");
        setEdited(false);
      } else {
        setError(true);
        setStatus(data.error || "Failed to send message. Call (818) 918-8981 or email shiva@cinrental.com.");
      }
    } catch {
      setError(true);
      setStatus("Something went wrong. Call (818) 918-8981 or email shiva@cinrental.com.");
    }

    setLoading(false);
  };

  return (
    <form className="form rv" onSubmit={submit}>
      <div className="two">
        <label>
          Name
          <input name="name" required autoComplete="name" value={form.name} onChange={update} />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" value={form.email} onChange={update} />
        </label>
      </div>
      <div className="two">
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} />
        </label>
        <label>
          Project type
          <select name="projectType" value={form.projectType} onChange={update}>
            <option value="">Select project type</option>
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Shoot dates
        <input name="dates" placeholder="e.g. Jan 12 to Jan 14" value={form.dates} onChange={update} />
      </label>
      <label>
        Your quote list
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Tell us what you need"
          value={message}
          onChange={update}
        />
      </label>
      <div className="form-actions">
        <button className="btn pri" type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send message"}
        </button>
        <WhatsAppButton
          name={form.name}
          phone={form.phone}
          email={form.email}
          projectType={form.projectType}
          dates={form.dates}
          items={items}
          message={edited ? draft : ""}
        />
      </div>
      <p className={`msg${error ? " bad" : ""}`} role="status">
        {status}
      </p>
    </form>
  );
}

export function ContactBand({
  presetType = "",
  title = "Tell us about your shoot",
  eyebrow = "Contact",
  titleAs = "h2",
}) {
  const Title = titleAs;
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className={`sec-head rv${titleAs === "h1" ? " page-hero" : ""}`} id="quote">
          <span className="eyebrow">{eyebrow}</span>
          <Title>{title}</Title>
        </div>
        <div className="cgrid">
          <div className="cards2">
            <a className="ci rv" href={contact.phoneHref}>
              <span className="bubble"><Icon name="phone" /></span>
              <span>
                <small>Call</small>
                <b>{contact.phoneDisplay}</b>
              </span>
            </a>
            {contact.emails.map((email) => (
              <a className="ci rv" href={`mailto:${email}`} key={email}>
                <span className="bubble"><Icon name="mail" /></span>
                <span>
                  <small>Email</small>
                  <b>{email}</b>
                </span>
              </a>
            ))}
            <a className="ci rv" href={contact.maps} target="_blank" rel="noopener noreferrer">
              <span className="bubble"><Icon name="pin" /></span>
              <span>
                <small>Visit · opens Google Maps</small>
                <b>
                  {contact.address[0]}, {contact.address[1]}
                </b>
              </span>
            </a>
          </div>
          <ContactForm presetType={presetType} />
        </div>
      </div>
    </section>
  );
}
