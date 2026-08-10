import React, { useState } from 'react';
import { 
  Code2, 
  Server, 
  Cpu, 
  Layers, 
  Binary,
} from 'lucide-react';
import type { SkillsData } from '../types/portfolio';
import { ChromaGrid, ChromaSkillCategory } from './ui/ChromaGrid';

interface SkillsSectionProps {
  skills: SkillsData;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'Web & Frontend Development': Layers,
  'Blockchain & Smart Contracts': Binary,
  'AI, ML & Media Verification': Cpu,
  'Core Languages & Systems': Code2,
  'Backend & Cloud Services': Server,
  'Embedded Systems & Hardware': Cpu,
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  if (!skills || !skills.categories || skills.categories.length === 0) {
    return null;
  }

  const categoryNames = ['ALL', ...skills.categories.map((c) => c.name)];

  const rawDisplayedCategories = selectedCategory === 'ALL'
    ? skills.categories
    : skills.categories.filter((c) => c.name === selectedCategory);

  const chromaCategories: ChromaSkillCategory[] = rawDisplayedCategories.map((c, idx) => {
    const origIndex = skills.categories.findIndex((cat) => cat.name === c.name);
    const modNum = origIndex >= 0 ? `MODULE 0${origIndex + 1}` : `MODULE 0${idx + 1}`;

    return {
      name: c.name,
      items: c.items,
      moduleNumber: modNum,
      icon: CATEGORY_ICONS[c.name] || Code2,
      experienceLabel: 'Hands-On Experience',
    };
  });

  const totalSkillsCount = skills.categories.reduce((acc, cat) => acc + cat.items.length, 0);

  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-neutral-900 relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute bottom-10 right-0 w-[500px] h-[350px] bg-[#C3E41D]/5 blur-[170px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lime-tag text-xs font-mono uppercase tracking-widest mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>02 // TECHNICAL ARSENAL</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
              SKILLS & <span className="text-[#C3E41D]">TECHNOLOGIES</span>
            </h2>
          </div>
          <div className="mt-4 md:mt-0 text-xs font-mono text-neutral-400">
            <span className="text-[#C3E41D] font-bold text-sm">{totalSkillsCount}+</span> Technologies Mastered
          </div>
        </div>

        {/* Filter Pills with Lime Active State */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10 pb-2">
          {categoryNames.map((catName) => {
            const isSelected = selectedCategory === catName;
            return (
              <button
                key={catName}
                onClick={() => setSelectedCategory(catName)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#C3E41D] text-black shadow-[0_0_20px_rgba(195,228,29,0.45)] scale-105'
                    : 'bg-[#0E0E0E] text-neutral-400 hover:text-[#C3E41D] hover:bg-[#161616] border border-neutral-800'
                }`}
              >
                {catName}
              </button>
            );
          })}
        </div>

        {/* ── ChromaGrid Spotlight Container rendering the exact 6 Skill Modules ── */}
        <div className="w-full relative">
          <ChromaGrid
            categories={chromaCategories}
            radius={320}
            columns={3}
            damping={0.45}
            fadeOut={0.6}
            ease="power3.out"
          />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
