import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import Home from "./pages/Home.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Achievements from "./pages/Achievements.jsx";
import Loading from "./pages/Loading.jsx";

export default function App() {
  
  // Loading Screen
  const [isLoading, setIsLoading] = useState(true);

  // Dark Mode
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("gp-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // For Loading
  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  // For Dark Mode
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("gp-theme", dark ? "dark" : "light");
  }, [dark]);

  // Location After Loading
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  if (isLoading) {
    return <Loading />;
  }

  // Avoid Right Clicking
  const disableRightClick = (event) => {
    event.preventDefault();
  }

  // For Right Clicking Functionality
  document.addEventListener("contextmenu", disableRightClick);

  return (
    <SiteLayout dark={dark} onToggleTheme={() => setDark(v => !v)}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/achievements" element={<Achievements />} />
      </Routes>
    </SiteLayout>
  );
}