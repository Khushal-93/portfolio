import React, { useState } from 'react';
import { 
  ExternalLink, 
  Sparkles, 
  Calendar, 
  UserCheck, 
  Code2, 
  TrendingUp 
} from 'lucide-react';
import { GithubIcon } from './icons/BrandIcons';
import type { ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [imageError, setImageError] = useState<boolean>(false);
  const numberStr = index < 10 ? `0${index}` : `${index}`;

  const hasLiveLink = typeof project.link === 'string' && project.link.trim().length > 0;
  const hasGithub = typeof project.github === 'string' && project.github.trim().length > 0;
  const hasImage = typeof project.image === 'string' && project.image.trim().length > 0 && !imageError;

  return (
    <div className="dark-card rounded-2xl overflow-hidden group hover:border-[#C3E41D]/50 transition-all duration-300 flex flex-col justify-between shadow-2xl hover:shadow-[0_10px_40px_rgba(195,228,29,0.15)]">
      <div>
        {/* Project Visual / Image Banner with Dark Placeholder Fallback */}
        <div className="relative w-full h-48 sm:h-56 bg-[#0E0E0E] border-b border-neutral-800 overflow-hidden flex items-center justify-center">
          {hasImage ? (
            <img
              src={project.image}
              alt={project.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
          ) : (
            /* Sleek Dark Placeholder Visual with Lime Accents */
            <div className="w-full h-full bg-gradient-to-br from-[#121212] via-[#0A0A0A] to-[#050505] p-6 flex flex-col justify-between relative">
              {/* Subtle background tech matrix */}
              <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
              <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-[#C3E41D]/10 rounded-full blur-2xl pointer-events-none" />

              {/* Top metadata badges */}
              <div className="flex items-center justify-between z-10">
                <span className="font-mono text-xs text-[#C3E41D] font-bold bg-[#C3E41D]/10 border border-[#C3E41D]/30 px-3 py-0.5 rounded-full">
                  #{numberStr} ARCHITECTURE
                </span>
                {project.highlight && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#C3E41D] bg-[#C3E41D]/15 border border-[#C3E41D]/40 px-2.5 py-0.5 rounded-full shadow-[0_0_12px_rgba(195,228,29,0.25)]">
                    <Sparkles className="w-3 h-3 text-[#C3E41D]" />
                    <span>FEATURED</span>
                  </span>
                )}
              </div>

              {/* Center Title Display */}
              <div className="z-10 my-auto">
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-1">
                  <Code2 className="w-3.5 h-3.5 text-[#C3E41D]" />
                  <span>PRODUCTION BUILD</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#C3E41D] transition-colors tracking-wide uppercase drop-shadow-md">
                  {project.title}
                </h4>
              </div>

              {/* Bottom Quick Stack Badges */}
              <div className="flex flex-wrap gap-1.5 z-10">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-neutral-300 border border-neutral-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Number badge on top left if image exists */}
          {hasImage && (
            <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-neutral-800 px-2.5 py-1 rounded-md font-mono text-xs text-[#C3E41D]">
              #{numberStr}
            </div>
          )}
        </div>

        {/* Project Card Content */}
        <div className="p-6 sm:p-7">
          {/* Subtitle & Title */}
          <div className="mb-3">
            <span className="text-xs font-mono text-[#C3E41D] uppercase tracking-wider block mb-1">
              {project.subtitle}
            </span>
            <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-[#C3E41D] transition-colors">
              {project.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-5 safe-text-wrap">
            {project.description}
          </p>

          {/* Project Metrics (if any) */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5 p-3 rounded-xl bg-[#0F0F0F] border border-neutral-800">
              {project.metrics.map((m, mIdx) => (
                <div key={mIdx} className="flex items-center gap-1.5 text-[11px] text-neutral-300 font-mono">
                  <TrendingUp className="w-3 h-3 text-[#C3E41D] shrink-0" />
                  <span className="truncate">{m}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#0D0D0D] border border-neutral-800 text-[11px] font-mono text-neutral-300 hover:border-[#C3E41D]/40 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer: Metadata + Action Buttons */}
      <div className="px-6 pb-6 pt-4 border-t border-neutral-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Role & Year */}
        <div className="flex items-center gap-3 text-xs text-neutral-400 font-mono">
          <span className="flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5 text-[#C3E41D]" />
            <span className="truncate max-w-[150px]">{project.role}</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-neutral-500" />
            <span>{project.year}</span>
          </span>
        </div>

        {/* Buttons: LIVE PROJECT hidden when link empty */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0D0D0D] border border-neutral-800 hover:border-[#C3E41D]/60 text-xs font-mono text-neutral-300 hover:text-white transition-all w-full sm:w-auto hover:shadow-[0_0_15px_rgba(195,228,29,0.15)] active:scale-95"
              aria-label={`Source code for ${project.title}`}
            >
              <GithubIcon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#C3E41D]" />
              <span>Source</span>
            </a>
          )}

          {/* LIVE PROJECT BUTTON: High-impact Lime accent button */}
          {hasLiveLink && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="lime-btn flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all w-full sm:w-auto active:scale-95"
              aria-label={`Live project for ${project.title}`}
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
