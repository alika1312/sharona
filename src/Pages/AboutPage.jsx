import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { aboutInformation } from "../information/information";
import { useReveal } from "../hooks/useReveal";
import { h2, muted } from "../design/ui";
import { SITE } from "../information/contact";

// Three groups, so the therapeutic trainings get their own clear place.
const credentialGroups = [
  {
    title: "השכלה אקדמית",
    items: [
      "בעלת תואר שני בייעוץ חינוכי, אוניברסיטת בר אילן",
      "בעלת תואר שני נוסף במנהל עסקים MBA, אוניברסיטת בר אילן",
    ],
  },
  {
    title: "הכשרות טיפוליות מקצועיות",
    items: [
      "היפנותרפיה בדגש על טיפול בטראומה",
      "טיפול בטראומה בדינמיקה זוגית",
      "דמיון מודרך ככלי טיפולי",
      "ריפוי הילד הפנימי, זיכרונות ילדות",
      "אקסס בארס",
    ],
  },
  {
    title: "הכשרות בניהול ובמנהיגות",
    items: [
      "בוגרת בית הספר למנהיגות חינוכית של קרן מנדל ישראל",
      "בוגרת קורס דירקטורים, המכללה למנהל",
    ],
  },
];

const details = [
  ["שעות פעילות", "בוקר / צהריים / ערב — בתיאום מראש"],
  ["כתובת הקליניקה", "צור הדסה, אזור ירושלים (אפשרי לשלב עם מפגשים אונליין / בזום)"],
  ["מפגשים במקומות נוספים", "בתיאום מראש — במבשרת ציון או בפתח תקווה"],
  ["מטופלים מגיעים מ", "אזור ירושלים, מבשרת ציון, בית שמש, גוש עציון והסביבה"],
  ["זום / מפגש דיגיטלי", "ניסיון רב בטיפולים בזום ואונליין מרחבי הארץ ומחוץ לישראל"],
  ["נגישות", "חניה צמודה / סמוך לתחבורה ציבורית"],
  ["אוכלוסיית יעד", "חילונים / דתיים / חרדים"],
  ["במקרים מיוחדים", "הגעה לבית הזוג, בתשלום נוסף"],
];

const aboutParas = aboutInformation
  .split("\n")
  .map((s) => s.trim())
  .filter(Boolean);

