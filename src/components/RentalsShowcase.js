"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { departments } from "@/lib/catalog";
import { Icon } from "@/components/Icons";
import { useTilt } from "@/components/useTilt";

function RentTile({ item }) {
  const ref = useRef(null);
  useTilt(ref);
  return (
    <article className="rent-card" ref={ref}>
      <Link href={item.href} aria-label={`${item.title}: ${item.blurb}`}>
        <img src={item.img} alt={item.blurb} decoding="async" draggable="false" />
        <span className="shade" />
        <span className="studio-light" aria-hidden="true" />
        <span className="ico">
          <Icon name={item.icon} />
        </span>
        <span className="card-body">
          <span>
            <h3>{item.title}</h3>
            <p>{item.blurb}</p>
          </span>
          <span className="go">
            <Icon name="arrow" />
          </span>
        </span>
      </Link>
    </article>
  );
}

export default function RentalsShowcase() {
  const stageRef = useRef(null);
  const gridRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const grid = gridRef.current;
    const stage = stageRef.current;
    if (!grid || !stage) return undefined;

    const cards = [...grid.querySelectorAll(".rent-card")];
    const desk = window.matchMedia("(min-width: 861px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let shown = 0;

    const layout = () => {
      cards.forEach((card, index) => {
        card.style.transform = "";
        if (desk.matches) {
          const col = index % 3;
          card.style.setProperty("--cy", reduce ? "0deg" : ["3deg", "0deg", "-3deg"][col]);
          card.style.setProperty("--oy", ["12px", "0px", "12px"][col]);
          card.style.setProperty("--spin", "0deg");
          card.style.setProperty("--pop", "1");
        } else {
          card.style.setProperty("--cy", "0deg");
          card.style.setProperty("--oy", "0px");
        }
      });
    };

    const curve = () => {
      if (desk.matches) return;
      const center = grid.scrollLeft + grid.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      cards.forEach((card, index) => {
        const middle = card.offsetLeft + card.offsetWidth / 2;
        const delta = (middle - center) / grid.clientWidth;
        if (Math.abs(delta) < bestDistance) {
          bestDistance = Math.abs(delta);
          best = index;
        }
        const spin = reduce ? 0 : -delta * 14;
        const pop = reduce ? 1 : 1 - Math.min(0.05, Math.abs(delta) * 0.08);
        card.style.setProperty("--spin", `${spin.toFixed(2)}deg`);
        card.style.setProperty("--pop", pop.toFixed(3));
      });
      if (best !== shown) {
        shown = best;
        setActive(best);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(curve);
    };
    const onResize = () => {
      layout();
      curve();
    };

    grid.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desk.addEventListener("change", onResize);
    layout();
    curve();

    return () => {
      cancelAnimationFrame(frame);
      grid.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      desk.removeEventListener("change", onResize);
    };
  }, []);

  const scrollTo = (index) => {
    const card = gridRef.current?.querySelectorAll(".rent-card")[index];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card?.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="rent" id="rentals">
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow">Rentals</span>
          <h2>Everything your set needs</h2>
          <p className="lead">
            Nine departments, one pickup in North Hollywood. Pick a category to see the gear and daily rates.
          </p>
        </div>
        <div className="stage" ref={stageRef}>
          <div className="grid" id="grid" ref={gridRef}>
            {departments.map((item) => (
              <RentTile item={item} key={item.href} />
            ))}
          </div>
        </div>
        <div className="dots" role="tablist" aria-label="Rental departments">
          {departments.map((item, index) => (
            <button
              key={item.href}
              className={index === active ? "on" : ""}
              aria-label={item.title}
              aria-pressed={index === active}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
