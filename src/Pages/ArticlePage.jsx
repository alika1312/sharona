import { Link, useParams } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { articles } from "../information/articles";
import { BRAND, articleDescription, articlePageTitle, articleShareTitle, normalize } from "../information/articleMeta";
import ShareLinks from "../components/ShareLinks";
import NotFoundPage from "./NotFoundPage";
import { useReveal } from "../hooks/useReveal";
import { muted } from "../design/ui";
import { SITE } from "../information/contact";

export const ArticlePage = () => {
  const rootRef = useReveal();
  const { id } = useParams();
  const article = articles.find((a) => a.id.toString() === id);

  if (!article) return <NotFoundPage />;

  const { title, image, content } = article;

  // First paragraph, trimmed on a word boundary (see articleMeta.js for why).
  const description = articleDescription(article);
  const pageTitle = articlePageTitle(article);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: normalize(title),
    description,
    ...(image ? { image: `${SITE}${image}` } : {}),
    inLanguage: "he",
    author: {
      "@type": "Person",
      name: "שרונה קדושאי בר-נס",
      url: `${SITE}/`,
    },
    publisher: { "@type": "Person", name: "שרונה קדושאי בר-נס" },
    mainEntityOfPage: `${SITE}/article/${article.id}/`,
  };

  return (
    <div ref={rootRef} className="organic" style={{ overflowX: "hidden", position: "relative" }}>
      {/* SEO Tags (per article) */}
      <Head>
        <html lang="he" dir="rtl" />
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${SITE}/article/${article.id}/`} />
        <meta property="og:title" content={articleShareTitle(article)} />
        <meta name="author" content={BRAND} />
        <meta property="article:author" content={BRAND} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`${SITE}/article/${article.id}/`} />
        {image ? <meta property="og:image" content={`${SITE}${image}`} /> : null}
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Head>

      {/* ============ HERO ============ */}
      <section className="org-section" style={{ position: "relative", padding: "0 54px", background: "var(--color-bg)" }}>
        <div style={{ position: "relative", maxWidth: 980, margin: "0 auto" }}>
          <div style={{ position: "relative", height: 380, borderRadius: "0 0 34px 34px", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
            <img src={image} alt={title} fetchpriority="high" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(39,46,27,.82),rgba(39,46,27,.12))" }} />
            <div style={{ position: "absolute", insetInlineStart: 0, insetInlineEnd: 0, bottom: 0, padding: "34px 40px" }}>
              {article.readTime && (
                <div style={{ fontSize: 14, color: "var(--color-accent-300)", marginBottom: 10, fontWeight: 600 }}>
                  🕒 {article.readTime}
                </div>
              )}
              {/* smaller, so the title doesn't cover most of the picture */}
              <h1 style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: "clamp(24px,3.6vw,32px)", lineHeight: 1.25, margin: 0, color: "#fff" }}>
                {title}
              </h1>
              <div style={{ marginTop: 12, fontSize: 16, fontWeight: 600, color: "color-mix(in srgb,#fff 82%,transparent)" }}>
                מאת שרונה קדושאי בר-נס
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BODY ============ */}
      <section className="org-section" style={{ padding: "70px 54px 100px", background: "var(--color-bg)" }}>
        <article style={{ maxWidth: 760, margin: "0 auto" }}>
          {/* Sharona's abstract, set above the body as a lead: ~20px, medium
              weight, the site's dark green, with a soft sage rule */}
          {article.summary && (
            <p data-reveal style={{ fontSize: 20, lineHeight: 1.7, margin: "0 0 30px", paddingInlineStart: 20, borderInlineStart: "3px solid var(--color-accent-2-300)", color: "var(--color-accent-2-800)", fontWeight: 500, whiteSpace: "pre-line" }}>
              {article.summary}
            </p>
          )}
          {/* one type scale for every article: body 17.5px, subheadings 22px */}
          {content.map((section, index) => (
            <div key={index} data-reveal data-reveal-delay={Math.min(index, 3) * 90} style={{ marginBottom: 34 }}>
              {section.sectionTitle && (
                <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: 22, lineHeight: 1.35, margin: "0 0 12px", color: "var(--color-accent-2-800)" }}>
                  {section.sectionTitle}
                </h2>
              )}
              {section.sectionFirstText && (
                <p style={{ fontSize: 17.5, lineHeight: 1.8, margin: "0 0 16px", whiteSpace: "pre-line", color: muted(84) }}>
                  {section.sectionFirstText}
                </p>
              )}
              {section.sectionSecondText && (
                <p style={{ fontSize: 17.5, lineHeight: 1.8, margin: 0, whiteSpace: "pre-line", color: muted(84) }}>
                  {section.sectionSecondText}
                </p>
              )}
            </div>
          ))}

          {/* share / send this article */}
          <div style={{ marginTop: 50, paddingTop: 30, borderTop: "1.5px solid color-mix(in srgb,var(--color-text) 12%,transparent)" }}>
            <ShareLinks
              url={`${SITE}/article/${article.id}/`}
              title={`${normalize(title)}\nמאת ${BRAND}`}
              label="שיתוף המאמר:"
            />
          </div>

          <div style={{ marginTop: 34, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            <Link to="/articles" className="tap-link" style={{ fontWeight: 700, fontSize: 16, color: "var(--color-accent-2-700)" }}>
              → חזרה לכל המאמרים
            </Link>
            <Link to="/#contact" className="pill-cta" style={{ marginInlineStart: "auto", background: "var(--color-accent-2)", color: "var(--color-bg)", fontWeight: 700, fontSize: 16, padding: "13px 28px", borderRadius: 999, boxShadow: "var(--shadow-sm)" }}>
              לתיאום פגישה ←
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
};
