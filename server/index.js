const express = require("express");
const cors = require("cors");
const db = require("./data/articles");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// GET all articles (summary only)
app.get("/api/articles", (req, res) => {
  const { search } = req.query;
  if (search && search.trim()) {
    return res.json(db.searchArticles(search.trim()));
  }
  res.json(db.getAllArticles());
});

// GET single article by slug
app.get("/api/articles/:slug", (req, res) => {
  const article = db.getArticleBySlug(req.params.slug);
  if (!article) return res.status(404).json({ error: "Article not found" });
  db.incrementViews(req.params.slug);
  res.json(article);
});

// POST create article
app.post("/api/articles", (req, res) => {
  const { title, summary, content, categories } = req.body;
  if (!title || !summary || !content) {
    return res.status(400).json({ error: "title, summary, and content are required" });
  }
  const article = db.createArticle({ title, summary, content, categories });
  res.status(201).json(article);
});

// PUT update article
app.put("/api/articles/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const article = db.updateArticle(id, req.body);
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
});

// DELETE article
app.delete("/api/articles/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const ok = db.deleteArticle(id);
  if (!ok) return res.status(404).json({ error: "Article not found" });
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Wiki server running at http://localhost:${PORT}`);
});
