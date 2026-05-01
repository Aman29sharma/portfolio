"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience({ theme }: { theme: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = theme === "dark";

  const cardCls = isDark ? "border-[#1C2230] bg-[#0E1218]" : "border-slate-200 bg-white shadow-sm";

  return (
    <section id="experience" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.6}} className="mb-16">
          <span className="font-mono text-sm tracking-widest uppercase" style={{color:"var(--section-label)"}}>04 / Experience</span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${isDark?"text-white":"text-slate-900"}`}>Where I&apos;ve Been</h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px timeline-line"/>

          <div className="space-y-8">
            {portfolioData.experience.map((exp,i)=>(
              <motion.div key={i} initial={{opacity:0,x:-30}} animate={inView?{opacity:1,x:0}:{}} transition={{delay:i*0.12,duration:0.6}}
                className="relative pl-16">
                {/* Dot */}
                <div className={`absolute left-4 top-6 w-4 h-4 rounded-full border-2 z-10 -translate-x-1/2 ${
                  isDark ? "bg-cyan-400 border-[#080B0F]" : "bg-cyan-600 border-[#F0F4F8]"
                }`}/>

                <div className={`p-6 rounded-2xl border card-hover ${cardCls}`}>
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-1">
                    <div>
                      <h3 className={`font-display text-lg font-bold ${isDark?"text-white":"text-slate-900"}`}>{exp.role}</h3>
                      <p className={`font-mono text-sm font-semibold mt-0.5 ${isDark?"text-cyan-400":"text-cyan-600"}`}>{exp.company}</p>
                    </div>
                    <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-mono border ${
                      exp.type === "Remote"
                        ? isDark ? "border-blue-400/30 bg-blue-400/5 text-blue-400" : "border-blue-300 bg-blue-50 text-blue-600"
                        : isDark ? "border-emerald-400/30 bg-emerald-400/5 text-emerald-400" : "border-emerald-300 bg-emerald-50 text-emerald-600"
                    }`}>{exp.type}</span>
                  </div>

                  <div className={`flex items-center gap-1.5 text-xs font-mono mb-4 ${isDark?"text-[#4A5568]":"text-slate-400"}`}>
                    <Calendar size={11}/> {exp.duration}
                  </div>

                  <ul className="space-y-2">
                    {exp.points.map((pt,j)=>(
                      <li key={j} className={`flex items-start gap-2 text-sm font-body leading-relaxed ${isDark?"text-[#8892A4]":"text-slate-600"}`}>
                        <span className={`mt-1 shrink-0 ${isDark?"text-cyan-400":"text-cyan-600"}`}>▸</span>{pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
