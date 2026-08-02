import React from "react";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/50 bg-slate-950 py-12 relative overflow-hidden" data-testid="footer">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Alex Dev. All rights reserved.
        </div>
        
        <div className="flex gap-6 text-sm font-medium text-slate-400">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#timeline" className="hover:text-cyan-400 transition-colors">Timeline</a>
        </div>

        <div className="text-slate-500 text-xs flex items-center gap-1 font-mono">
          Built with Next.js, TypeScript, and a little help from AI <span className="text-cyan-400">✦</span>
        </div>
      </div>
    </footer>
  );
};
