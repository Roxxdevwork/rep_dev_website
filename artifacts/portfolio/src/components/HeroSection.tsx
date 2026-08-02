import React from "react";
import { motion } from "framer-motion";
import { Download, ChevronDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
      data-testid="section-hero"
    >
      {/* Background Grid & Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 w-full">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-block self-start px-3 py-1 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-300 text-xs font-mono font-medium tracking-wide">
            SYSTEM.STATUS: ONLINE
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-white">
            Building Intelligent, <br />
            <span className="text-gradient">Scalable Web Applications.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed">
            Prominent Fullstack Developer specializing in React.js, TypeScript, and Next.js — bridging robust web architecture with cutting-edge AI deployment.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <a 
              href="#projects" 
              className="px-8 py-3 rounded-md bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-950 font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300"
              data-testid="button-hero-primary"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3 rounded-md border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 flex items-center gap-2 transition-all duration-300"
              data-testid="button-hero-secondary"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Terminal Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative lg:ml-auto w-full max-w-lg"
        >
          <div className="glass-panel rounded-xl overflow-hidden shadow-2xl neon-border-violet font-mono text-sm leading-relaxed text-slate-300">
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-950/80 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-slate-500">app/api/generate/route.ts</span>
            </div>
            
            {/* Terminal Body */}
            <div className="p-6 overflow-x-auto">
              <pre className="text-sm leading-relaxed whitespace-pre">
                <span><code className="text-cyan-300">import</code>{" "}<span className="text-slate-300">{"{ NextResponse }"}</span>{" "}<code className="text-cyan-300">from</code>{" "}<span className="text-emerald-300">'next/server'</span>;</span>{"\n"}
                <span><code className="text-cyan-300">import</code>{" "}<span className="text-slate-300">{"{ OpenAI }"}</span>{" "}<code className="text-cyan-300">from</code>{" "}<span className="text-emerald-300">'openai'</span>;</span>{"\n"}
                {"\n"}
                <span><code className="text-violet-400">const</code>{" "}openai = <code className="text-cyan-300">new</code> OpenAI();</span>{"\n"}
                {"\n"}
                <span><code className="text-violet-400">export async function</code>{" "}<span className="text-blue-300">POST</span>(req: Request) {"{"}</span>{"\n"}
                <span>{"  "}<code className="text-violet-400">const</code>{" "}{"{ prompt }"} = <code className="text-violet-400">await</code> req.json();</span>{"\n"}
                {"\n"}
                <span>{"  "}<code className="text-violet-400">const</code>{" "}completion = <code className="text-violet-400">await</code> openai.chat.completions.create({"{"}</span>{"\n"}
                <span>{"    "}model: <span className="text-emerald-300">'gpt-4-turbo'</span>,</span>{"\n"}
                <span>{"    "}messages: [ {"{ "}role: <span className="text-emerald-300">'user'</span>, content: prompt{" }"} ],</span>{"\n"}
                <span>{"  "}{"}"});</span>{"\n"}
                {"\n"}
                <span>{"  "}<code className="text-violet-400">return</code> NextResponse.json({"{"}</span>{"\n"}
                <span>{"    "}data: completion.choices[0].message</span>{"\n"}
                <span>{"  "}{"}"});</span>{"\n"}
                <span>{"}"}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="inline-block w-2 h-4 bg-cyan-400 align-middle ml-1"
                />
              </pre>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
};
