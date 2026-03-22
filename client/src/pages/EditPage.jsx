import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ArticleForm from "../components/ArticleForm";
import styles from "./FormPage.module.css";

export default function EditPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/articles/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("Article not found");
        return r.json();
      })
      .then((data) => { setArticle(data); setLoading(false); })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, [slug]);

  async function handleSubmit(data) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/articles/${article.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save");
      }
      navigate(`/wiki/${slug}`);
    } catch (e) {
      setError(e.message);
      setSaving(false);
    }
  }

  if (loading) return <p className={styles.status}>Loading...</p>;
  if (error && !article) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/">Main Page</Link>
        <span className={styles.sep}>&rsaquo;</span>
        <Link to={`/wiki/${slug}`}>{article.title}</Link>
        <span className={styles.sep}>&rsaquo;</span>
        <span>Edit</span>
      </div>
      <h1 className={styles.title}>Editing: {article.title}</h1>
      {error && <p className={styles.error}>{error}</p>}
      <ArticleForm
        initial={article}
        onSubmit={handleSubmit}
        saving={saving}
        submitLabel="Save Changes"
      />
    </div>
  );
}
