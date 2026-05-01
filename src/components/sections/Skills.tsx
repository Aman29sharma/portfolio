"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const categoryColors: Record<string,{dark:string;light:string}> = {
  Mobile:      { dark:"border-cyan-400/30 bg-cyan-400/5 text-cyan-300",      light:"border-cyan-600/30 bg-cyan-50 text-cyan-700" },
  Web:         { dark:"border-blue-400/30 bg-blue-400/5 text-blue-300",       light:"border-blue-600/30 bg-blue-50 text-blue-700" },
  Backend:     { dark:"border-emerald-400/30 bg-emerald-400/5 text-emerald-300", light:"border-emerald-600/30 bg-emerald-50 text-emerald-700" },
  IoT:         { dark:"border-orange-400/30 bg-orange-400/5 text-orange-300", light:"border-orange-600/30 bg-orange-50 text-orange-700" },
  Tools:       { dark:"border-purple-400/30 bg-purple-400/5 text-purple-300", light:"border-purple-600/30 bg-purple-50 text-purple-700" },
  "CS Concepts":{ dark:"border-pink-400/30 bg-pink-400/5 text-pink-300",      light:"border-pink-600/30 bg-pink-50 text-pink-700" },
};

const categories = ["All", ...Object.keys(categoryColors)];

export default function Skills({ theme }: { theme: string }) {
  const [active, setActive] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = theme === "dark";

  const filtered = active === "All" ? portfolioData.skills : portfolioData.skills.filter(s => s.category === active);

  const filterBtn = (cat: string) => {
    if (active === cat) return isDark
      ? "border-cyan-400 bg-cyan-400/10 text-cyan-400"
      : "border-cyan-600 bg-cyan-600/10 text-cyan-700 font-semibold";
    return isDark
      ? "border-[#1C2230] text-[#4A5568] hover:border-[#2A3444] hover:text-[#8892A4]"
      : "border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-600";
  };

  return (
    <section id="skills" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.6}} className="mb-12">
          <span className="font-mono text-sm tracking-widest uppercase" style={{color:"var(--section-label)"}}>02 / Skills</span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${isDark?"text-white":"text-slate-900"}`}>Tech Stack</h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div initial={{opacity:0,y:20}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:0.2}} className="flex flex-wrap gap-2 mb-12">
          {categories.map(cat=>(
            <button key={cat} onClick={()=>setActive(cat)}
              className={`px-4 py-2 rounded-full border text-sm font-mono transition-all duration-200 ${filterBtn(cat)}`}>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Pills */}
        <motion.div layout className="flex flex-wrap gap-3">
          {filtered.map((skill,i)=>{
            const cls = categoryColors[skill.category];
            return (
              <motion.div key={skill.name} layout initial={{opacity:0,scale:0.85}} animate={{opacity:1,scale:1}}
                transition={{delay:i*0.04,duration:0.3}}
                className={`px-5 py-2.5 rounded-xl border text-sm font-mono cursor-default transition-all duration-200 hover:scale-105 ${isDark ? cls.dark : cls.light}`}>
                {skill.name}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Legend */}
        <motion.div initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:0.6}} className="mt-10 flex flex-wrap gap-4">
          {Object.entries(categoryColors).map(([cat,cls])=>(
            <div key={cat} className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full border ${isDark?cls.dark:cls.light}`}/>
              <span className={`text-xs font-mono ${isDark?"text-[#4A5568]":"text-slate-400"}`}>{cat}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
