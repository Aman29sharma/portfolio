"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Twitter } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Contact({ theme }: { theme: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = theme === "dark";

  const cardCls = isDark ? "border-[#1C2230] bg-[#0E1218]" : "border-slate-200 bg-white shadow-sm";

  const infos = [
    { icon: Mail,  label: "Email",  value: portfolioData.email, href: `mailto:${portfolioData.email}` },
    { icon: Phone, label: "Phone",  value: portfolioData.phone, href: `tel:${portfolioData.phone}` },
  ];

  const socials = [
    { icon: Github,   href: portfolioData.github,   label: "GitHub" },
    { icon: Linkedin, href: portfolioData.linkedin, label: "LinkedIn" },
    { icon: Twitter,  href: portfolioData.twitter,  label: "Twitter" },
  ];

  return (
    <section id="contact" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-sm tracking-widest uppercase" style={{ color: "var(--section-label)" }}>
            07 / Contact
          </span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${isDark ? "text-white" : "text-slate-900"}`}>
            Let&apos;s Talk
          </h2>
        </motion.div>

        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-lg font-body leading-relaxed mb-10 ${isDark ? "text-[#8892A4]" : "text-slate-600"}`}
          >
            I&apos;m currently open to internships, freelance projects, and interesting collaborations.
            Whether you have a project in mind or just want to say hi — my inbox is always open!
          </motion.p>

          {/* Contact info cards */}
          <div className="space-y-4 mb-10">
            {infos.map(({ icon: Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={`flex items-center gap-4 p-5 rounded-2xl border card-hover transition-all group ${cardCls}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                  isDark
                    ? "bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 group-hover:bg-cyan-400/20"
                    : "bg-cyan-50 border border-cyan-200 text-cyan-600 group-hover:bg-cyan-100"
                }`}>
                  <Icon size={20} />
                </div>
                <div>
                  <div className={`text-xs font-mono uppercase tracking-wider mb-0.5 ${isDark ? "text-[#4A5568]" : "text-slate-400"}`}>
                    {label}
                  </div>
                  <div className={`font-body font-semibold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>
                    {value}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.45 }}
          >
            <p className={`text-xs font-mono uppercase tracking-widest mb-4 ${isDark ? "text-[#4A5568]" : "text-slate-400"}`}>
              Find me on
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border font-mono text-sm transition-all ${
                    isDark
                      ? "border-[#1C2230] text-[#8892A4] hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/5"
                      : "border-slate-200 text-slate-500 hover:text-cyan-600 hover:border-cyan-300 hover:bg-cyan-50"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
