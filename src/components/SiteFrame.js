"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { contact, departments, formatPrice, isPriced, navLinks, rentalPaths } from "@/lib/catalog";
import { QuoteProvider, useQuote } from "@/components/QuoteProvider";
import { Icon, SocialIcon } from "@/components/Icons";

const socialName = {
  Instagram: "instagram",
  Facebook: "facebook",
  X: "x",
  TikTok: "tiktok",
};

function Header() {
  const path = usePathname();
  const { count, setDrawerOpen } = useQuote();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(path);
  const [solid, setSolid] = useState(false);

  if (menuPath !== path) {
    setMenuPath(path);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const rentalsActive = rentalPaths.includes(path) || path.startsWith("/cameras/");

  return (
    <header className={`nav${solid || open ? " solid" : ""}${open ? " open" : ""}`}>
      <div className="wrap nav-bar">
        <Link href="/" className="brand" aria-label="Cin Rental home">
          <span className="logo-frame">
            <img src="/logo.png" alt="" width={637} height={444} fetchPriority="high" />
          </span>
        </Link>

        <nav id="site-links" className="links" aria-label="Main">
          {navLinks.map((link) => {
            const active =
              link.match === "rentals"
                ? rentalsActive
                : link.match.startsWith("/") && path === link.match;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`${link.sale ? "sale" : ""} ${active ? "active" : ""}`.trim()}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          className={`burger${open ? " open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <button
          className="quote-btn"
          aria-label={`Open quote, ${count} ${count === 1 ? "item" : "items"}`}
          onClick={() => {
            setOpen(false);
            setDrawerOpen(true);
          }}
        >
          <Icon name="quote" />
          <span className="quote-label">Quote</span>
          <b key={count} className="pop">{count}</b>
        </button>
      </div>
    </header>
  );
}

function QuoteDrawer() {
  const { items, drawerOpen, setDrawerOpen, setQty, removeItem, clear } = useQuote();
  const closeRef = useRef(null);
  const daily = items.reduce((sum, item) => {
    if (!isPriced(item)) return sum;
    return sum + Number(item.dailyPrice) * Number(item.qty || 0);
  }, 0);
  const quoted = items.some((item) => !isPriced(item));

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    if (drawerOpen) closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDrawerOpen]);

  return (
    <>
      {drawerOpen && (
        <button className="backdrop" aria-label="Close quote" onClick={() => setDrawerOpen(false)} />
      )}
      <aside
        className={`drawer${drawerOpen ? " open" : ""}`}
        aria-hidden={!drawerOpen}
        inert={drawerOpen ? undefined : true}
      >
        <header>
          <h2>Your quote</h2>
          <button ref={closeRef} className="icon-btn" aria-label="Close quote" onClick={() => setDrawerOpen(false)}>
            ×
          </button>
        </header>
        <div className="body">
          {items.length === 0 ? (
            <div>
              <p>Your quote is empty.</p>
              <p className="lead">Add cameras, lenses, lights, or a package and we’ll confirm dates with you.</p>
              <div className="ctas">
                <Link className="btn pri" href="/cameras" onClick={() => setDrawerOpen(false)}>
                  Browse equipment
                </Link>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <article className="dline" key={item.name}>
                {item.img ? (
                  <img src={encodeURI(item.img)} alt="" />
                ) : (
                  <span className="ph" />
                )}
                <div>
                  <h3>{item.name}</h3>
                  <p className="ghost">{formatPrice(item)}</p>
                  <div className="dmeta">
                    <div className="stepper">
                      <button aria-label={`Decrease ${item.name}`} onClick={() => {
                        if (Number(item.qty) <= 1) removeItem(item.name);
                        else setQty(item.name, Number(item.qty) - 1);
                      }}>
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button aria-label={`Increase ${item.name}`} onClick={() => setQty(item.name, Number(item.qty) + 1)}>
                        +
                      </button>
                    </div>
                    <button className="ghost" onClick={() => removeItem(item.name)}>
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
        {items.length > 0 && (
          <footer>
            <div>
              <strong>{quoted && daily === 0 ? "Pricing confirmed by quote" : `Estimated daily total $${daily}`}</strong>
              {quoted && daily > 0 && (
                <p className="ghost">Some items are confirmed by quote and are not in this daily total.</p>
              )}
              {daily > 0 && <p className="ghost">Rental days are chosen on the quote form.</p>}
            </div>
            <Link className="btn pri full" href="/booking" onClick={() => setDrawerOpen(false)}>
              Continue to quote
            </Link>
            <button className="btn gho full" onClick={clear}>
              Clear quote
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}

function Toast() {
  const { toast, setToast } = useQuote();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast, setToast]);

  return (
    <div className={`toast${toast ? " on" : ""}${toast?.tone === "warn" ? " warn" : ""}`} role="status">
      <i>{toast?.tone === "warn" ? "!" : "✓"}</i>
      <span>{toast?.message || ""}</span>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Link href="/" className="brand" aria-label="Cin Rental home">
              <span className="logo-frame">
                <img src="/logo.png" alt="" width={637} height={444} />
              </span>
            </Link>
            <p style={{ color: "var(--mute)", marginTop: 14, maxWidth: 320, fontSize: 15 }}>
              Cinema equipment rentals, studio rentals, and production support in Los Angeles.
            </p>
            <div className="soc">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <SocialIcon name={socialName[social.label]} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Rentals</h2>
            <ul>
              {departments.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/camera-accessories">Camera accessories</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><Link href="/production">Production</Link></li>
              <li><Link href="/packages">Packages</Link></li>
              <li><Link href="/studio">Studio</Link></li>
              <li><Link href="/custom-set">Custom set</Link></li>
              <li><Link href="/#sale">Sale</Link></li>
              <li><Link href="/about-us">About</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
              {contact.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ))}
              <li>
                <a href={contact.maps} target="_blank" rel="noopener noreferrer">
                  {contact.address[0]}
                  <br />
                  {contact.address[1]}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} Cin Rental LLC</span>
          <span>North Hollywood · Los Angeles</span>
        </div>
      </div>
    </footer>
  );
}

function Reveal({ children }) {
  const path = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const siblings = [...el.parentElement.children].filter((node) =>
            node.classList.contains("rv")
          );
          el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 7) * 110}ms`;
          el.classList.add("in");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.08 }
    );

    const mark = () => {
      document.querySelectorAll(".rv:not(.in)").forEach((el) => {
        if (reduce) el.classList.add("in");
        else io.observe(el);
      });
    };

    mark();
    const mutations = new MutationObserver(mark);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      io.disconnect();
    };
  }, [path]);

  return children;
}

function Frame({ children }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <Reveal>
        <div id="content">{children}</div>
      </Reveal>
      <Footer />
      <QuoteDrawer />
      <Toast />
    </>
  );
}

export default function SiteFrame({ children }) {
  return (
    <QuoteProvider>
      <Frame>{children}</Frame>
    </QuoteProvider>
  );
}
