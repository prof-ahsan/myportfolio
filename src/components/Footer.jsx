import React from 'react';
import { Github, Linkedin, FileDown } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--color-brand-card)] py-6 border-t border-gray-800 mt-5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[var(--color-brand-text)] text-center md:text-left">
            © {new Date().getFullYear()} Ahsan Ishtiaq ꟾ All rights reserved.
          </p>

          <div className="flex items-center justify-center md:justify-end gap-4 flex-shrink-0">
            <a
              href="https://github.com/prof-ahsan"
              title="GitHub"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[var(--color-brand-bg)] flex items-center justify-center text-[var(--color-brand-text)] hover:text-[var(--color-brand-primary)] hover:border hover:border-[var(--color-brand-primary)] transition-all"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/ahsanishtiaq/"
              title="LinkedIn"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[var(--color-brand-bg)] flex items-center justify-center text-[var(--color-brand-text)] hover:text-[var(--color-brand-primary)] hover:border hover:border-[var(--color-brand-primary)] transition-all"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://drive.google.com/file/d/1Tly1-5kSguHOl7kNvNY0fUVfdLjRPDj1/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              title="Download CV"
              aria-label="Download CV"
              className="w-10 h-10 rounded-full bg-[var(--color-brand-bg)] flex items-center justify-center text-[var(--color-brand-text)] hover:text-[var(--color-brand-primary)] hover:border hover:border-[var(--color-brand-primary)] transition-all"
            >
              <FileDown size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
