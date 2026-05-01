"use client";
import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Footer({ theme }: { theme: string }) {
  const isDark = theme === "dark";
  const socials = [
    {icon:Github,   href:portfolioData.github,              label:"GitHub"},
    {icon:Linkedin, href:portfolioData.linkedin,            label:"LinkedIn"},
    {icon:Twitter,  href:portfolioData.twitter,             label:"Twitter"},
    {icon:Mail,     href:`mailto:${portfolioData.email}`,   label:"Email"},
  ];

  return (
    <footer className={`border-t py-10 px-6 ${isDark?"border-[#1C2230] bg-[#0E1218]":"border-slate-200 bg-white"}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-lg border flex items-center justify-center font-mono font-bold text-sm ${
              isDark ? "bg-cyan-400/10 border-cyan-400/30 text-cyan-400" : "bg-cyan-50 border-cyan-300 text-cyan-600"
            }`}>AS</span>
            <span className={`font-display font-semibold ${isDark?"text-white":"text-slate-900"}`}>Aman Sharma</span>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {["about","skills","projects","experience","certifications","contact"].map(s=>(
              <a key={s} href={`#${s}`}
                className={`text-xs font-mono capitalize transition-colors ${
                  isDark?"text-[#4A5568] hover:text-cyan-400":"text-slate-400 hover:text-cyan-600"
                }`}>{s}</a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {socials.map(({icon:Icon,href,label})=>(
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all ${
                  isDark ? "border-[#1C2230] text-[#4A5568] hover:text-cyan-400 hover:border-cyan-400/30"
                         : "border-slate-200 text-slate-400 hover:text-cyan-600 hover:border-cyan-300"
                }`}>
                <Icon size={14}/>
              </a>
            ))}
          </div>
        </div>

        <div className={`mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono ${
          isDark ? "border-[#1C2230] text-[#4A5568]" : "border-slate-100 text-slate-400"
        }`}>
          <span>© {new Date().getFullYear()} Aman Sharma. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with <Heart size={11} className="text-pink-500" fill="currentColor"/> using Next.js & Tailwind
          </span>
        </div>
      </div>
    </footer>
  );
}
