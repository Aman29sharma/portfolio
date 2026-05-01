"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import { Code2, Cpu, Smartphone, Globe } from "lucide-react";

const passions = [
  { icon: Smartphone, label: "Android Dev",  color: "text-cyan-500",   bg: "bg-cyan-500/8   border-cyan-500/20"   },
  { icon: Cpu,        label: "IoT Systems",  color: "text-purple-500", bg: "bg-purple-500/8 border-purple-500/20" },
  { icon: Globe,      label: "Full Stack",   color: "text-pink-500",   bg: "bg-pink-500/8   border-pink-500/20"   },
  { icon: Code2,      label: "Clean Code",   color: "text-amber-500",  bg: "bg-amber-500/8  border-amber-500/20"  },
];

export default function About({ theme }: { theme: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = theme === "dark";

  const cardCls = isDark
    ? "border-[#1C2230] bg-[#0E1218]"
    : "border-slate-200 bg-white shadow-sm";

  const headingCls = isDark ? "text-white" : "text-slate-900";
  const textCls    = isDark ? "text-[#8892A4]" : "text-slate-600";
  const labelCls   = isDark ? "text-[#4A5568]" : "text-slate-400";
  const valCls     = isDark ? "text-[#E2E8F0]" : "text-slate-800";
  const divCls     = isDark ? "border-[#1C2230]" : "border-slate-100";

  return (
    <section id="about" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity:0,y:30 }} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.6}} className="mb-16">
          <span className="font-mono text-sm tracking-widest uppercase" style={{color:"var(--section-label)"}}>01 / About</span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${headingCls}`}>Who I Am</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <motion.div initial={{opacity:0,x:-30}} animate={inView?{opacity:1,x:0}:{}} transition={{duration:0.7,delay:0.1}}>
            <p className={`text-lg leading-[1.85] font-body mb-6 ${textCls}`}>{portfolioData.about}</p>
            <p className={`text-lg leading-[1.85] font-body mb-8 ${textCls}`}>
              Currently in my first year at{" "}
              <span className={`font-semibold ${headingCls}`}>MITS (Deemed University), Gwalior</span>,
              pursuing B.Tech in IT with IoT specialisation. I believe in learning by building — every project teaches me something new about engineering and real user needs.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[{num:"3+",label:"Projects"},{num:"8.3",label:"CGPA"},{num:"1+",label:"Internships"}].map(({num,label})=>(
                <div key={label} className={`p-4 rounded-xl border text-center ${cardCls}`}>
                  <div className="font-display text-3xl font-bold gradient-text">{num}</div>
                  <div className={`text-xs font-mono mt-1 uppercase tracking-wider ${labelCls}`}>{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cards */}
          <motion.div initial={{opacity:0,x:30}} animate={inView?{opacity:1,x:0}:{}} transition={{duration:0.7,delay:0.2}} className="grid grid-cols-2 gap-4">
            {passions.map(({icon:Icon,label,color,bg},i)=>(
              <motion.div key={label} initial={{opacity:0,y:20}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:0.3+i*0.1}}
                className={`p-6 rounded-2xl border card-hover flex flex-col gap-4 ${bg} ${isDark?"":"shadow-sm"}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${bg} ${color}`}><Icon size={20}/></div>
                <span className={`font-display font-semibold text-lg ${color}`}>{label}</span>
              </motion.div>
            ))}

            <motion.div initial={{opacity:0,y:20}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:0.7}}
              className={`col-span-2 p-5 rounded-2xl border card-hover ${cardCls}`}>
              <div className="flex items-start gap-4">
                <div className="text-3xl">🎓</div>
                <div>
                  <div className={`font-display font-semibold ${headingCls}`}>MITS (DU), Gwalior</div>
                  <div className={`text-sm font-mono mt-0.5 ${labelCls}`}>B.Tech — IT (IoT) · 2024–2028 · CGPA: 8.3</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