function AboutPage() {
  const rootRef = useReveal();

  return (
    <div ref={rootRef} className="organic" style={{ overflowX: "hidden", position: "relative" }}>
      <Head>
        <html lang="he" dir="rtl" />
        <title>קצת עליי – שרונה קדושאי בר-נס | השכלה, הכשרות וגישה טיפולית</title>
        <meta
          name="description"
          content="על שרונה קדושאי בר-נס: תואר שני בייעוץ חינוכי ו-MBA, בוגרת קרן מנדל, כ-20 שנות ניסיון. גישה הוליסטית ומעשית לטיפול קצר מועד ליחידים, זוגות, משפחות וקבוצות – בעברית (אפשרי גם בשילוב אנגלית)."
        />
        <link rel="canonical" href={`${SITE}/about/`} />
        <meta property="og:title" content="קצת עליי – שרונה קדושאי בר-נס" />
        <meta
          property="og:description"
          content="השכלה, הכשרות והאני מאמין הטיפולי של שרונה קדושאי בר-נס."
        />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={`${SITE}/about/`} />
      </Head>

      {/* ============ INTRO ============ */}
      <section
        className="org-section about-intro"
        style={{
          position: "relative",
          padding: "90px 54px 72px",
          background: "linear-gradient(155deg,#f5ecdb 0%,#eef0e0 55%,#f1ecdc 100%)",
          overflow: "hidden",
        }}
      >
        <div
          className="org-about"
          style={{ position: "relative", maxWidth: 1200, margin: "0 auto", display: "flex", gap: 70, alignItems: "center" }}
        >
          <div style={{ flex: 0.9, display: "flex", justifyContent: "center" }}>
            <div data-reveal className="org-portrait" style={{ width: 400, height: 480, borderRadius: "52% 48% 46% 54%/58% 56% 44% 42%", overflow: "hidden", boxShadow: "var(--shadow-lg)", animation: "floaty 10s ease-in-out infinite" }}>
              {/* the photo by the tree (Sharona's pick for this page) */}
              <img src="/sharona-tree.webp" alt="שרונה קדושאי בר-נס, יועצת ומטפלת רגשית וזוגית" width="734" height="1100" fetchpriority="high" decoding="async" className="washed" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }} />
            </div>
          </div>
          <div style={{ flex: 1.1 }}>
            {/* "קצת עליי" heads the text it belongs to; name and role sit
                quietly under it, a line each so neither wraps mid-phrase */}
            <h1 className="org-h1" style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: 50, lineHeight: 1.14, margin: "0 0 10px", color: "var(--color-accent-2-800)" }}>
              <span data-reveal style={{ display: "block" }}>קצת עליי</span>
            </h1>
            <div data-reveal data-reveal-delay="80" style={{ margin: "0 0 22px", lineHeight: 1.45 }}>
              <div style={{ fontSize: 19, fontWeight: 700, color: "var(--color-text)" }}>שרונה קדושאי בר-נס <span dir="ltr">(M.A)</span></div>
              <div style={{ fontSize: 17, color: muted(70) }}>יועצת ומטפלת רגשית וזוגית</div>
            </div>
            {aboutParas.map((p, i) => (
              <p key={i} data-reveal data-reveal-delay={160 + i * 60} style={{ fontSize: 18.5, lineHeight: 1.72, margin: "0 0 18px", color: muted(80) }} className="justify">
                {p}
              </p>
            ))}
            <div data-reveal data-reveal-delay="420" style={{ marginTop: 14 }}>
              <Link to="/#contact" className="pill-cta" style={{ background: "var(--color-accent-2)", color: "var(--color-bg)", fontWeight: 700, fontSize: 17, padding: "15px 32px", borderRadius: 999, boxShadow: "var(--shadow-md)", display: "inline-block" }}>
                בואו נדבר ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CREDENTIALS + DETAILS ============ */}
      {/* sits close under the about text — the credentials read as its
          continuation, not a separate page section */}
      <section className="org-section about-cred" style={{ padding: "64px 54px 110px", background: "var(--color-bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 52, maxWidth: "40ch" }}>
            <h2 data-reveal className="org-h2" style={{ ...h2, color: "var(--color-accent-2-800)" }}>רקע מקצועי</h2>
          </div>
          <div className="org-services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 26, alignItems: "start" }}>
            {/* education card */}
            <div data-reveal style={{ background: "var(--color-surface)", borderRadius: 28, padding: 38, boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                {credentialGroups.map((g, i) => (
                  <div
                    key={g.title}
                    style={i ? { paddingTop: 24, borderTop: "1.5px solid color-mix(in srgb,var(--color-text) 12%,transparent)" } : undefined}
                  >
                    <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: 24, margin: "0 0 16px", color: "var(--color-accent-2-800)" }}>
                      {g.title}
                    </h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                      {g.items.map((e) => (
                        <li key={e} style={{ display: "flex", gap: 12, fontSize: 17.5, lineHeight: 1.6, color: muted(82) }}>
                          <span style={{ color: "var(--color-accent)", flex: "none" }}>✦</span>
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            {/* details card */}
            <div data-reveal data-reveal-delay="140" style={{ background: "var(--color-surface)", borderRadius: 28, padding: 38, boxShadow: "var(--shadow-sm)" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 400, fontSize: 26, margin: "0 0 22px", color: "var(--color-accent-2-800)" }}>
                פרטים מקצועיים
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {details.map(([label, value]) => (
                  <div key={label} style={{ fontSize: 17, lineHeight: 1.6 }}>
                    <span style={{ fontWeight: 700, color: "var(--color-accent-2-800)" }}>{label}: </span>
                    <span style={{ color: muted(78) }}>{value}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 26, display: "flex", gap: 34, flexWrap: "wrap", paddingTop: 22, borderTop: "1.5px solid color-mix(in srgb,var(--color-text) 12%,transparent)" }}>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: 40, color: "var(--color-accent-2-700)", lineHeight: 1 }}>
                    <span data-count="20" data-suffix="+">20+</span>
                  </div>
                  <div style={{ fontSize: 14.5, color: muted(62), marginTop: 6 }}>שנות ניסיון</div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: 24, color: "var(--color-accent-2-700)", lineHeight: 1.2 }}>עברית</div>
                  <div style={{ fontSize: 14.5, color: muted(62), marginTop: 6 }}>אפשרי גם בשילוב אנגלית</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA BAND ============ */}
      <section className="org-section" style={{ padding: "96px 54px", background: "var(--color-accent-2-800)", color: "var(--color-bg)", textAlign: "center" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <h2 data-reveal className="org-h2" style={{ ...h2, fontSize: 40, marginBottom: 18 }}>מרגישים שזה הזמן להתחיל?</h2>
          <p data-reveal data-reveal-delay="120" style={{ fontSize: 18.5, lineHeight: 1.7, margin: "0 0 30px", color: "color-mix(in srgb,#fff 78%,transparent)" }}>
            אשמח להכיר, לשמוע מה מביא אתכם, ולראות יחד אם הדרך מתאימה, ללא התחייבות
          </p>
          <Link to="/#contact" data-reveal data-reveal-delay="220" className="pill-cta" style={{ background: "var(--color-accent)", color: "#fff", fontWeight: 700, fontSize: 18, padding: "16px 38px", borderRadius: 999, boxShadow: "var(--shadow-md)", display: "inline-block" }}>
            לתיאום פגישת היכרות ←
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
