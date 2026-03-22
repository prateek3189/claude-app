import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Sidebar.module.css";

const categories = [
  "Programming Languages",
  "Web Development",
  "Frameworks",
];

const aboutLinks = [
  { label: "About SimpleWiki", path: "/" },
  { label: "Help", path: "/" },
];

export default function Sidebar() {
  const location = useLocation();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("/api/articles")
      .then((r) => r.json())
      .then(setArticles)
      .catch(() => {});
  }, []);

  return (
    <aside className={styles.sidebar}>
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Navigation</h3>
        <ul className={styles.navList}>
          <li>
            <Link
              to="/"
              className={`${styles.navLink} ${location.pathname === "/" ? styles.active : ""}`}
            >
              Main Page
            </Link>
          </li>
          {articles.map((a) => (
            <li key={a.id}>
              <Link
                to={`/wiki/${a.slug}`}
                className={`${styles.navLink} ${location.pathname === `/wiki/${a.slug}` ? styles.active : ""}`}
              >
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Categories</h3>
        <ul className={styles.navList}>
          {categories.map((cat) => (
            <li key={cat}>
              <Link
                to={`/search?q=${encodeURIComponent(cat)}`}
                className={styles.navLink}
              >
                {cat}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>About</h3>
        <ul className={styles.navList}>
          {aboutLinks.map((item) => (
            <li key={item.label}>
              <Link to={item.path} className={styles.navLink}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
