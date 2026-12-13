import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./styles/theme.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/impact.css";
import "./styles/interactions.css";
import "./styles/responsive.css";
import "./styles/upcoming.css";
import "./styles/roadmap.css";
import "./styles/footer.css";

function readTheme() {
  try {
    return localStorage.getItem("theme") === "dark";
  } catch {
    return false;
  }
}

function App() {
  const [darkMode, setDarkMode] = useState(readTheme);

  useEffect(() => {
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      // storage can be blocked; the toggle still works
    }
  }, [darkMode]);

  return (
    <div className={`app ${darkMode ? "dark" : "green"}`}>
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((v) => !v)} />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
