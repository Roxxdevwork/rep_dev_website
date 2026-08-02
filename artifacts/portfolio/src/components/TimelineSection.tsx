import React from "react";
import { motion } from "framer-motion";
import { timelineData } from "../data/portfolioData";
import { TimelineEntry } from "../types";

export const TimelineSection = () => {
  return (
    <section id="timeline" className="py-24 relative" data-testid="section-timeline">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white text-center">
          Career <span className="text-gradient">Progression</span>
        </h2>

        <div className="relative border-l border-slate-800 ml-4 md:ml-0 md:border-l-0">
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2" />

          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row mb-12 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
                data-testid={`timeline-entry-${item.id}`}
              >
                {/* Desktop Node */}
                <div className="hidden md:flex absolute left-1/2 top-0 -translate-x-1/2 items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] border-4 border-slate-950 z-10" />
                </div>

                {/* Mobile Node */}
                <div className="md:hidden absolute left-[-21px] top-1.5 w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)] border-2 border-slate-950 z-10" />

                {/* Content */}
                <div className={`md:w-1/2 pl-6 md:pl-0 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div className="font-mono text-sm text-cyan-400 mb-2">{item.year}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
