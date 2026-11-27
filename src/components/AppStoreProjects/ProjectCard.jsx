import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const cardSpring = {
  type: 'spring',
  visualDuration: 0.35,
  bounce: 0.2,
};

export function ProjectCard({ project, onOpen }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.3 }}
      className="card-item"
    >
      <motion.div
        layoutId={`appstore-card-${project.id}`}
        transition={cardSpring}
        onClick={() => onOpen(project.id)}
        whileHover={{ y: -4 }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(project.id);
          }
        }}
        className="group relative w-full h-full rounded-[22px] overflow-hidden bg-[var(--color-brand-bg)] border border-white/10 shadow-2xl cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
      >
        {/* Shared-layout image container */}
        <motion.div
          layoutId={`appstore-image-wrap-${project.id}`}
          transition={cardSpring}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          <img
            src={project.image}
            loading="lazy"
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Top & bottom gradient scrims so text stays readable on any screenshot */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/25 to-black/85 transition-opacity duration-300 group-hover:via-black/20" />
        </motion.div>

        {/* Top-left App Store style category + title */}
        <motion.div
          layoutId={`appstore-title-wrap-${project.id}`}
          transition={cardSpring}
          className="relative z-10 p-6 sm:p-7 max-w-md"
        >
          <span className="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider bg-[var(--color-brand-primary)]/90 text-white shadow-md mb-2.5">
            {project.category}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {project.title}
          </h3>
        </motion.div>

        {/* Bottom quick preview bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex items-end justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-black/55 backdrop-blur-md text-white/90 border border-white/10"
              >
                {skill}
              </span>
            ))}
            {project.skills.length > 3 && (
              <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-black/55 backdrop-blur-md text-white/75 border border-white/10">
                +{project.skills.length - 3}
              </span>
            )}
          </div>

          <span className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-md text-white border border-white/20 group-hover:bg-[var(--color-brand-primary)] group-hover:border-[var(--color-brand-primary)] transition-colors duration-300">
            Explore
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </motion.div>
    </motion.li>
  );
}
