import { Link, useParams } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { experiences } from "../information/experiences";
import ShareLinks from "../components/ShareLinks";
import NotFoundPage from "./NotFoundPage";
import { useReveal } from "../hooks/useReveal";
import { h2, muted } from "../design/ui";
import { SITE } from "../information/contact";
import { BRAND } from "../information/articleMeta";

// One page per treatment area (/experiences/<slug>/), all on one template, so
// each area has its own address, H1, <title>, description and schema and can
// be promoted on its own — in search, in AI answers and in paid ads. The text
// is the same write-up shown on the /experiences overview.
export const ExperiencePage = () => {
  const rootRef = useReveal();
  const { slug } = useParams();
  const area = experiences.find((e) => e.slug === slug);

  if (!area) return <NotFoundPage />;

  const url = `${SITE}/experiences/${area.slug}/`;
  const title = area.title.trim();
  const others = experiences.filter((e) => e.slug !== area.slug);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: area.seoTitle,
        description: area.seoDescription,
        inLanguage: "he",
        about: { "@id": `${url}#service` },
        isPartOf: { "@id": `${SITE}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: title,
        serviceType: title,
        description: area.seoDescription,
        url,
        image: `${SITE}${area.image}`,
        provider: { "@id": `${SITE}/#practice` },
        availableLanguage: ["he", "en"],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "בית", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "תחומי הטיפול", item: `${SITE}/experiences/` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <div ref={rootRef} className="organic" style={{ overflowX: "hidden", position: "relative" }}>
      <Head>
        <html lang="he" dir="rtl" />
        <title>{area.seoTitle}</title>
        <meta name="description" content={area.seoDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${title} | ${BRAND}`} />
        <meta property="og:description" content={area.seoDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE}${area.image}`} />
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
            <Link to="/experiences" className="tap-link" style={{ color: "inherit" }}>
              תחומי הטיפול
            </Link>
            <span aria-hidden="true"> ‹ </span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 data-reveal className="org-h1" style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: 52, lineHeight: 1.15, margin: "0 0 14px", color: "var(--color-accent-2-800)" }}>
            {title}
          </h1>
          <div data-reveal data-reveal-delay="100" style={{ fontSize: 17, fontWeight: 600, color: muted(70) }}>
            {BRAND} <span dir="ltr">(M.A)</span> · קליניקה בצור הדסה ואונליין
          </div>
        </div>
      </section>

      {/* ============ BODY ============ */}
      <section className="org-section" style={{ padding: "70px 54px 90px", background: "var(--color-bg)" }}>
        <article style={{ maxWidth: 780, margin: "0 auto" }}>
          <div data-reveal style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
            <div className="gitem exp-img" style={{ width: 260, height: 260, maxWidth: "100%", borderRadius: "48% 52% 55% 45%/56% 46% 54% 44%", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
              <img src={area.image} alt={title} fetchpriority="high" decoding="async" className="washed" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>

          {/* one paragraph per line; "## " lines are subheadings */}
          <div data-reveal data-reveal-delay="100">
            {area.description
              .split("\n")
              .map((l) => l.trim())
              .filter(Boolean)
              .map((l, i) =>
                l.startsWith("## ") ? (
                  <h2 key={i} style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: 24, lineHeight: 1.3, margin: "28px 0 12px", color: "var(--color-accent-2-800)" }}>
                    {l.slice(3)}
                  </h2>
                ) : (
                  <p key={i} className="justify" style={{ fontSize: 18, lineHeight: 1.8, margin: "0 0 16px", color: muted(82) }}>
                    {l}
                  </p>
                ),
              )}
          </div>

          <div style={{ marginTop: 40, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            <Link to="/#contact" className="pill-cta" style={{ background: "var(--color-accent-2)", color: "var(--color-bg)", fontWeight: 700, fontSize: 17, padding: "14px 32px", borderRadius: 999, boxShadow: "var(--shadow-sm)" }}>
              לתיאום פגישה ←
            </Link>
          </div>

          <div style={{ marginTop: 40, paddingTop: 28, borderTop: "1.5px solid color-mix(in srgb,var(--color-text) 12%,transparent)" }}>
            <ShareLinks url={url} title={`${title}\n${BRAND}`} label="שיתוף העמוד:" />
          </div>
        </article>
      </section>

      {/* ============ OTHER AREAS ============ */}
      <section className="org-section" style={{ padding: "80px 54px", background: "linear-gradient(160deg,#eef0e0,#f5ecdb)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <h2 data-reveal className="org-h2" style={{ ...h2, fontSize: 34, margin: "0 0 28px", color: "var(--color-accent-2-800)" }}>
            תחומי טיפול נוספים
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/experiences/${o.slug}`} className="hero-area" style={{ display: "inline-block", padding: "10px 20px", borderRadius: 999, background: "color-mix(in srgb,var(--color-accent-2) 14%,transparent)", color: "var(--color-accent-2-800)", fontWeight: 700, fontSize: 16.5 }}>
                  {o.title.trim()}
                </Link>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 26 }}>
            <Link to="/experiences" className="tap-link" style={{ fontWeight: 700, fontSize: 16, color: "var(--color-accent-2-700)" }}>
              → לכל תחומי הטיפול
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
