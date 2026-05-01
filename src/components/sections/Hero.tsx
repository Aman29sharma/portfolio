"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, ChevronDown, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import Image from "next/image";

const roles = portfolioData.roles;

export default function Hero({ theme }: { theme: string }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isDark = theme === "dark";

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  };
  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)";
  };

  const socials = [
    { icon: Github, href: portfolioData.github, label: "GitHub" },
    { icon: Linkedin, href: portfolioData.linkedin, label: "LinkedIn" },
    { icon: Twitter, href: portfolioData.twitter, label: "Twitter" },
    { icon: Mail, href: `mailto:${portfolioData.email}`, label: "Email" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-500 text-xs font-mono mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`font-display text-5xl md:text-7xl font-bold leading-[1.05] mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">Aman</span>
            <br />
            Sharma
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex items-center gap-2 mb-6 h-10"
          >
            <span className={`text-xl font-body ${isDark ? "text-[#8892A4]" : "text-gray-500"}`}>I&apos;m a</span>
            <span className="text-xl text-cyan-500 font-mono font-semibold">
              {displayed}<span className="animate-pulse">|</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className={`text-lg leading-relaxed mb-8 max-w-lg font-body ${isDark ? "text-[#8892A4]" : "text-gray-500"}`}
          >
            {portfolioData.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a href="#projects" className="px-6 py-3 bg-cyan-500 text-white font-display font-semibold rounded-xl hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95">
              View My Work
            </a>
            <a
              href="/resume.pdf"
              download="Aman_Sharma_Resume.pdf"
              className={`flex items-center gap-2 px-6 py-3 border font-display font-semibold rounded-xl transition-all ${
                isDark ? "border-[#1C2230] text-white hover:border-cyan-400/40 hover:bg-cyan-400/5" : "border-gray-300 text-gray-700 hover:border-cyan-400 hover:bg-cyan-50"
              }`}
            >
              <Download size={16} /> Resume
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-200 ${
                  isDark ? "border-[#1C2230] text-[#8892A4] hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-cyan-400/5" : "border-gray-200 text-gray-400 hover:text-cyan-500 hover:border-cyan-300 hover:bg-cyan-50"
                }`}
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="hidden lg:flex justify-center"
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transition: "transform 0.1s ease" }}
            className={`relative w-[360px] rounded-2xl border p-8 cursor-default select-none overflow-hidden ${
              isDark ? "border-[#1C2230] bg-[#0E1218]" : "border-gray-200 bg-white shadow-xl"
            }`}
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-400/10 rounded-full blur-[60px]" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/10 rounded-full blur-[60px]" />

            {/* Profile Photo */}
            <div className="relative z-10 w-24 h-24 rounded-2xl overflow-hidden border-2 border-cyan-400/30 mb-6">
              <Image
                src={portfolioData.photo}
                alt="Aman Sharma"
                fill
                className="object-cover object-top"
                sizes="96px"
              />
            </div>

            <div className="relative z-10">
              <h3 className={`font-display text-2xl font-bold mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                {portfolioData.name}
              </h3>
              <p className="text-cyan-500 font-mono text-sm mb-4">@aman29sharma</p>

              <div className="space-y-3">
                {[
                  { label: "College", value: "MITS-DU, Gwalior" },
                  { label: "CGPA", value: portfolioData.cgpa + " / 10" },
                  { label: "Batch", value: "2024 – 2028" },
                  { label: "Branch", value: "IT (IoT)" },
                ].map(({ label, value }) => (
                  <div key={label} className={`flex justify-between items-center py-2 border-b ${isDark ? "border-[#1C2230]" : "border-gray-100"}`}>
                    <span className={`text-xs font-mono uppercase tracking-wider ${isDark ? "text-[#4A5568]" : "text-gray-400"}`}>{label}</span>
                    <span className={`text-sm font-body font-medium ${isDark ? "text-[#E2E8F0]" : "text-gray-700"}`}>{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 px-3 py-2 rounded-lg bg-green-400/5 border border-green-400/20">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-500 font-mono">Open to internships & projects</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-colors ${isDark ? "text-[#4A5568] hover:text-cyan-400" : "text-gray-300 hover:text-cyan-500"}`}
      >
        <span className="text-xs font-mono">scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
