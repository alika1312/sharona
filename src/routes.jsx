import Layout from "./components/Layout";
import Redirect from "./components/Redirect";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import { ArticlesPage } from "./Pages/ArticlesPage";
import { ExperiencesPage } from "./Pages/ExperiencesPage";
import { ExperiencePage } from "./Pages/ExperiencePage";
import { WorkshopPage } from "./Pages/WorkshopPage";
import { ArticlePage } from "./Pages/ArticlePage";
import WorkshopsPage from "./Pages/WorkshopsPage";
import FaqPage from "./Pages/FaqPage";
import AccessibilityPage from "./Pages/AccessibilityPage";
import PrivacyPage from "./Pages/PrivacyPage";
import NotFoundPage from "./Pages/NotFoundPage";
import { articles } from "./information/articles";
import { experiences } from "./information/experiences";
import { workshops } from "./information/workshops";

// react-router data routes, consumed by vite-react-ssg for static generation.
export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      // Legacy alias — the original site served the homepage at /home.
      { path: "home", element: <Redirect to="/" /> },
      { path: "about", element: <AboutPage /> },
      { path: "experiences", element: <ExperiencesPage /> },
      {
        path: "experiences/:slug",
        element: <ExperiencePage />,
        // one static page per treatment area, each with its own SEO
        getStaticPaths: () => experiences.map((e) => `experiences/${e.slug}`),
      },
      { path: "workshops", element: <WorkshopsPage /> },
      {
        path: "workshops/:slug",
        element: <WorkshopPage />,
        // one static page per workshop, each a link Sharona can send
        getStaticPaths: () => workshops.map((w) => `workshops/${w.slug}`),
      },
      { path: "articles", element: <ArticlesPage /> },
      { path: "faq", element: <FaqPage /> },
      { path: "accessibility", element: <AccessibilityPage /> },
      { path: "privacy", element: <PrivacyPage /> },
      {
        path: "article/:id",
        element: <ArticlePage />,
        // Pre-render one static page per article.
        getStaticPaths: () => articles.map((a) => `article/${a.id}`),
      },
      // Redirects from the previous (typo'd) paths so old links keep working.
      { path: "workshop", element: <Redirect to="/workshops" /> },
      { path: "articals", element: <Redirect to="/articles" /> },
      { path: "artical", element: <Redirect to="/articles" /> },
      // vite-react-ssg skips "*" routes, so the 404 page is also given a real
      // path to be prerendered at (dist/404/index.html, the Apache ErrorDocument).
      { path: "404", element: <NotFoundPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
