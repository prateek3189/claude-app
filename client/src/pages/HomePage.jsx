import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";

const DID_YOU_KNOW = [
  "JavaScript was created in just 10 days by Brendan Eich",
  "React was first deployed on Facebook's News Feed in 2011",
  "Node.js allows JavaScript to run on servers",
  "TypeScript is a superset of JavaScript developed by Microsoft",
];

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/articles")
      .then((r) => r.json())
      .then((data) => { setArticles(data); setLoading(false); })
      .catch(() => { setError("Failed to load articles."); setLoading(false); });
  }, []);

  return (
    <div className={styles.home}>
      {/* Welcome banner */}
      <div className={styles.welcomeBanner}>
        <h1 className={styles.welcomeTitle}>Welcome to SimpleWiki</h1>
        <p className={styles.welcomeSubtitle}>the free encyclopedia that anyone can edit.</p>
        <p className={styles.welcomeCount}>
          {loading ? "..." : articles.length} articles in English
        </p>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {/* Featured Articles grid */}
      {!loading && !error && articles.length > 0 && (
        <section className={styles.featuredSection}>
          <h2 className={styles.sectionTitle}>Featured Articles</h2>
          <div className={styles.grid}>
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Did you know */}
      {!loading && (
        <div className={styles.didYouKnow}>
          <h3 className={styles.dykTitle}>Did you know...</h3>
          <ul className={styles.dykList}>
            {DID_YOU_KNOW.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function ArticleCard({ article }) {
  const date = new Date(article.lastEdited).toLocaleDateString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>
        <Link to={`/wiki/${article.slug}`}>{article.title}</Link>
      </h3>
      <p className={styles.cardDate}>Last modified: {date}</p>
      <div className={styles.cardTags}>
        {article.categories.map((c) => (
          <Link key={c} to={`/search?q=${encodeURIComponent(c)}`} className={styles.tag}>
            {c}
          </Link>
        ))}
      </div>
    </div>
  );
}
