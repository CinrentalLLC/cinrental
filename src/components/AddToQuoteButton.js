"use client";

import { useState } from "react";
import { useQuote } from "@/components/QuoteProvider";

export default function AddToQuoteButton({ item }) {
  const { addItem } = useQuote();
  const [added, setAdded] = useState(false);

  const add = () => {
    const ok = addItem({
      name: item.name,
      dailyPrice: item.dailyPrice,
      stock: item.stock,
      img: item.img,
    });
    if (!ok) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <button className={`btn pri${added ? " done" : ""}`} type="button" onClick={add}>
      {added ? "Added" : "Add to quote"}
    </button>
  );
}
