import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Sparkles, Eye } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { AccordionGallery, AccordionGalleryItem } from './ui/AccordionGallery';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const GALLERY_ITEMS: AccordionGalleryItem[] = [
  {
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80',
    label: '01 // SureDeposit (Stellar Escrow)',
    link: 'https://sure-d.vercel.app/',
    alt: 'SureDeposit Stellar Escrow dApp'
  },
  {
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    label: '02 // Truth Seeker (AI Deepfake Detector)',
    link: 'https://deepguard-psi.vercel.app/',
    alt: 'Truth Seeker DeepGuard AI Detector'
  },
  {
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    label: '03 // WALL-E (Autonomous Robot)',
    link: 'https://github.com/Khushal-93/WALL-E',
    alt: 'WALL-E Autonomous Obstacle-Avoiding Robot'
  },
  {
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    label: '04 // Citiq (AI Coding Assistant)',
    link: '#',
    alt: 'Citiq AI Coding Assistant'
  },
  {
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    label: '05 // GSSoC \'26 (Open Source Tooling)',
    link: 'https://github.com/Khushal-93',
    alt: 'GirlScript Summer of Code Open Source'
  }
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [filter, setFilter] = useState<'all' | 'highlighted'>('all');

  if (!projects || projects.length === 0) return null;

  // Requirement: highlight: true sorted first
  const sortedProjects = [...projects].sort((a, b) => {
    if (a.highlight === b.highlight) return 0;
    return a.highlight ? -1 : 1;
  });

  const displayedProjects = filter === 'highlighted'
    ? sortedProjects.filter((p) => p.highlight)
    : sortedProjects;

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-neutral-900 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#C3E41D]/5 blur-[170px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lime-tag text-xs font-mono uppercase tracking-widest mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>05 // FEATURED BUILDS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
              PROJECTS & <span className="text-[#C3E41D]">BUILDS</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl">
              Live smart contract escrow dApps on Stellar, computer vision deepfake detectors, and autonomous robotics.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 md:mt-0 flex items-center gap-2 bg-[#0D0D0D] p-1.5 rounded-full border border-neutral-800 self-start md:self-auto">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#C3E41D] text-black shadow-[0_0_15px_rgba(195,228,29,0.35)]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              All ({projects.length})
            </button>
            <button
              onClick={() => setFilter('highlighted')}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                filter === 'highlighted'
                  ? 'bg-[#C3E41D] text-black shadow-[0_0_15px_rgba(195,228,29,0.35)]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3 text-current" />
              <span>Featured ({projects.filter((p) => p.highlight).length})</span>
            </button>
          </div>
        </div>

        {/* ── React Bits: 3D Accordion Gallery Showcase ──────────────── */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#C3E41D] uppercase tracking-wider">
              <Eye className="w-4 h-4" />
              <span>Interactive 3D Visual Gallery (Hover to Expand)</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 hidden sm:inline-block">
              5 Core Focus Areas
            </span>
          </div>

          <div className="w-full">
            <AccordionGallery
              items={GALLERY_ITEMS}
              defaultIndex={0}
              accentColor="#C3E41D"
              overlayColor="#000000"
              textColor="#ffffff"
              height={440}
              gap={12}
              radius={20}
              expandRatio={0.52}
              trigger="hover"
              grayscale={true}
              tilt={8}
              duration={0.6}
            />
          </div>
        </div>

        {/* Projects Detailed Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedProjects.map((project, idx) => (
            <motion.div
              key={project.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProjectCard project={project} index={idx + 1} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
