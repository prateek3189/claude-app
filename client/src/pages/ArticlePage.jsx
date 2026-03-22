import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import styles from "./ArticlePage.module.css";

// Simple markdown-like renderer for our article format
function renderContent(text) {
  const lines = text.split("\n");
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className={styles.h2}>{line.slice(3)}</h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className={styles.h3}>{line.slice(4)}</h3>
      );
    } else if (line.startsWith("- ")) {
      // collect list items
      const items = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className={styles.ul}>
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
          ))}
        </ul>
      );
      continue;
    } else if (line.trim() === "") {
      // skip blank lines
    } else {
      elements.push(
        <p key={i} className={styles.p} dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
      );
    }
    i++;
  }
  return elements;
}

function formatInline(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>");
}

export default function ArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/articles/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("Article not found");
        return r.json();
      })
      .then((data) => { setArticle(data); setLoading(false); })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, [slug]);

  async function handleDelete() {
    if (!window.confirm(`Delete "${article.title}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/articles/${article.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      navigate("/");
    } catch {
      alert("Failed to delete article.");
      setDeleting(false);
    }
  }

  if (loading) return <p className={styles.status}>Loading article...</p>;
  if (error) return (
    <div className={styles.notFound}>
      <h1>Article not found</h1>
      <p>The page <em>{slug}</em> does not exist on WikiNode.</p>
      <Link to="/">Return to Main Page</Link>
      {" · "}
      <Link to="/new">Create this article</Link>
    </div>
  );

  const sections = extractSections(article.content);

  return (
    <article className={styles.article}>
      {/* Title bar */}
      <div className={styles.titleBar}>
        <h1 className={styles.title}>{article.title}</h1>
        <div className={styles.actions}>
          <Link to={`/wiki/${slug}/edit`} className={styles.actionBtn}>Edit</Link>
          <button
            onClick={handleDelete}
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {/* Meta */}
      <div className={styles.meta}>
        <span className={styles.metaItem}>
          Last edited: {new Date(article.lastEdited).toLocaleDateString("en-US", {
            year: "numeric", month: "long", day: "numeric"
          })}
        </span>
        <span className={styles.metaItem}>{article.views.toLocaleString()} views</span>
      </div>

      {/* Categories */}
      {article.categories.length > 0 && (
        <div className={styles.categories}>
          <span className={styles.catLabel}>Categories:</span>
          {article.categories.map((c) => (
            <Link key={c} to={`/search?q=${encodeURIComponent(c)}`} className={styles.category}>
              {c}
            </Link>
          ))}
        </div>
      )}

      {/* Table of Contents */}
      {sections.length > 0 && (
        <div className={styles.toc}>
          <div className={styles.tocTitle}>Contents</div>
          <ol className={styles.tocList}>
            {sections.map((s, i) => (
              <li key={i} className={s.level === 3 ? styles.tocSub : ""}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Summary */}
      <p className={styles.summary}>{article.summary}</p>

      {/* Content */}
      <div className={styles.content}>
        {renderContent(article.content)}
      </div>
    </article>
  );
}

function extractSections(content) {
  return content.split("\n")
    .filter((l) => l.startsWith("## ") || l.startsWith("### "))
    .map((l) => {
      const level = l.startsWith("### ") ? 3 : 2;
      const title = l.slice(level === 2 ? 3 : 4);
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return { level, title, id };
    });
}
