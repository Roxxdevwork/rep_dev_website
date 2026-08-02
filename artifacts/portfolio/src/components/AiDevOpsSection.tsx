import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Rocket, Server, Award } from "lucide-react";

export const AiDevOpsSection = () => {
  const cards = [
    {
      title: "AI-Assisted Development",
      description: "Leverages advanced AI coding training to accelerate cycles by 40%. Type-safe, bug-resistant code shipped faster than human-only workflows.",
      icon: <BrainCircuit className="w-8 h-8 text-cyan-400" />
    },
    {
      title: "Forward Deploy Engineering",
      description: "Rapid AI feature deployment from dev to production. Zero-friction pipelines. Ship in days, not sprints.",
      icon: <Rocket className="w-8 h-8 text-violet-400" />
    },
    {
      title: "DevOps & MLOps",
      description: "CI/CD pipelines, Docker, Vercel, AWS edge — AI model deployment done right.",
      icon: <Server className="w-8 h-8 text-emerald-400" />
    }
  ];

  return (
    <section id="ai-devops" className="py-24 relative overflow-hidden" data-testid="section-ai-devops">
      {/* Background Gradient Strip */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 -z-10" />
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-violet-500/30 text-violet-300 text-sm font-medium mb-6 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
          >
            <Award size={16} />
            <span>Advanced AI Coding Training — Certified</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            AI DevOps <span className="text-gradient">Forward Deploy</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-2xl relative group hover:border-cyan-500/50 transition-colors"
              data-testid={`card-ai-capability-${i}`}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
              <div className="mb-6 p-4 rounded-xl bg-slate-900/80 inline-block border border-slate-800">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Certificate Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto glass-panel neon-border-violet rounded-xl p-1 relative overflow-hidden"
          data-testid="card-certificate"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-cyan-500/10" />
          <div className="relative bg-slate-950/80 p-8 rounded-lg flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="flex-shrink-0 w-24 h-24 rounded-full bg-slate-900 border-2 border-violet-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <Award className="w-10 h-10 text-violet-400" />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-white mb-2">AI DevOps Forward Deploy Certificate</h4>
              <p className="text-cyan-400 font-mono text-sm">Issued by Advanced AI Coding Training</p>
              <div className="mt-4 inline-block px-3 py-1 rounded-md bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-bold uppercase tracking-wider">
                Certified
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
