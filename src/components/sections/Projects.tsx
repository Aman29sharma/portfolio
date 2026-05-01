"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Projects({ theme }: { theme: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = theme === "dark";

  return (
    <section id="projects" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.6}} className="mb-16">
          <span className="font-mono text-sm tracking-widest uppercase" style={{color:"var(--section-label)"}}>03 / Projects</span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${isDark?"text-white":"text-slate-900"}`}>Things I&apos;ve Built</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project,i)=>(
            <motion.div key={project.id}
              initial={{opacity:0,y:40}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:i*0.15,duration:0.6}}
              className={`group relative rounded-2xl border p-6 card-hover overflow-hidden flex flex-col ${
                isDark ? "border-[#1C2230] bg-[#0E1218]" : "border-slate-200 bg-white shadow-sm"
              }`}
            >
              {/* Top color bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-60" style={{background:`linear-gradient(90deg,${project.color},transparent)`}}/>
              {/* Glow */}
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background:`${project.color}18`}}/>

              <div className="relative z-10 mb-4">
                <span className="text-4xl block mb-4">{project.icon}</span>
                <h3 className={`font-display text-xl font-bold mb-2 ${isDark?"text-white":"text-slate-900"}`}>{project.title}</h3>
                <p className={`text-sm font-body leading-relaxed ${isDark?"text-[#8892A4]":"text-slate-500"}`}>{project.description}</p>
              </div>

              <ul className="relative z-10 flex-1 mb-5 space-y-1.5">
                {project.features.map(f=>(
                  <li key={f} className={`flex items-start gap-2 text-xs font-mono ${isDark?"text-[#4A5568]":"text-slate-400"}`}>
                    <span style={{color:project.color}} className="mt-0.5 shrink-0">▸</span>{f}
                  </li>
                ))}
              </ul>

              {/* Stack pills */}
              <div className="relative z-10 flex flex-wrap gap-2 mb-5">
                {project.stack.map(tech=>(
                  <span key={tech} className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                    style={{borderColor:`${project.color}30`,color:project.color,background:`${project.color}08`}}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="relative z-10 flex items-center gap-4">
                <a href={project.github} target="_blank" rel="noreferrer"
                  className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${isDark?"text-[#8892A4] hover:text-white":"text-slate-400 hover:text-slate-900"}`}>
                  <Github size={13}/> Code
                </a>
                <span className={`text-xs font-mono flex items-center gap-1.5 ${isDark?"text-[#4A5568]":"text-slate-300"}`}>
                  <ExternalLink size={13}/> Demo soon
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:0.6}} className="mt-12 text-center">
          <a href={portfolioData.github} target="_blank" rel="noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border font-mono text-sm transition-all ${
              isDark ? "border-[#1C2230] text-[#8892A4] hover:text-white hover:border-cyan-400/30" : "border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-400"
            }`}>
            <Github size={16}/> See all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
