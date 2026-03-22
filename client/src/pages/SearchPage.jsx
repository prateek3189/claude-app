import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import styles from "./SearchPage.module.css";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [inputVal, setInputVal] = useState(query);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setInputVal(query);
    setLoading(true);
    const url = query ? `/api/articles?search=${encodeURIComponent(query)}` : "/api/articles";
    fetch(url)
      .then((r) => r.json())
      .then((data) => { setResults(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [query]);

  function handleSubmit(e) {
    e.preventDefault();
    if (inputVal.trim()) {
      setSearchParams({ q: inputVal.trim() });
    } else {
      setSearchParams({});
    }
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        {query ? `Search results for "${query}"` : "All Articles"}
      </h1>

      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <input
          type="search"
          className={styles.input}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Search articles..."
          autoFocus
        />
        <button type="submit" className={styles.searchBtn}>Search</button>
      </form>

      {loading && <p className={styles.status}>Searching...</p>}

      {!loading && (
        <p className={styles.resultCount}>
          {results.length} {results.length === 1 ? "result" : "results"} found
        </p>
      )}

      <ul className={styles.results}>
        {results.map((article) => (
          <li key={article.id} className={styles.result}>
            <h2 className={styles.resultTitle}>
              <Link to={`/wiki/${article.slug}`}>{article.title}</Link>
            </h2>
            <p className={styles.resultSummary}>{article.summary}</p>
            <div className={styles.resultMeta}>
              {article.categories.map((c) => (
                <Link key={c} to={`/search?q=${encodeURIComponent(c)}`} className={styles.category}>
                  {c}
                </Link>
              ))}
              <span className={styles.views}>{article.views.toLocaleString()} views</span>
            </div>
          </li>
        ))}
      </ul>

      {!loading && results.length === 0 && (
        <div className={styles.noResults}>
          <p>No articles match your search.</p>
          <Link to="/new">Create a new article</Link>
        </div>
      )}
    </div>
  );
}
