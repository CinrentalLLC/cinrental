import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Cin Rental & Production was established in 2023 in Los Angeles by filmmakers Shiva Khademi and Faez Moradipour.",
  path: "/about-us",
});

export default function AboutUsPage() {
  return (
    <main className="subpage">
      <div className="wrap">
        <header className="page-hero">
          <div className="sec-head">
            <span className="eyebrow">North Hollywood · Since 2023</span>
            <h1>Cin Rental & Production</h1>
            <p className="quoteline">Built by filmmakers. Ready for your production.</p>
            <p className="lead">
              Cin Rental & Production was officially established in 2023 in Los Angeles, California. The company was created to provide professional cinema equipment rentals, production services, and creative support for filmmakers, content creators, production teams, podcasts, interviews, music videos, commercial shoots, and independent productions.
            </p>
          </div>
        </header>

        <div className="banner rv">
          <img
            src="/film-set-rental-los-angeles.jpg"
            alt="Cinema camera, lights, and dolly track on a Los Angeles film set"
          />
        </div>

        <section className="founders">
          <article className="panel rv">
            <p className="role">Founder & Owner</p>
            <h2>Shiva Khademi</h2>
            <p>
              Shiva Khademi is the founder and owner of Cin Rental LLC, a cinema equipment rental and content creation company serving filmmakers, creators, production teams, and businesses.
            </p>
            <p>
              Her background is rooted in film from both the creative and technical sides of production. She studied film in Iran with a focus on editing, and later continued her education in the United States, graduating from Arizona State University with a degree in Film and Media Studies.
            </p>
            <p>
              Before founding Cin Rental, Shiva worked for seven years in Iran as an Editing Manager, gaining hands-on experience in post-production workflow, storytelling structure, visual rhythm, organization, and deadline-driven creative management.
            </p>
            <p>
              Her experience also includes script supervision, production design, makeup design, directing, assistant directing, and writing. This range of experience allows her to understand production as a complete creative process where every detail matters.
            </p>
          </article>

          <article className="panel rv">
            <p className="role">Co-Founder</p>
            <h2>Faez Moradipour</h2>
            <p>
              Faez Moradipour is the Co-Founder of Cin Rental & Production and brings more than 32 years of experience in film and media production.
            </p>
            <p>
              He earned his Bachelor’s Degree in Film and Media Studies from Arizona State University (ASU), along with Certificates of Arts and General Science from Mesa Community College.
            </p>
            <p>
              Throughout his career, Faez has worked as a camera operator, film editor, director, producer, and creative storyteller across a wide range of productions.
            </p>
            <p>
              Faez is the recipient of the Best Script Writing Award from the Oniros New York Film Festival, has served as a judge for the Phoenix Film Festival, and works as a film critic on Letterboxd and Rotten Tomatoes.
            </p>
          </article>
        </section>

        <article className="panel center rv">
          <h2 style={{ color: "var(--a1)" }}>Our Mission</h2>
          <p>
            Cin Rental was built from real production experience. Our goal is not simply to rent equipment, but to support productions with reliable cinema tools, organized service, and practical understanding of what filmmakers actually need on set.
          </p>
          <p>
            Because our team has worked behind the camera, in post-production, and in creative leadership roles, we understand how the right gear, preparation, and support can affect time, quality, budget, and the final result.
          </p>
          <h3 style={{ marginTop: 28, color: "var(--a1)", fontSize: 24 }}>
            Built by filmmakers. Ready for your production.
          </h3>
          <div className="ctas" style={{ justifyContent: "center" }}>
            <Link className="btn pri" href="/#rentals">Browse equipment</Link>
            <Link className="btn gho" href="/contact">Contact</Link>
          </div>
        </article>
      </div>
    </main>
  );
}
