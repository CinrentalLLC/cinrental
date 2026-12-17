"use client";

import { useEffect, useRef } from "react";

const MAX = 6;
const LIGHT = 420;

function bindTilt(el) {
  const light = el.querySelector(".studio-light");
  let frame = 0;
  let running = false;
  let hovering = false;
  let rect = null;

  const current = { rx: 0, ry: 0, lx: 0, ly: 0, lift: 0, opacity: 0 };
  const target = { rx: 0, ry: 0, lx: 0, ly: 0, lift: 0, opacity: 0 };
  let watching = false;

  const watch = () => {
    if (watching) return;
    watching = true;
    window.addEventListener("scroll", readRect, { passive: true, capture: true });
    window.addEventListener("resize", readRect);
  };

  const unwatch = () => {
    if (!watching) return;
    watching = false;
    window.removeEventListener("scroll", readRect, true);
    window.removeEventListener("resize", readRect);
  };

  const rent = el.classList.contains("rent-card");
  const pose = { oy: 0, cy: 0, spin: 0, pop: 1 };
  let lastCard = "";
  let lastLight = "";
  let lastOpacity = "";

  const readPose = () => {
    if (!rent) return;
    const num = (name, fallback) => {
      const value = parseFloat(el.style.getPropertyValue(name));
      return Number.isFinite(value) ? value : fallback;
    };
    pose.oy = num("--oy", 0);
    pose.cy = num("--cy", 0);
    pose.spin = num("--spin", 0);
    pose.pop = num("--pop", 1);
  };

  const readRect = () => {
    rect = el.getBoundingClientRect();
    readPose();
    if (hovering && !running) apply();
  };

  const apply = () => {
    const cardTransform = rent
      ? `perspective(1100px) translate3d(0px, ${(pose.oy + current.lift).toFixed(2)}px, 0px) rotateY(${(pose.cy + pose.spin).toFixed(2)}deg) rotateX(${current.rx.toFixed(3)}deg) rotateY(${current.ry.toFixed(3)}deg) scale(${pose.pop})`
      : `perspective(1100px) rotateX(${current.rx.toFixed(3)}deg) rotateY(${current.ry.toFixed(3)}deg) translate3d(0px, ${current.lift.toFixed(2)}px, 0px)`;
    if (cardTransform !== lastCard) {
      el.style.transform = cardTransform;
      lastCard = cardTransform;
    }
    if (!light) return;
    const lightTransform = `translate3d(${current.lx.toFixed(2)}px, ${current.ly.toFixed(2)}px, 0)`;
    if (lightTransform !== lastLight) {
      light.style.transform = lightTransform;
      lastLight = lightTransform;
    }
    const opacity = current.opacity.toFixed(3);
    if (opacity !== lastOpacity) {
      light.style.opacity = opacity;
      lastOpacity = opacity;
    }
  };

  const disarm = () => {
    el.classList.remove("is-live");
    el.style.transform = "";
    lastCard = "";
    if (!light) return;
    light.classList.remove("is-live");
    light.style.willChange = "auto";
  };

  const tick = () => {
    let settled = true;
    for (const key of Object.keys(current)) {
      current[key] += (target[key] - current[key]) * 0.18;
      if (Math.abs(target[key] - current[key]) > 0.05) settled = false;
    }
    if (settled) {
      Object.assign(current, target);
      apply();
      running = false;
      if (!hovering) {
        disarm();
        unwatch();
      }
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

  const place = (event) => {
    if (!rect || !rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    target.ry = (x - 0.5) * (MAX * 2);
    target.rx = (0.5 - y) * (MAX * 2);
    target.lx = event.clientX - rect.left - LIGHT / 2;
    target.ly = event.clientY - rect.top - LIGHT / 2;
    target.lift = -6;
  };

  const onEnter = (event) => {
    if (event.pointerType === "touch") return;
    hovering = true;
    readPose();
    readRect();
    place(event);
    current.lx = target.lx;
    current.ly = target.ly;
    target.opacity = 1;
    el.classList.add("tilting", "is-live");
    if (light) light.classList.add("is-live");
    watch();
    start();
  };

  const onMove = (event) => {
    if (!hovering || event.pointerType === "touch") return;
    place(event);
    start();
  };

  const onLeave = () => {
    if (!hovering) return;
    hovering = false;
    el.classList.remove("tilting");
    target.rx = 0;
    target.ry = 0;
    target.lift = 0;
    target.opacity = 0;
    start();
  };

  el.addEventListener("pointerenter", onEnter);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);
  el.addEventListener("pointercancel", onLeave);

  return () => {
    cancelAnimationFrame(frame);
    running = false;
    hovering = false;
    disarm();
    unwatch();
    el.removeEventListener("pointerenter", onEnter);
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
    el.removeEventListener("pointercancel", onLeave);
  };
}

export function useTilt(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let unbind = () => {};

    const sync = () => {
      unbind();
      unbind = () => {};
      el.classList.remove("tilting", "is-live");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--ly", "0px");
      const light = el.querySelector(".studio-light");
      if (light) {
        light.style.opacity = "0";
        light.classList.remove("is-live");
      }
      if (reduce.matches || !fine.matches) return;
      unbind = bindTilt(el);
    };

    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      unbind();
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, [ref]);
}

export function TiltCard({ tag: Tag = "div", className = "", children }) {
  const ref = useRef(null);
  useTilt(ref);
  return (
    <Tag ref={ref} className={`tilt-card ${className}`.trim()}>
      {children}
      <span className="studio-light" aria-hidden="true" />
    </Tag>
  );
}
