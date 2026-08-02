import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "AI & DevOps", href: "#ai-devops" },
    { label: "Projects", href: "#projects" },
    { label: "Timeline", href: "#timeline" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-slate-950/80 backdrop-blur-md border-b border-cyan-400/20 shadow-[0_4px_30px_rgba(6,182,212,0.1)]"
          : "bg-transparent border-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-bold text-lg tracking-tight z-10" data-testid="link-logo">
          <span className="text-gradient">Alex Dev | Fullstack & AI Engineer</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
              data-testid={`link-nav-${link.label.toLowerCase().replace(/[^a-z0-9]/g, "")}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            data-testid="button-theme-toggle"
            className="w-9 h-9 flex items-center justify-center rounded-md border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-200 hover:shadow-[0_0_12px_rgba(6,182,212,0.3)]"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="#contact"
            className="px-5 py-2 rounded-md font-medium text-sm text-cyan-400 neon-border hover:bg-cyan-400/10 transition-colors inline-block"
            data-testid="button-nav-cta"
          >
            Let's Connect
          </a>
        </div>
      </div>
    </motion.header>
  );
};
