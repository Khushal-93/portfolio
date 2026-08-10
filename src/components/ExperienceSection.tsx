import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react';
import type { ExperienceItem } from '../types/portfolio';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience }) => {
  if (!experience || experience.length === 0) return null;

  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-neutral-900 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#C3E41D]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lime-tag text-xs font-mono uppercase tracking-widest mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>03 // EXPERIENCE & INVOLVEMENT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
            PRACTICAL <span className="text-[#C3E41D]">WORK EXPERIENCE</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl">
            Real client work, open-source initiatives, and engineering execution across modern stacks.
          </p>
        </div>

        {/* Experience Rows */}
        <div className="space-y-6">
          {experience.map((item, idx) => {
            const indexNumber = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
            const displayedHighlights = item.highlights ? item.highlights.slice(0, 4) : [];

            return (
              <motion.div
                key={`${item.company}-${idx}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-6 sm:p-8 rounded-2xl bg-[#0A0A0A] border border-neutral-800 hover:border-[#C3E41D]/50 transition-all duration-300 shadow-xl hover:shadow-[0_10px_35px_rgba(195,228,29,0.12)]"
              >
                {/* Top Bar: Number + Company/Role Title + Monospace Period Pill */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-neutral-800/80">
                  <div className="flex items-start sm:items-center gap-3.5">
                    {/* Monospace Lime Index Badge */}
                    <span className="font-mono text-base sm:text-lg font-bold text-[#C3E41D] bg-[#C3E41D]/10 px-3 py-1 rounded-xl border border-[#C3E41D]/30 shrink-0">
                      {indexNumber}
                    </span>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide group-hover:text-[#C3E41D] transition-colors">
                        {item.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-neutral-400">
                        <span className="font-medium text-neutral-200">{item.company}</span>
                        {item.location && (
                          <>
                            <span className="text-neutral-600">•</span>
                            <span className="flex items-center gap-1 text-neutral-400 font-mono">
                              <MapPin className="w-3 h-3 text-[#C3E41D]" />
                              {item.location}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Monospace Period Pill */}
                  <div className="shrink-0">
                    <span className="font-mono text-xs px-3.5 py-1.5 bg-[#121212] border border-neutral-800 rounded-full text-neutral-200 inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C3E41D] animate-pulse"></span>
                      {item.period}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-5 safe-text-wrap">
                  {item.summary}
                </p>

                {/* Highlights */}
                {displayedHighlights.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#C3E41D]">
                      Key Highlights:
                    </div>
                    {displayedHighlights.map((highlight, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C3E41D] shrink-0 mt-0.5" />
                        <span className="safe-text-wrap leading-relaxed">{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
