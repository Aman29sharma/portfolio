"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Achievements({ theme }: { theme: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = theme === "dark";

  return (
    <section id="achievements" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.6}} className="mb-16">
          <span className="font-mono text-sm tracking-widest uppercase" style={{color:"var(--section-label)"}}>06 / Achievements</span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${isDark?"text-white":"text-slate-900"}`}>Milestones</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolioData.achievements.map((ach,i)=>(
            <motion.div key={i}
              initial={{opacity:0,y:40}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:i*0.12,duration:0.6}}
              className={`relative group p-6 rounded-2xl border card-hover overflow-hidden ${
                isDark ? "border-[#1C2230] bg-[#0E1218]" : "border-slate-200 bg-white shadow-sm"
              }`}
            >
              <div className={`absolute top-4 right-4 font-display text-6xl font-bold select-none transition-all ${
                isDark ? "text-white/[0.03] group-hover:text-white/[0.06]" : "text-slate-900/[0.04] group-hover:text-slate-900/[0.07]"
              }`}>
                0{i+1}
              </div>
              <div className="relative z-10">
                <span className="text-4xl block mb-4">{ach.icon}</span>
                <h3 className={`font-display text-base font-bold mb-2 ${isDark?"text-white":"text-slate-900"}`}>{ach.title}</h3>
                <p className={`text-sm font-body leading-relaxed ${isDark?"text-[#8892A4]":"text-slate-500"}`}>{ach.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
