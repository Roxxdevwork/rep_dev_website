import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { projectsData } from "../data/portfolioData";
import { Project } from "../types";

export const ProjectsSection = () => {
  const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass-panel rounded-xl flex flex-col overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
      data-testid={`card-project-${project.id}`}
    >
      <div className="h-1 w-full bg-gradient-to-r from-cyan-400 to-violet-500" />
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-white">{project.title}</h3>
          <div className="flex gap-3">
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label={`View ${project.title} on GitHub`}
              data-testid={`link-project-github-${project.id}`}
            >
              <Github size={20} />
            </a>
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
              aria-label={`View ${project.title} live`}
              data-testid={`link-project-live-${project.id}`}
            >
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span 
              key={tag} 
              className="px-2.5 py-1 text-xs font-mono rounded bg-slate-900 border border-slate-800 text-cyan-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="projects" className="py-24 relative" data-testid="section-projects">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white flex items-center gap-4">
          <div className="h-[1px] w-12 bg-violet-500/50" />
          Featured Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
