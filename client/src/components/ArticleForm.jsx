import { useState } from "react";
import styles from "./ArticleForm.module.css";

const DEFAULT = { title: "", summary: "", content: "", categories: "" };

export default function ArticleForm({ initial, onSubmit, saving, submitLabel }) {
  const [form, setForm] = useState(
    initial
      ? {
          title: initial.title,
          summary: initial.summary,
          content: initial.content,
          categories: initial.categories.join(", "),
        }
      : DEFAULT
  );

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const categories = form.categories
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);
    onSubmit({ ...form, categories });
  }

  const valid = form.title.trim() && form.summary.trim() && form.content.trim();

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          className={styles.input}
          value={form.title}
          onChange={set("title")}
          placeholder="Article title"
          required
          disabled={saving}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="summary">Summary *</label>
        <textarea
          id="summary"
          className={styles.textarea}
          rows={3}
          value={form.summary}
          onChange={set("summary")}
          placeholder="One or two sentence overview of the article..."
          required
          disabled={saving}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="content">
          Content *
          <span className={styles.hint}>
            Use ## for headings, ### for subheadings, - for lists, **bold**, *italic*
          </span>
        </label>
        <textarea
          id="content"
          className={`${styles.textarea} ${styles.contentArea}`}
          rows={20}
          value={form.content}
          onChange={set("content")}
          placeholder={"## Introduction\n\nWrite your article content here...\n\n## History\n\n..."}
          required
          disabled={saving}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="categories">
          Categories
          <span className={styles.hint}>Comma-separated (e.g. Science, History)</span>
        </label>
        <input
          id="categories"
          type="text"
          className={styles.input}
          value={form.categories}
          onChange={set("categories")}
          placeholder="Programming Languages, Web Technologies"
          disabled={saving}
        />
      </div>

      <div className={styles.actions}>
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={!valid || saving}
        >
          {saving ? "Saving..." : submitLabel || "Save"}
        </button>
      </div>
    </form>
  );
}
