import React from 'react';
import { usePortfolio } from './hooks/usePortfolio';
import PortfolioHero from './components/ui/portfolio-hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const { data, loading, error } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#C3E41D]/30 border-t-[#C3E41D] rounded-full animate-spin" />
          <span className="text-xs font-mono tracking-widest uppercase text-neutral-400">Loading Portfolio...</span>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white p-4">
        <div className="p-6 rounded-2xl bg-red-950/30 border border-red-800/40 text-center max-w-md">
          <h2 className="text-xl font-bold text-red-400 mb-2">Failed to load portfolio</h2>
          <p className="text-sm text-neutral-300">Please check src/data/portfolio.json formatting.</p>
        </div>
      </div>
    );
  }

  const { profile, skills, experience, projects, education, testimonials } = data;

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#C3E41D]/30 selection:text-[#C3E41D]">
      {/* ── 1. HERO — full viewport */}
      <PortfolioHero
        firstName="KHUSHAL"
        lastName="CHOUDHARY"
        tagline={profile.tagline}
        avatarSrc="/avatar.jpg"
        avatarAlt={profile.name}
        initial="K"
      />

      <main className="bg-black">
        {/* 2. About Section */}
        <AboutSection profile={profile} education={education} />

        {/* 3. Skills Section */}
        <SkillsSection skills={skills} />

        {/* 4. Experience Section */}
        <ExperienceSection experience={experience} />

        {/* 5. Services Section */}
        <ServicesSection />

        {/* 6. Projects Section */}
        <ProjectsSection projects={projects} />

        {/* 7. Testimonials Section */}
        <TestimonialsSection testimonials={testimonials} />
      </main>

      {/* 8. Footer */}
      <Footer profile={profile} />
    </div>
  );
};

export default App;
