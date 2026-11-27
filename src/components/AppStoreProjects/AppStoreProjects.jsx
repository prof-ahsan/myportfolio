import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import { SectionHeading } from '../SectionHeading';
import { categories, projects } from './projectsData';
import { ProjectCard } from './ProjectCard';
import { OpenProjectCard } from './OpenProjectCard';
import './AppStoreProjects.css';

export function AppStoreProjects() {
  const [activeTab, setActiveTab] = useState('All Projects');
  const [selectedId, setSelectedId] = useState(null);

  const filteredProjects =
    activeTab === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === activeTab);

  const selectedProject =
    selectedId !== null
      ? projects.find((item) => item.id === selectedId) || null
      : null;

  return (
    <section
      id="portfolio"
      className="app-store-projects py-24 bg-[var(--color-brand-card)] relative"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          label="My Work"
          title="Featured Projects"
          subtitle="Click any project card to explore the full details, tech stack, and live preview."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-14 mt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveTab(cat);
                setSelectedId(null);
              }}
              className={`px-6 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 cursor-pointer ${
                activeTab === cat
                  ? 'bg-[var(--color-brand-primary)] text-white shadow-[0_4px_15px_rgba(124,93,250,0.4)]'
                  : 'bg-[var(--color-brand-bg)] text-[var(--color-brand-text)] hover:text-white border border-white/5 hover:border-white/20 hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* App Store Asymmetric Bento Grid + Expanding Modal */}
        <LayoutGroup id="app-store-projects-group">
          <ul className="card-list">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setSelectedId}
                />
              ))}
            </AnimatePresence>
          </ul>

          <AnimatePresence>
            {selectedProject && (
              <OpenProjectCard
                key={`open-${selectedProject.id}`}
                project={selectedProject}
                onClose={() => setSelectedId(null)}
              />
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  );
}

export default AppStoreProjects;
