import React, { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./compounds/Navbar";
import Home from "./pages/Home";
import About from "./pages/about";
import Courses from "./pages/courses";
import Faculty from "./pages/Faculty";
import Footer from "./compounds/Footer";
import News from "./pages/news";
import Students from "./pages/students";
import Campuses from "./pages/campuses";
import Careers from "./pages/careers";
import Complaints from "./pages/complaints";

const ROUTE_MAP = {
  home: "/",
  about: "/about",
  students: "/students",
  courses: "/courses",
  faculty: "/faculty",
  campuses: "/campuses",
  news: "/news",
  careers: "/careers",
  complaints: "/complaints",
};

function AppShell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const matched = Object.entries(ROUTE_MAP).find(([, path]) => path === pathname);
    setActiveSection(matched ? matched[0] : "home");
  }, [pathname]);

  const handleNavigate = (target) => {
    const path = ROUTE_MAP[target] || "/";
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell" data-active-page={activeSection}>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home onNavigate={handleNavigate} />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/students" element={<Students />} />
          <Route path="/campuses" element={<Campuses onNavigate={handleNavigate} />} />
          <Route path="/news" element={<News onNavigate={handleNavigate} />} />
          <Route path="/careers" element={<Careers onNavigate={handleNavigate} />} />
          <Route path="/complaints" element={<Complaints onNavigate={handleNavigate} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
