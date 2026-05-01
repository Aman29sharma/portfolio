"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Certifications({ theme }: { theme: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = theme === "dark";
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="certifications" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-sm text-cyan-500 tracking-widest uppercase">05 / Certifications</span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${isDark ? "text-white" : "text-gray-900"}`}>
            Verified Learning
          </h2>
          <p className={`mt-3 font-body ${isDark ? "text-[#8892A4]" : "text-gray-500"}`}>
            Click any certificate to view it
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioData.certifications.map((cert, i) => (
            <motion.a
              key={i}
              href={cert.file}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`group relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                isDark
                  ? "border-[#1C2230] bg-[#0E1218] hover:border-cyan-400/30"
                  : "border-gray-200 bg-white hover:border-cyan-300 shadow-sm hover:shadow-md"
              }`}
            >
              {/* Color top bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl transition-all"
                style={{ background: hoveredIdx === i ? cert.color : "transparent" }}
              />
              {/* Glow */}
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `${cert.color}20` }}
              />

              <div className="relative z-10">
                <span className="text-3xl block mb-3">{cert.icon}</span>
                <h3 className={`font-display font-semibold text-sm leading-snug mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                  {cert.title}
                </h3>
                <p className={`text-xs font-mono mb-3 ${isDark ? "text-[#4A5568]" : "text-gray-400"}`}>
                  {cert.issuer}
                </p>
                <div className="flex items-center gap-1 text-xs font-mono" style={{ color: cert.color }}>
                  <ExternalLink size={11} />
                  <span>View Certificate</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
