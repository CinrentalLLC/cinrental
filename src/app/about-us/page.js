import Link from "next/link";

export default function AboutUsPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, #5a2d0c 0%, #1a0f08 60%, #000 100%)",
        color: "white",
        paddingBottom: "70px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          paddingTop: "18px",
          paddingBottom: "10px",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link
          href="/about-us"
          style={{
            color: "#f5c542",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          About Us
        </Link>

        <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>
          Contact
        </Link>
      </div>

      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "60px 24px 20px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            marginBottom: "15px",
          }}
        >
          Cin Rental & Production
        </h1>

        <h2
          style={{
            color: "#f5c542",
            fontSize: "24px",
            marginBottom: "25px",
          }}
        >
          Built by filmmakers. Ready for your production.
        </h2>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            opacity: 0.9,
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          Cin Rental & Production was officially established in 2023 in Los
          Angeles, California. The company was created to provide professional
          cinema equipment rentals, production services, and creative support
          for filmmakers, content creators, production teams, podcasts,
          interviews, music videos, commercial shoots, and independent
          productions.
        </p>
      </section>

      <section
        style={{
          maxWidth: "1100px",
          margin: "40px auto 0",
          padding: "0 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "28px",
        }}
      >
        <div style={cardStyle}>
          <p style={labelStyle}>Founder & Owner</p>

          <h2 style={nameStyle}>Shiva Khademi</h2>

          <p style={paragraphStyle}>
            Shiva Khademi is the founder and owner of Cin Rental LLC, a cinema
            equipment rental and content creation company serving filmmakers,
            creators, production teams, and businesses.
          </p>

          <p style={paragraphStyle}>
            Her background is rooted in film from both the creative and
            technical sides of production. She studied film in Iran with a focus
            on editing, and later continued her education in the United States,
            graduating from Arizona State University with a degree in Film and
            Media Studies.
          </p>

          <p style={paragraphStyle}>
            Before founding Cin Rental, Shiva worked for seven years in Iran as
            an Editing Manager, gaining hands-on experience in post-production
            workflow, storytelling structure, visual rhythm, organization, and
            deadline-driven creative management.
          </p>

          <p style={paragraphStyle}>
            Her experience also includes script supervision, production design,
            makeup design, directing, assistant directing, and writing. This
            range of experience allows her to understand production as a
            complete creative process where every detail matters.
          </p>
        </div>

        <div style={cardStyle}>
          <p style={labelStyle}>Co-Founder</p>

          <h2 style={nameStyle}>Faez Moradipour</h2>

          <p style={paragraphStyle}>
            Faez Moradipour is the Co-Founder of Cin Rental & Production and
            brings more than 32 years of experience in film and media
            production.
          </p>

          <p style={paragraphStyle}>
            He earned his Bachelor’s Degree in Film and Media Studies from
            Arizona State University (ASU), along with Certificates of Arts and
            General Science from Mesa Community College.
          </p>

          <p style={paragraphStyle}>
            Throughout his career, Faez has worked as a camera operator, film
            editor, director, producer, and creative storyteller across a wide
            range of productions.
          </p>

          <p style={paragraphStyle}>
            Faez is the recipient of the Best Script Writing Award from the
            Oniros New York Film Festival, has served as a judge for the Phoenix
            Film Festival, and works as a film critic on Letterboxd and Rotten
            Tomatoes.
          </p>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1100px",
          margin: "35px auto 0",
          padding: "0 24px",
        }}
      >
        <div style={wideCardStyle}>
          <h2
            style={{
              color: "#f5c542",
              fontSize: "32px",
              marginBottom: "18px",
            }}
          >
            Our Mission
          </h2>

          <p style={paragraphStyle}>
            Cin Rental was built from real production experience. Our goal is
            not simply to rent equipment, but to support productions with
            reliable cinema tools, organized service, and practical
            understanding of what filmmakers actually need on set.
          </p>

          <p style={paragraphStyle}>
            Because our team has worked behind the camera, in post-production,
            and in creative leadership roles, we understand how the right gear,
            preparation, and support can affect time, quality, budget, and the
            final result.
          </p>

          <h3
            style={{
              marginTop: "28px",
              color: "#f5c542",
              fontSize: "24px",
            }}
          >
            Built by filmmakers. Ready for your production.
          </h3>
        </div>
      </section>
    </main>
  );
}

const cardStyle = {
  background: "rgba(0,0,0,0.65)",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: "22px",
  padding: "32px",
  boxShadow: "0 0 25px rgba(0,0,0,0.35)",
};

const wideCardStyle = {
  ...cardStyle,
  textAlign: "center",
};

const labelStyle = {
  color: "#f5c542",
  fontWeight: "bold",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: "10px",
};

const nameStyle = {
  fontSize: "34px",
  marginBottom: "20px",
};

const paragraphStyle = {
  fontSize: "16px",
  lineHeight: "1.8",
  opacity: 0.9,
  marginBottom: "16px",
};