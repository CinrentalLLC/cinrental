"use client";

import { useEffect, useRef } from "react";

const MAX = 6;

export function useTilt(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reduce.matches || !fine.matches) return undefined;

    let frame = 0;
    let running = false;
    const current = { rx: 0, ry: 0, mx: 50, my: 50, ly: 0 };
    const target = { rx: 0, ry: 0, mx: 50, my: 50, ly: 0 };

    const apply = () => {
      el.style.setProperty("--rx", `${current.rx.toFixed(3)}deg`);
      el.style.setProperty("--ry", `${current.ry.toFixed(3)}deg`);
      el.style.setProperty("--mx", `${current.mx.toFixed(2)}%`);
      el.style.setProperty("--my", `${current.my.toFixed(2)}%`);
      el.style.setProperty("--ly", `${current.ly.toFixed(2)}px`);
    };

    const tick = () => {
      let settled = true;
      for (const key of Object.keys(current)) {
        current[key] += (target[key] - current[key]) * 0.16;
        if (Math.abs(target[key] - current[key]) > 0.05) settled = false;
      }
      if (settled) {
        Object.assign(current, target);
        apply();
        running = false;
        return;
      }
      apply();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const onEnter = () => {
      el.classList.add("tilting");
      target.ly = -6;
      start();
    };

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      target.ry = (x - 0.5) * (MAX * 2);
      target.rx = (0.5 - y) * (MAX * 2);
      target.mx = x * 100;
      target.my = y * 100;
      target.ly = -6;
      start();
    };

    const onLeave = () => {
      el.classList.remove("tilting");
      target.rx = 0;
      target.ry = 0;
      target.mx = 50;
      target.my = 50;
      target.ly = 0;
      start();
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

export function TiltCard({ tag: Tag = "div", className = "", children }) {
  const ref = useRef(null);
  useTilt(ref);
  return (
    <Tag ref={ref} className={`tilt-card ${className}`.trim()}>
      {children}
      <span className="tilt-light" aria-hidden="true" />
    </Tag>
  );
}
