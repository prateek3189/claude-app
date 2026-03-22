import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header({ isDark, onToggleTheme }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  }

  function handleRandom() {
    fetch("/api/articles")
      .then((r) => r.json())
      .then((articles) => {
        if (articles.length > 0) {
          const random = articles[Math.floor(Math.random() * articles.length)];
          navigate(`/wiki/${random.slug}`);
        }
      });
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>W</span>
          <span className={styles.logoMeta}>
            <span className={styles.logoTitle}>SimpleWiki</span>
            <span className={styles.logoSub}>The Free Encyclopedia</span>
          </span>
        </Link>

        <form className={styles.searchForm} onSubmit={handleSearch}>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search SimpleWiki"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search articles"
          />
          <button type="submit" className={styles.searchBtn}>Search</button>
        </form>

        <button onClick={handleRandom} className={styles.randomBtn}>
          Random article
        </button>

        <button onClick={onToggleTheme} className={styles.themeBtn} aria-label="Toggle dark mode">
          {isDark ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}
