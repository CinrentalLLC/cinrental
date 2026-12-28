"use client";

import Link from "next/link";
import { useState } from "react";
import { departments, formatPrice } from "@/lib/catalog";
import { useQuote } from "@/components/QuoteProvider";
import { TiltCard } from "@/components/useTilt";

function ProductCard({ item }) {
  const { addItem } = useQuote();
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const stock = item.stock == null ? null : Number(item.stock);

  const add = () => {
    const ok = addItem(
      {
        name: item.name,
        dailyPrice: item.dailyPrice,
        stock: item.stock,
        priceLabel: item.priceLabel,
        img: item.img,
      },
      qty
    );
    if (!ok) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <TiltCard tag="article" className="pcard rv">
      <div className={`shot${item.fit === "contain" ? " contain" : ""}`}>
        <img src={encodeURI(item.img)} alt={item.name} />
      </div>
      <div className="pad">
        <h3>
          {item.pageHref ? <Link href={item.pageHref}>{item.name}</Link> : item.name}
        </h3>
        {item.href ? (
          <span className="avail">{item.stockText}</span>
        ) : (
          <p className="price">
            {formatPrice(item)}
            {!item.priceLabel && item.dailyPrice != null && <small> </small>}
          </p>
        )}
        {stock != null && <span className="avail">{stock} available</span>}
        {item.description && <p className="desc">{item.description}</p>}
        {item.note && <p className="desc">{item.note}</p>}
        {!item.href && !item.details && item.dailyPrice != null && (
          <p className="desc">Weekly or package? Ask for quote.</p>
        )}
        {open && item.details && <p className="details">{item.details}</p>}
        {item.href ? (
          <Link className="add" href={item.href} style={{ marginTop: "auto" }}>
            {item.linkLabel || "Browse"}
          </Link>
        ) : (
          <>
            {item.details && (
              <button className="btn gho" type="button" onClick={() => setOpen((value) => !value)}>
                {open ? "Hide details" : "View package"}
              </button>
            )}
            {stock != null && (
              <div className="qty">
                <button type="button" aria-label={`Decrease quantity for ${item.name}`} onClick={() => setQty((value) => Math.max(1, value - 1))}>
                  −
                </button>
                <input
                  aria-label={`Quantity for ${item.name}`}
                  type="number"
                  min="1"
                  max={stock}
                  value={qty}
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    if (!next) return;
                    setQty(Math.min(stock, Math.max(1, next)));
                  }}
                />
                <button type="button" aria-label={`Increase quantity for ${item.name}`} onClick={() => setQty((value) => Math.min(stock, value + 1))}>
                  +
                </button>
              </div>
            )}
            <button className={`add${added ? " done" : ""}`} type="button" onClick={add}>
              {added ? "Added" : item.dailyPrice == null && !item.details ? "Request quote" : "Add to quote"}
            </button>
          </>
        )}
      </div>
    </TiltCard>
  );
}

const switches = departments.flatMap((item) =>
  item.title === "Monitors"
    ? [item, { title: "Accessories", href: "/camera-accessories" }]
    : [item]
);

export default function CatalogView({ eyebrow, title, lead, active, items }) {
  return (
    <main className="subpage">
      <div className="wrap">
        <header className="page-hero">
          <div className="sec-head">
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
          </div>
          <div className="chips" aria-label="Departments">
            {switches.map((item) => (
              <Link key={item.href} href={item.href} className={`chip${item.title === active ? " on" : ""}`}>
                {item.title}
              </Link>
            ))}
          </div>
        </header>
        <div className="catalog">
          {items.map((item) => (
            <ProductCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </main>
  );
}
