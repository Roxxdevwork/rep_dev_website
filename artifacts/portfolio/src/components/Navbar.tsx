import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "AI & DevOps", href: "#ai-devops" },
    { label: "Projects", href: "#projects" },
    { label: "Timeline", href: "#timeline" },
    { label: "Contact", href: "#contact" },
  ];

  const drawerVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 320, damping: 32 },
    },
    exit: {
      x: "100%",
      opacity: 0,
      transition: { duration: 0.25, ease: "easeInOut" },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.08 + i * 0.06, duration: 0.35, ease: "easeOut" },
    }),
  };

  return (
    <>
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

          {/* Desktop CTA + Theme Toggle */}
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

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="w-9 h-9 flex items-center justify-center rounded-md border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-200"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              data-testid="button-mobile-menu"
              className="w-9 h-9 flex items-center justify-center rounded-md border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-200"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer overlay + panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide-in panel */}
            <motion.div
              key="drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-72 z-50 flex flex-col"
              style={{
                background:
                  "linear-gradient(135deg, rgba(2,8,23,0.97) 0%, rgba(7,16,45,0.97) 100%)",
                borderLeft: "1px solid rgba(6,182,212,0.18)",
                boxShadow: "-8px 0 48px rgba(6,182,212,0.12)",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 h-20 border-b border-slate-800/60">
                <span className="text-sm font-mono text-cyan-400/80 tracking-widest uppercase">
                  Navigation
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 flex items-center justify-center rounded-md border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-200"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Decorative top glow */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
              <div className="absolute bottom-24 left-0 w-40 h-40 rounded-full bg-violet-500/5 blur-3xl pointer-events-none" />

              {/* Nav links */}
              <nav className="flex flex-col px-6 pt-8 gap-1 flex-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    custom={i}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all duration-200 text-base font-medium"
                    data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/[^a-z0-9]/g, "")}`}
                  >
                    {/* Animated left accent */}
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/40 group-hover:bg-cyan-400 group-hover:shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all duration-200" />
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              {/* CTA button at bottom */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.35 }}
                className="px-6 pb-10"
              >
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center py-3.5 rounded-xl font-semibold text-sm text-cyan-400 border border-cyan-400/40 hover:bg-cyan-400/10 hover:border-cyan-400/70 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all duration-300"
                >
                  Let's Connect
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
