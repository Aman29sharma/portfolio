"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const isDark = theme === "dark";

  return (
    <main
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-300 ${
        isDark ? "bg-[#080B0F] text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {isDark && (
        <>
          <div className="fixed inset-0 grid-bg opacity-60 pointer-events-none z-0" />
          <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
          <div className="fixed bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
          <div className="fixed top-1/2 left-0 w-[400px] h-[400px] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
        </>
      )}
      {!isDark && (
        <div className="fixed inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 20%, rgba(6,182,212,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.04) 0%, transparent 50%)"
          }}
        />
      )}

      <div className="relative z-10">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <Hero theme={theme} />
        <About theme={theme} />
        <Skills theme={theme} />
        <Projects theme={theme} />
        <Experience theme={theme} />
        <Certifications theme={theme} />
        <Achievements theme={theme} />
        <Contact theme={theme} />
        <Footer theme={theme} />
      </div>
    </main>
  );
}
