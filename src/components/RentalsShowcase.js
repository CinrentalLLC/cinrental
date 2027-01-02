"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { departments } from "@/lib/catalog";
import { Icon } from "@/components/Icons";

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
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const layout = () => {
      cards.forEach((card, index) => {
        if (desk.matches) {
          const col = index % 3;
          card.style.setProperty("--cy", reduce ? "0deg" : ["7deg", "0deg", "-7deg"][col]);
          card.style.setProperty("--oy", ["34px", "0px", "34px"][col]);
          card.style.transform = "";
        } else {
          card.style.removeProperty("--cy");
          card.style.removeProperty("--oy");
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
        card.style.transform = reduce
          ? ""
          : `rotateY(${(-delta * 38).toFixed(1)}deg) scale(${(1 - Math.min(0.12, Math.abs(delta) * 0.18)).toFixed(3)})`;
      });
      setActive(best);
    };

    const cleanups = [];

    if (fine.matches && !reduce) {
      cards.forEach((card) => {
        const image = card.querySelector("img");
        const enter = () => {
          card.classList.add("move");
          grid.classList.add("hov");
        };
        const move = (event) => {
          if (!desk.matches) return;
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          card.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
          card.style.setProperty("--lift", "40px");
          card.style.setProperty("--mx", `${x * 100}%`);
          card.style.setProperty("--my", `${y * 100}%`);
          image?.style.setProperty("--px", `${((0.5 - x) * 18).toFixed(1)}px`);
          image?.style.setProperty("--py", `${((0.5 - y) * 18).toFixed(1)}px`);
        };
        const leave = () => {
          card.classList.remove("move");
          grid.classList.remove("hov");
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
          card.style.setProperty("--lift", "0px");
          image?.style.setProperty("--px", "0px");
          image?.style.setProperty("--py", "0px");
        };
        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointerenter", enter);
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });

      const lean = (event) => {
        if (!desk.matches) return;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        grid.style.transform = `rotateY(${x * 3}deg) rotateX(${-y * 2}deg)`;
      };
      const reset = () => {
        grid.style.transform = "";
      };
      stage.addEventListener("pointermove", lean);
      stage.addEventListener("pointerleave", reset);
      cleanups.push(() => {
        stage.removeEventListener("pointermove", lean);
        stage.removeEventListener("pointerleave", reset);
      });
    }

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
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const scrollTo = (index) => {
    const card = gridRef.current?.querySelectorAll(".rent-card")[index];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card?.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  };

  const onDotPointer = (event) => {
    if (event.detail === 0) return;
    const buttons = [...event.currentTarget.querySelectorAll("button")];
    let best = 0;
    let bestDistance = Infinity;
    buttons.forEach((button, index) => {
      const rect = button.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = dx * dx + dy * dy;
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    event.preventDefault();
    event.stopPropagation();
    scrollTo(best);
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
              <article className="rent-card" key={item.href}>
                <Link href={item.href} aria-label={`${item.title} ${item.blurb}`}>
                  <img src={item.img} alt={item.blurb} />
                  <span className="shade" />
                  <span className="glare" />
                  <span className="ico">
                    <Icon name={item.icon} />
                  </span>
                  <span className="card-body">
                    <span>
                      <h3>{item.title}</h3>{" "}
                      <p>{item.blurb}</p>
                    </span>
                    <span className="go">
                      <Icon name="arrow" />
                    </span>
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
        <div className="dots" role="group" aria-label="Rental departments" onClickCapture={onDotPointer}>
          {departments.map((item, index) => (
            <button
              key={item.href}
              type="button"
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
