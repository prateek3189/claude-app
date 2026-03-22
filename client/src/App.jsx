import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import ArticlePage from "./pages/ArticlePage";
import EditPage from "./pages/EditPage";
import NewArticlePage from "./pages/NewArticlePage";
import SearchPage from "./pages/SearchPage";
import styles from "./App.module.css";

export default function App() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <div className={styles.app}>
      <Header isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />
      <div className={styles.body}>
        <Sidebar />
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/wiki/:slug" element={<ArticlePage />} />
            <Route path="/wiki/:slug/edit" element={<EditPage />} />
            <Route path="/new" element={<NewArticlePage />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
