import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Play, X } from 'lucide-react';

const openSpring = {
  type: 'spring',
  visualDuration: 0.4,
  bounce: 0.25,
};

export function OpenProjectCard({ project, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <>
      <motion.div
        className="app-store-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />

      <div className="app-store-open-wrapper">
        <motion.div
          layoutId={`appstore-card-${project.id}`}
          transition={openSpring}
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-auto relative w-full max-w-[720px] max-h-[88vh] rounded-[24px] overflow-hidden bg-[var(--color-brand-bg)] border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.75)] flex flex-col"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-[var(--color-brand-primary)] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors duration-200 cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Hero Image Header */}
          <div className="relative h-64 sm:h-80 shrink-0 overflow-hidden">
            <motion.div
              layoutId={`appstore-image-wrap-${project.id}`}
              transition={openSpring}
              className="absolute inset-0 w-full h-full overflow-hidden"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-[var(--color-brand-bg)]" />
            </motion.div>

            <motion.div
              layoutId={`appstore-title-wrap-${project.id}`}
              transition={openSpring}
              className="relative z-10 p-6 sm:p-8 pr-16 max-w-xl"
            >
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--color-brand-primary)] text-white shadow-md mb-3">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
                {project.title}
              </h3>
            </motion.div>
          </div>

          {/* Expanded Details Content */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="p-6 sm:p-8 pt-4 overflow-y-auto space-y-6"
          >
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[var(--color-brand-primary)] font-semibold mb-2">
                About This Project
              </h4>
              <p className="text-white/85 text-base sm:text-lg leading-relaxed">
                {project.desc}
              </p>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-[var(--color-brand-primary)] font-semibold mb-3">
                Technologies & Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[var(--color-brand-card)] text-white/90 border border-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-3">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-brand-primary)] hover:opacity-90 text-white font-medium text-sm sm:text-base transition-all shadow-[0_4px_20px_rgba(124,93,250,0.35)]"
                >
                  <ExternalLink size={18} />
                  View Live Project
                </a>
              )}
              {project.codeLink && (
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-brand-card)] hover:bg-white/10 text-white border border-white/15 font-medium text-sm sm:text-base transition-colors"
                >
                  <Github size={18} />
                  Source Code
                </a>
              )}
              {project.videoLink && (
                <a
                  href={project.videoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-brand-card)] hover:bg-white/10 text-white border border-white/15 font-medium text-sm sm:text-base transition-colors"
                >
                  <Play size={18} />
                  Watch Video
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
