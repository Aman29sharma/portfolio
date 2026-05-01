"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Twitter, Send, CheckCircle } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Contact({ theme }: { theme: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [loading, setLoading] = useState(false);
  const isDark = theme === "dark";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>
    setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r=>setTimeout(r,1200));
    setLoading(false);
    setSent(true);
  };

  const cardCls   = isDark ? "border-[#1C2230] bg-[#0E1218]" : "border-slate-200 bg-white shadow-sm";
  const inputCls  = isDark
    ? "bg-[#080B0F] border-[#1C2230] text-white placeholder-[#2A3444] focus:border-cyan-400/50 focus:ring-cyan-400/20"
    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-300 focus:border-cyan-500 focus:ring-cyan-500/20";
  const labelCls  = isDark ? "text-[#4A5568]" : "text-slate-400";

  const infos = [
    {icon:Mail,  label:"Email", value:portfolioData.email, href:`mailto:${portfolioData.email}`},
    {icon:Phone, label:"Phone", value:portfolioData.phone, href:`tel:${portfolioData.phone}`},
  ];
  const socials = [
    {icon:Github,   href:portfolioData.github,   label:"GitHub"},
    {icon:Linkedin, href:portfolioData.linkedin, label:"LinkedIn"},
    {icon:Twitter,  href:portfolioData.twitter,  label:"Twitter"},
  ];

  return (
    <section id="contact" ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.6}} className="mb-16">
          <span className="font-mono text-sm tracking-widest uppercase" style={{color:"var(--section-label)"}}>07 / Contact</span>
          <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 section-title ${isDark?"text-white":"text-slate-900"}`}>Let&apos;s Talk</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div initial={{opacity:0,x:-30}} animate={inView?{opacity:1,x:0}:{}} transition={{delay:0.1,duration:0.7}}>
            <p className={`text-lg font-body leading-relaxed mb-8 ${isDark?"text-[#8892A4]":"text-slate-600"}`}>
              I&apos;m currently open to internships, freelance projects, and interesting collaborations.
              Whether you have a project in mind or just want to say hi — my inbox is always open!
            </p>

            <div className="space-y-4 mb-8">
              {infos.map(({icon:Icon,label,value,href})=>(
                <a key={label} href={href} className={`flex items-center gap-4 p-4 rounded-xl border transition-all group card-hover ${cardCls}`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                    isDark ? "bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 group-hover:bg-cyan-400/20" : "bg-cyan-50 border border-cyan-200 text-cyan-600 group-hover:bg-cyan-100"
                  }`}>
                    <Icon size={18}/>
                  </div>
                  <div>
                    <div className={`text-xs font-mono uppercase tracking-wider ${isDark?"text-[#4A5568]":"text-slate-400"}`}>{label}</div>
                    <div className={`font-body font-semibold ${isDark?"text-white":"text-slate-900"}`}>{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {socials.map(({icon:Icon,href,label})=>(
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all ${
                    isDark ? "border-[#1C2230] text-[#8892A4] hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/5"
                           : "border-slate-200 text-slate-400 hover:text-cyan-600 hover:border-cyan-300 hover:bg-cyan-50"
                  }`}>
                  <Icon size={18}/>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{opacity:0,x:30}} animate={inView?{opacity:1,x:0}:{}} transition={{delay:0.2,duration:0.7}}>
            {sent ? (
              <div className={`h-full flex flex-col items-center justify-center p-10 rounded-2xl border text-center ${
                isDark ? "border-green-400/20 bg-green-400/5" : "border-green-300 bg-green-50"
              }`}>
                <CheckCircle size={48} className="text-green-500 mb-4"/>
                <h3 className={`font-display text-2xl font-bold mb-2 ${isDark?"text-white":"text-slate-900"}`}>Message Sent!</h3>
                <p className={isDark?"text-[#8892A4]":"text-slate-500"}>I&apos;ll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={`p-6 rounded-2xl border space-y-5 ${cardCls}`}>
                {[{name:"name",label:"Your Name",type:"text",placeholder:"John Doe"},{name:"email",label:"Email Address",type:"email",placeholder:"john@example.com"}].map(field=>(
                  <div key={field.name}>
                    <label className={`block text-xs font-mono mb-1.5 uppercase tracking-wider ${labelCls}`}>{field.label}</label>
                    <input type={field.type} name={field.name} required placeholder={field.placeholder}
                      value={form[field.name as keyof typeof form]} onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border font-body text-sm focus:outline-none focus:ring-1 transition-all ${inputCls}`}/>
                  </div>
                ))}
                <div>
                  <label className={`block text-xs font-mono mb-1.5 uppercase tracking-wider ${labelCls}`}>Message</label>
                  <textarea name="message" required rows={5} placeholder="Tell me about your project or just say hello..."
                    value={form.message} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border font-body text-sm focus:outline-none focus:ring-1 transition-all resize-none ${inputCls}`}/>
                </div>
                <button type="submit" disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 font-display font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60 ${
                    isDark ? "bg-cyan-400 text-[#080B0F] hover:bg-cyan-300" : "bg-cyan-600 text-white hover:bg-cyan-500"
                  }`}>
                  {loading ? <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin"/> : <Send size={16}/>}
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
