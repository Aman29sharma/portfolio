"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Download } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isDark
              ? "bg-[#080B0F]/90 backdrop-blur-xl border-b border-[#1C2230]"
              : "bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-500 font-mono font-bold text-sm group-hover:bg-cyan-400/20 transition-all">
              AS
            </span>
            <span className={`font-display font-semibold hidden sm:block ${isDark ? "text-white" : "text-gray-900"}`}>
              Aman Sharma
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-2 text-sm rounded-lg transition-colors duration-200 font-body ${
                  isDark ? "text-[#8892A4] hover:text-cyan-400 hover:bg-cyan-400/5" : "text-gray-500 hover:text-cyan-600 hover:bg-cyan-50"
                }`}
              >
                {link.label}
              </a>
            ))}

            {/* Resume Download Button */}
            <a
              href="/resume.pdf"
              download="Aman_Sharma_Resume.pdf"
              className="ml-2 flex items-center gap-1.5 px-4 py-2 text-sm border border-cyan-400/40 text-cyan-500 rounded-lg hover:bg-cyan-400/10 transition-all font-body font-medium"
            >
              <Download size={14} />
              Resume
            </a>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`ml-2 w-9 h-9 rounded-lg border flex items-center justify-center transition-all ${
                isDark ? "border-[#1C2230] text-[#8892A4] hover:text-yellow-400 hover:border-yellow-400/30" : "border-gray-200 text-gray-500 hover:text-purple-500 hover:border-purple-300"
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button onClick={toggleTheme} className={`w-9 h-9 rounded-lg border flex items-center justify-center ${isDark ? "border-[#1C2230] text-[#8892A4]" : "border-gray-200 text-gray-500"}`}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              className={`p-2 ${isDark ? "text-[#8892A4]" : "text-gray-500"}`}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-x-0 top-16 z-40 border-b md:hidden ${
              isDark ? "bg-[#0E1218]/95 backdrop-blur-xl border-[#1C2230]" : "bg-white/95 backdrop-blur-xl border-gray-200"
            }`}
          >
            <div className="flex flex-col p-4 gap-1">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-lg transition-all font-body ${
                    isDark ? "text-[#8892A4] hover:text-cyan-400 hover:bg-cyan-400/5" : "text-gray-600 hover:text-cyan-600 hover:bg-cyan-50"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/resume.pdf"
                download="Aman_Sharma_Resume.pdf"
                className="mt-2 flex items-center justify-center gap-2 px-4 py-3 border border-cyan-400/40 text-cyan-500 rounded-lg hover:bg-cyan-400/10 transition-all font-body font-medium"
              >
                <Download size={14} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
