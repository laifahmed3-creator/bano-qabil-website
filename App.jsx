
import { useState } from "react";
import Navbar from "./navbar";
import Hero from "./hero";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`app ${darkMode ? "dark" : "green"}`}>
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((current) => !current)}
      />
      <Hero />
    </div>
  );
}

export default App;