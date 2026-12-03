// Generates sitemap.xml, robots.txt and llms.txt from the site's route + article
// data, so they stay in sync. Output goes to /public (copied into /dist by Vite).
// Run before the build (see package.json "build" script).
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { writeFile } from "node:fs/promises";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const BASE = "https://sharona-bar-nes.com";

const { articles } = await import(
  pathToFileURL(resolve(root, "src/information/articles.js")).href
);
// Same derivation the article page uses, so llms.txt matches the emitted <meta>.
const { articleDescription, normalize, trimToWord } = await import(
  pathToFileURL(resolve(root, "src/information/articleMeta.js")).href
);

// The FAQ goes into llms.txt in full, so AI crawlers read every answer as
// plain text even though the page shows them collapsed. Placeholders
// (todo) stay out, as they do in the FAQPage schema.
const { faqs } = await import(
  pathToFileURL(resolve(root, "src/information/faq.js")).href
);

// Canonical page list (mirrors the <Head> titles/descriptions in src/Pages/*).
const staticPages = [
  {
    path: "/",
    title: "בית",
    desc: "יועצת ומטפלת בטיפול רגשי, ייעוץ זוגי, הדרכת הורים, טראומה ומשבר – בקליניקה בצור הדסה ואונליין לישראלים בארץ ובחו״ל.",
  },
  {
    path: "/about/",
    title: "קצת עליי",
    desc: "השכלה, הכשרות והאני מאמין הטיפולי של שרונה קדושאי בר-נס.",
  },
  {
    path: "/experiences/",
    title: "תחומי הטיפול",
    desc: "טיפול רגשי, ייעוץ וטיפול זוגי, טיפול במשברים ובטראומה, הדרכת הורים, גירושין בכבוד הדדי וייעוץ והכוונה בצמתי קריירה ולימודים.",
  },
  {
    path: "/workshops/",
    title: "סדנאות",
    desc: "סדנאות ומפגשים חווייתיים | הרצאות וסדנאות לקבוצות – כלים מעשיים לתקשורת, קרבה וצמיחה.",
  },
  {
    path: "/articles/",
    title: "מאמרים",
    desc: "מאמרים בנושאי משבר, טראומה, זוגיות, גירושין, אובדן וצמיחה אישית.",
  },
  {
    path: "/faq/",
    title: "שאלות נפוצות",
    desc: "תשובות לשאלות הנפוצות לפני שמתחילים טיפול: תחומי הטיפול, מיקום המפגשים, טיפול אונליין בזום, שפות הטיפול, למי הטיפול מתאים וההכשרה שלי.",
  },
  {
    path: "/accessibility/",
    title: "הצהרת נגישות",
    desc: "הצהרת הנגישות של האתר: ההתאמות שבוצעו לפי תקן ישראלי 5568 ודרכי פנייה לדיווח על בעיות נגישות.",
  },
  {
    path: "/privacy/",
    title: "מדיניות פרטיות",
    desc: "איזה מידע נאסף באתר, למה, אצל מי הוא נשמר, עוגיות, והזכויות שלכם לפי חוק הגנת הפרטיות.",
  },
];

const { experiences } = await import(
  pathToFileURL(resolve(root, "src/information/experiences.js")).href
);
const { workshops } = await import(
  pathToFileURL(resolve(root, "src/information/workshops.js")).href
);

// One page per treatment area and per workshop (see ExperiencePage /
// WorkshopPage — the same titles and descriptions they emit).
const areaPages = experiences.map((e) => ({
  path: `/experiences/${e.slug}/`,
  title: e.title.trim(),
  desc: e.seoDescription,
}));
const workshopPages = workshops.map((w) => ({
  path: `/workshops/${w.slug}/`,
  title: normalize(w.title),
  desc: trimToWord(w.summary),
}));

const articlePages = articles.map((a) => ({
  path: `/article/${a.id}/`,
  title: normalize(a.title),
  desc: articleDescription(a),
}));

const allPages = [...staticPages, ...areaPages, ...workshopPages, ...articlePages];

// ---- sitemap.xml ----
// No <lastmod>: stamping every URL with the build date claimed every page
// changed on every deploy, which teaches search engines to ignore the field.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map((p) => `  <url>\n    <loc>${BASE}${p.path}</loc>\n  </url>`)
  .join("\n")}
</urlset>
`;

// ---- robots.txt ----
const robots = `User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml
`;

// ---- llms.txt ----
const llms = `# שרונה קדושאי בר-נס (M.A)

> יועצת ומטפלת חינוכית-רגשית. מתמחה בטיפול רגשי, ייעוץ וטיפול זוגי, הדרכת הורים, טיפול במשבר ובטראומה, וייעוץ בתחומי תעסוקה וקריירה. טיפול קצר מועד ליחידים, זוגות, משפחות וקבוצות – אונליין ובאזור ירושלים ומבשרת ציון, בעברית (אפשרי גם בשילוב אנגלית).

## עמודים
${staticPages
  .map((p) => `- [${p.title}](${BASE}${p.path}): ${p.desc}`)
  .join("\n")}

## תחומי הטיפול
${areaPages
  .map((p) => `- [${p.title}](${BASE}${p.path}): ${p.desc}`)
  .join("\n")}

## סדנאות
${workshopPages
  .map((p) => `- [${p.title}](${BASE}${p.path}): ${p.desc}`)
  .join("\n")}

## מאמרים
${articlePages
  .map((p) => `- [${p.title}](${BASE}${p.path}): ${p.desc}`)
  .join("\n")}

## שאלות נפוצות
${faqs
  .filter((f) => !f.todo)
  .map((f) => `### ${f.q}\n${f.a}`)
  .join("\n\n")}
`;

await Promise.all([
  writeFile(resolve(root, "public/sitemap.xml"), sitemap, "utf8"),
  writeFile(resolve(root, "public/robots.txt"), robots, "utf8"),
  writeFile(resolve(root, "public/llms.txt"), llms, "utf8"),
]);

console.log(
  `[generate-seo] wrote sitemap.xml (${allPages.length} urls), robots.txt, llms.txt`
);
