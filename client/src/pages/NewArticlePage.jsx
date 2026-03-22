import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import ArticleForm from "../components/ArticleForm";
import styles from "./FormPage.module.css";

export default function NewArticlePage() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(data) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create article");
      }
      const article = await res.json();
      navigate(`/wiki/${article.slug}`);
    } catch (e) {
      setError(e.message);
      setSaving(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/">Main Page</Link>
        <span className={styles.sep}>&rsaquo;</span>
        <span>Create New Article</span>
      </div>
      <h1 className={styles.title}>Create New Article</h1>
      {error && <p className={styles.error}>{error}</p>}
      <ArticleForm onSubmit={handleSubmit} saving={saving} submitLabel="Create Article" />
    </div>
  );
}
