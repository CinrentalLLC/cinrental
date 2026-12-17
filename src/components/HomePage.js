"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cameras } from "@/lib/catalog";
import { useQuote } from "@/components/QuoteProvider";
import { Icon } from "@/components/Icons";
import RentalsShowcase from "@/components/RentalsShowcase";
import { ContactBand } from "@/components/ContactForm";

const featured = cameras.filter((item) => item.dailyPrice != null);

function FeaturedRow({ item }) {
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
    <article className="prow rv">
      <span className="pico">
        <img src={item.img} alt="" />
      </span>
      <div>
        <h3>{item.name}</h3>
        <div className="meta">
          <span className="avail">{item.stock} available</span>
          <span>Weekly or package? Ask for a quote.</span>
        </div>
      </div>
      <div className="price">
        ${item.dailyPrice} <small>/ day</small>
      </div>
      <button className={`add${added ? " done" : ""}`} type="button" onClick={add}>
        <Icon name="plus" />
        <span>{added ? "Added" : "Add to quote"}</span>
      </button>
    </article>
  );
}

export default function HomePage() {
  const bgRef = useRef(null);
  const [preset, setPreset] = useState("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    const bg = bgRef.current;
    const onScroll = () => {
      const y = window.scrollY;
      if (bg && y < window.innerHeight * 1.2) bg.style.translate = `0 ${y * 0.25}px`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const askSale = () => {
    setPreset("Equipment Purchase");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("contact")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <main>
      <section className="hero" id="top">
        <div
          className="hero-bg"
          id="heroBg"
          ref={bgRef}
          role="img"
          aria-label="Film set with cinema cameras, lights, and dolly track"
        />
        <div className="sweep" />
        <div className="wrap">
          <div className="h-in">
            <span className="eyebrow">North Hollywood · Since 2023</span>
            <h1>
              Cinema equipment rentals in <em>Los Angeles</em>
            </h1>
            <p className="lead">
              Professional cinema equipment rentals, studio rentals, and production support for filmmakers and creative teams.
            </p>
            <div className="ctas">
              <a className="btn pri" href="#rentals">
                Browse equipment <Icon name="arrow" />
              </a>
              <a className="btn gho" href="#contact">
                Get a quote
              </a>
            </div>
            <div className="facts">
              <div>
                <b>1–3 days</b>
                <span>Daily rentals</span>
              </div>
              <div>
                <b>By quote</b>
                <span>Weekly & packages</span>
              </div>
              <div>
                <b>9</b>
                <span>Gear departments</span>
              </div>
            </div>
          </div>
        </div>
        <a className="scrollcue" href="#rentals" aria-label="Scroll to rentals" />
      </section>

      <RentalsShowcase />

      <section className="feat" id="cameras">
        <div className="wrap">
          <div className="head rv" style={{ marginBottom: 0 }}>
            <div>
              <span className="eyebrow">Camera rentals</span>
              <h2 style={{ marginTop: 12 }}>Ready to roll today</h2>
            </div>
            <p className="lead" style={{ margin: 0 }}>
              1–3 day rentals available. Weekly and package deals by quote.
            </p>
          </div>
          <div className="plist">
            {featured.map((item) => (
              <FeaturedRow key={item.name} item={item} />
            ))}
          </div>
          <p style={{ marginTop: 26 }}>
            <Link className="btn gho" href="/cameras">
              See all cameras and accessories
            </Link>
          </p>
        </div>
      </section>

      <section className="sale" id="sale">
        <div className="wrap">
          <div className="salebox rv">
            <div>
              <span className="tag">SALE</span>
              <h2 style={{ marginTop: 18 }}>Own the gear you trust</h2>
              <p className="lead">
                Ask Cin Rental about cinema equipment for sale. Price on request. The same team that maintains the rental inventory can help you find a body, lens, light, or sound kit.
              </p>
              <div className="ctas">
                <button className="btn pri" type="button" onClick={askSale}>
                  Ask about gear for sale
                </button>
              </div>
            </div>
            <div className="slist">
              <div><Icon name="cam" /><b>Cameras</b><span>Price on request</span></div>
              <div><Icon name="lens" /><b>Lenses</b><span>Price on request</span></div>
              <div><Icon name="light" /><b>Lighting</b><span>Price on request</span></div>
              <div><Icon name="sound" /><b>Sound</b><span>Price on request</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="how" id="services">
        <div className="wrap">
          <div className="rv">
            <span className="eyebrow">How it works</span>
            <h2 style={{ marginTop: 12 }}>From quote to set in three steps</h2>
          </div>
          <div className="steps">
            <article className="step rv">
              <div className="n">1</div>
              <h3>Build your list</h3>
              <p>Add cameras, lenses, lights, and sound to your quote from any category.</p>
            </article>
            <article className="step rv">
              <div className="n">2</div>
              <h3>Pick your dates</h3>
              <p>Choose start and end dates and see the estimated total before you send the request.</p>
            </article>
            <article className="step rv">
              <div className="n">3</div>
              <h3>Confirm with us</h3>
              <p>Our team confirms availability and gets your kit ready in North Hollywood.</p>
            </article>
          </div>
          <div className="services">
            <article className="svc rv">
              <img src="/production-services-los-angeles.jpg" alt="Production services in Los Angeles" />
              <div>
                <h3>Production services</h3>
                <p>Full production support for commercials, music videos, short films, and live events.</p>
                <Link href="/production">Explore production →</Link>
              </div>
            </article>
            <article className="svc rv">
              <img src="/cin-rental-podcast-studio-set.jpg" alt="Podcast studio set" />
              <div>
                <h3>Studio rentals</h3>
                <p>Podcast studio, interview setup, edit room, and color grading suite rentals.</p>
                <Link href="/studio">See the studios →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap agrid">
          <div className="rv">
            <span className="eyebrow">About Cin Rental & Production</span>
            <p className="quoteline">Built by filmmakers. Ready for your production.</p>
            <p className="lead">
              Cin Rental & Production was established in 2023 in Los Angeles to give filmmakers, creators, podcasts, music videos, commercials, and independent productions reliable cinema tools, organized service, and practical on-set support.
            </p>
            <p style={{ marginTop: 18 }}>
              <Link className="text-link" href="/about-us">Read the full story →</Link>
            </p>
          </div>
          <div className="people">
            <article className="person rv">
              <div className="av">SK</div>
              <div>
                <h3>Shiva Khademi</h3>
                <div className="role">Founder & Owner</div>
                <p>
                  Studied film in Iran with a focus on editing and earned a Film and Media Studies degree at Arizona State University. Seven years as an Editing Manager, with work across script supervision, directing, and writing.
                </p>
              </div>
            </article>
            <article className="person rv">
              <div className="av">FM</div>
              <div>
                <h3>Faez Moradipour</h3>
                <div className="role">Co-Founder</div>
                <p>
                  More than 32 years in film and media as a camera operator, editor, director, producer, and writer. Film and Media Studies degree from Arizona State University and a former Phoenix Film Festival judge.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <ContactBand key={preset || "contact"} presetType={preset} />
    </main>
  );
}
