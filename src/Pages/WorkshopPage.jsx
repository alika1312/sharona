import { Link, useParams } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { workshops } from "../information/workshops";
import { BRAND, trimToWord, normalize } from "../information/articleMeta";
import ShareLinks from "../components/ShareLinks";
import NotFoundPage from "./NotFoundPage";
import { useReveal } from "../hooks/useReveal";
import { h2, muted } from "../design/ui";
import { SITE } from "../information/contact";

// One page per workshop (/workshops/<slug>/), so each can be sent as its own
// link that shows the workshop *and* Sharona's name — like the articles.
export const WorkshopPage = () => {
  const rootRef = useReveal();
  const { slug } = useParams();
  const workshop = workshops.find((w) => w.slug === slug);

  if (!workshop) return <NotFoundPage />;

  const url = `${SITE}/workshops/${workshop.slug}/`;
  const title = normalize(workshop.title);
  const description = trimToWord(workshop.summary);
  const others = workshops.filter((w) => w.slug !== workshop.slug);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `סדנה: ${title}`,
        serviceType: "סדנה",
        description: normalize(workshop.summary),
        url,
        ...(workshop.image ? { image: `${SITE}${workshop.image}` } : {}),
        provider: { "@id": `${SITE}/#person` },
        inLanguage: "he",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "בית", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "סדנאות", item: `${SITE}/workshops/` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <div ref={rootRef} className="organic" style={{ overflowX: "hidden", position: "relative" }}>
      <Head>
        <html lang="he" dir="rtl" />
        <title>{`סדנת ${title} | ${BRAND}`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${title} | סדנה בהנחיית ${BRAND}`} />
        <meta name="author" content={BRAND} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        {workshop.image ? <meta property="og:image" content={`${SITE}${workshop.image}`} /> : null}
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Head>

      {/* ============ HEADER ============ */}
      <section
        className="org-section"
        style={{
          position: "relative",
          padding: "70px 54px 56px",
          background: "linear-gradient(155deg,#f5ecdb 0%,#eef0e0 55%,#f1ecdc 100%)",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <nav aria-label="פירורי לחם" style={{ fontSize: 15, fontWeight: 600, color: "var(--color-accent-2-700)", marginBottom: 18 }}>
            <Link to="/workshops" className="tap-link" style={{ color: "inherit" }}>
              סדנאות
            </Link>
            <span aria-hidden="true"> ‹ </span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 data-reveal className="org-h1" style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: 48, lineHeight: 1.18, margin: "0 0 14px", color: "var(--color-accent-2-800)" }}>
            {title}
          </h1>
          <div data-reveal data-reveal-delay="100" style={{ fontSize: 17, fontWeight: 600, color: muted(70) }}>
            סדנה בהנחיית {BRAND} <span dir="ltr">(M.A)</span>
          </div>
          {workshop.meta && (
            <div data-reveal data-reveal-delay="160" style={{ marginTop: 8, fontSize: 15.5, fontWeight: 700, color: "var(--color-accent-2-700)" }}>
              {workshop.meta}
            </div>
          )}
        </div>
      </section>

      {/* ============ BODY ============ */}
      <section className="org-section" style={{ padding: "60px 54px 90px", background: "var(--color-bg)" }}>
        <article style={{ maxWidth: 780, margin: "0 auto" }}>
          {workshop.image && (
            <div data-reveal style={{ borderRadius: 28, overflow: "hidden", boxShadow: "var(--shadow-md)", marginBottom: 40, background: "var(--color-surface)" }}>
              <img src={workshop.image} alt={title} fetchpriority="high" decoding="async" className="washed" style={{ display: "block", width: "100%", height: "auto", maxHeight: 520, objectFit: "contain" }} />
            </div>
          )}

          <div data-reveal data-reveal-delay="100">
            {workshop.description
              .trim()
              .split(/\n\s*\n/)
              .map((para, i) => (
                <p key={i} className="justify" style={{ fontSize: 18, lineHeight: 1.8, margin: "0 0 18px", whiteSpace: "pre-line", color: muted(82) }}>
                  {para.trim()}
                </p>
              ))}
          </div>

          <div style={{ marginTop: 36 }}>
            <Link to="/#contact" className="pill-cta" style={{ display: "inline-block", background: "var(--color-accent)", color: "#fff", fontWeight: 700, fontSize: 17, padding: "14px 32px", borderRadius: 999, boxShadow: "var(--shadow-sm)" }}>
              {workshop.ctaLabel || "לפרטים ותיאום סדנה"} ←
            </Link>
          </div>

          <div style={{ marginTop: 40, paddingTop: 28, borderTop: "1.5px solid color-mix(in srgb,var(--color-text) 12%,transparent)" }}>
            <ShareLinks url={url} title={`${title}\nסדנה בהנחיית ${BRAND}`} label="שיתוף הסדנה:" />
          </div>
        </article>
      </section>

      {/* ============ OTHER WORKSHOPS ============ */}
      <section className="org-section" style={{ padding: "80px 54px", background: "linear-gradient(160deg,#eef0e0,#f5ecdb)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <h2 data-reveal className="org-h2" style={{ ...h2, fontSize: 34, margin: "0 0 28px", color: "var(--color-accent-2-800)" }}>
            סדנאות נוספות
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/workshops/${o.slug}`} className="hero-area" style={{ display: "inline-block", padding: "10px 20px", borderRadius: 999, background: "color-mix(in srgb,var(--color-accent-2) 14%,transparent)", color: "var(--color-accent-2-800)", fontWeight: 700, fontSize: 16.5 }}>
                  {normalize(o.title)}
                </Link>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 26 }}>
            <Link to="/workshops" className="tap-link" style={{ fontWeight: 700, fontSize: 16, color: "var(--color-accent-2-700)" }}>
              → לכל הסדנאות
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
