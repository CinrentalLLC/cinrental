import Link from "next/link";
import AddToQuoteButton from "@/components/AddToQuoteButton";
import { cameras, contact } from "@/lib/catalog";

export default function CameraModelView({ model }) {
  const catalogItem = cameras.find((item) => item.name === model.name);

  return (
    <main className="subpage">
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/cameras">Cameras</Link>
          <span aria-hidden="true">›</span>
          <span>{model.name}</span>
        </nav>

        <header className="page-hero">
          <div className="sec-head">
            <span className="eyebrow">Camera rental</span>
            <h1>{model.h1}</h1>
            <p className="lead">{model.intro}</p>
          </div>
        </header>

        <div className="banner rv">
          <img src={model.image} alt={model.imageAlt} />
        </div>

        <article className="panel model-copy rv">
          <p>Daily rate: {model.dailyRate}</p>
          <p>1–3 day rentals available. Weekly & package deals by quote.</p>
          {catalogItem && (
            <div className="ctas">
              <AddToQuoteButton item={catalogItem} />
            </div>
          )}
        </article>

        {model.extra && (
          <article className="panel model-copy rv">
            <p>
              Canon lenses listed for rent on our lenses page: Canon 15-35mm, Canon 24-70mm, and Canon 70-200mm. See{" "}
              <Link href="/lenses">https://www.cinrental.com/lenses</Link>
            </p>
          </article>
        )}

        {model.packages.length > 0 && (
          <article className="panel model-copy rv">
            <h2>{model.packagesHeading}</h2>
            {model.packagesLead && <p>{model.packagesLead}</p>}
            <ul>
              {model.packages.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              See all packages: <Link href="/packages">https://www.cinrental.com/packages</Link>
            </p>
          </article>
        )}

        <article className="panel model-copy rv">
          <h2>How to rent</h2>
          <ol>
            {model.howToRent.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>
            Address: {contact.address[0]}, {contact.address[1]}
          </p>
          <p>
            Call <a href={contact.phoneHref}>{contact.phoneDisplay}</a> or send a request at{" "}
            <Link href="/contact">https://www.cinrental.com/contact</Link>
          </p>
          <p className="model-links">
            <Link href="/cameras">All cameras</Link>
            <span aria-hidden="true"> · </span>
            <Link href="/lenses">Lenses</Link>
            <span aria-hidden="true"> · </span>
            <Link href="/custom-set">Build a custom set</Link>
          </p>
        </article>
      </div>
    </main>
  );
}
