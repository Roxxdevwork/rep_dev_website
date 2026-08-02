import React from "react";
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs, SiPostgresql, SiPrisma, SiOpenaigym, SiLangchain, SiDocker, SiVercel } from "react-icons/si";
import { motion } from "framer-motion";
import { techStackData } from "../data/portfolioData";
import { TechItem } from "../types";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "react": return <SiReact className="w-6 h-6 text-[#61DAFB]" />;
    case "nextdotjs": return <SiNextdotjs className="w-6 h-6 text-white" />;
    case "typescript": return <SiTypescript className="w-6 h-6 text-[#3178C6]" />;
    case "tailwindcss": return <SiTailwindcss className="w-6 h-6 text-[#06B6D4]" />;
    case "nodedotjs": return <SiNodedotjs className="w-6 h-6 text-[#339933]" />;
    case "postgresql": return <SiPostgresql className="w-6 h-6 text-[#4169E1]" />;
    case "prisma": return <SiPrisma className="w-6 h-6 text-white" />;
    case "openai": return <SiOpenaigym className="w-6 h-6 text-white" />;
    case "langchain": return <SiLangchain className="w-6 h-6 text-green-500" />; // Langchain icon color fallback
    case "docker": return <SiDocker className="w-6 h-6 text-[#2496ED]" />;
    case "vercel": return <SiVercel className="w-6 h-6 text-white" />;
    default: return null;
  }
};

export const AboutSection = () => {
  const frontendStack = techStackData.filter(t => t.category === "Frontend");
  const backendStack = techStackData.filter(t => t.category === "Backend");
  const aiToolsStack = techStackData.filter(t => t.category === "AI & Tools");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const TechCard = ({ tech }: { tech: TechItem }) => (
    <motion.div 
      variants={item}
      className="flex items-center gap-3 p-4 rounded-lg bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-colors"
      data-testid={`card-tech-${tech.id}`}
    >
      {getIcon(tech.iconName)}
      <span className="font-medium text-slate-300">{tech.name}</span>
    </motion.div>
  );

  return (
    <section id="about" className="py-24 relative" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Bio */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Architecting <span className="text-cyan-400">precision</span>.<br/> Deploying <span className="text-violet-400">power</span>.
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed font-light">
            I am a prominent fullstack developer dedicated to writing clean, type-safe code that scales. 
            By integrating AI-augmented workflows into my daily process, I obsess over architecture and 
            developer experience (DX) to ship robust systems faster than traditional teams. I don't just write 
            tickets — I build the future.
          </p>
        </motion.div>

        {/* Tech Stack - id="stack" logically falls here */}
        <div id="stack" className="pt-10 scroll-mt-24">
          <h3 className="text-2xl font-bold mb-10 text-white flex items-center gap-4">
            <div className="h-[1px] w-12 bg-cyan-500/50" />
            Technology Stack
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 className="text-sm font-mono text-cyan-400 mb-6 uppercase tracking-wider">Frontend</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {frontendStack.map(tech => <TechCard key={tech.id} tech={tech} />)}
              </div>
            </motion.div>

            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 className="text-sm font-mono text-violet-400 mb-6 uppercase tracking-wider">Backend</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {backendStack.map(tech => <TechCard key={tech.id} tech={tech} />)}
              </div>
            </motion.div>

            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 className="text-sm font-mono text-emerald-400 mb-6 uppercase tracking-wider">AI & Tools</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {aiToolsStack.map(tech => <TechCard key={tech.id} tech={tech} />)}
              </div>
            </motion.div>

          </div>
        </div>
        
      </div>
    </section>
  );
};
