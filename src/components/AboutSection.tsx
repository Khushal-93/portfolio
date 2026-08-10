import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Clock, 
  Cpu, 
  Award, 
  Terminal
} from 'lucide-react';
import type { Profile, EducationItem } from '../types/portfolio';

interface AboutSectionProps {
  profile: Profile;
  education: EducationItem[];
}

const CERTIFICATIONS = [
  {
    title: 'Selected Contributor & Mentee',
    issuer: 'GirlScript Summer of Code (GSSoC) 2026',
    tag: 'Open Source',
    highlight: true,
  },
  {
    title: 'Innovate 4 Impact – AI SDG Global Hackathon 2026',
    issuer: 'Team Obscura (ID: I4I 282) — SureD on Stellar',
    tag: 'Hackathon',
    highlight: true,
  },
  {
    title: 'Cloud to Crowd: Media IQ for Developers with Next.js',
    issuer: 'Developer Certification',
    tag: 'Next.js / Cloud',
    highlight: false,
  },
  {
    title: 'Google Cloud Compute & Pub/Sub Skill Badges',
    issuer: 'Google Cloud Skills Boost',
    tag: 'GCP Cloud',
    highlight: false,
  },
  {
    title: 'Get Started with Looker — Skill Badge',
    issuer: 'Google Cloud',
    tag: 'Analytics',
    highlight: false,
  },
  {
    title: 'Synapse Hackathon Participant',
    issuer: 'Technical Hackathon',
    tag: 'Hackathon',
    highlight: false,
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, education }) => {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-neutral-900 relative overflow-hidden"
    >
      {/* Background ambient lime light */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#C3E41D]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lime-tag text-xs font-mono uppercase tracking-widest mb-3">
            <User className="w-3.5 h-3.5" />
            <span>01 // BACKGROUND & PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
            BUILDING REAL PRODUCTS <span className="text-[#C3E41D]">NOT JUST THEORY</span>
          </h2>
        </div>

        {/* Main Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left / Main Bio Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="dark-card p-6 sm:p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C3E41D]/5 blur-2xl pointer-events-none" />

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 tracking-tight flex items-center gap-2.5">
                <Terminal className="w-5 h-5 text-[#C3E41D]" />
                <span>About Me</span>
              </h3>

              {/* Bio Paragraph from JSON with safe-text-wrap */}
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed safe-text-wrap font-normal mb-6">
                {profile.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-neutral-800 text-sm">
                <div className="flex items-center gap-3 text-neutral-300">
                  <div className="w-9 h-9 rounded-xl bg-[#141414] flex items-center justify-center text-[#C3E41D] border border-neutral-800">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-500 block uppercase font-mono">Specialization</span>
                    <span className="font-medium text-white">{profile.specialization}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-neutral-300">
                  <div className="w-9 h-9 rounded-xl bg-[#141414] flex items-center justify-center text-[#C3E41D] border border-neutral-800">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-500 block uppercase font-mono">Location</span>
                    <span className="font-medium text-white">{profile.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Pillars / Strengths */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#0B0B0B] border border-neutral-800 hover:border-[#C3E41D]/50 hover:shadow-[0_0_20px_rgba(195,228,29,0.15)] transition-all duration-300">
                <div className="text-[#C3E41D] text-xs font-mono mb-1.5 font-bold">01 // DEPLOYMENT</div>
                <h4 className="text-sm font-bold text-white uppercase mb-1.5">Product Mindset</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Focusing on shipping real, working software — from smart contracts live on Stellar to offline-first PWAs.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0B0B0B] border border-neutral-800 hover:border-[#C3E41D]/50 hover:shadow-[0_0_20px_rgba(195,228,29,0.15)] transition-all duration-300">
                <div className="text-[#C3E41D] text-xs font-mono mb-1.5 font-bold">02 // ADAPTABILITY</div>
                <h4 className="text-sm font-bold text-white uppercase mb-1.5">Rapid Tech Adoption</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Bridging React/Next.js frontends with Python FastAPI backends, PyTorch vision models, and Web3 wallets.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0B0B0B] border border-neutral-800 hover:border-[#C3E41D]/50 hover:shadow-[0_0_20px_rgba(195,228,29,0.15)] transition-all duration-300">
                <div className="text-[#C3E41D] text-xs font-mono mb-1.5 font-bold">03 // SPEAKING</div>
                <h4 className="text-sm font-bold text-white uppercase mb-1.5">Stage & Public Speaking</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Confident presenting at hackathons and tech showcases, translating complex technical ideas into clear narratives.
                </p>
              </div>
            </div>

            {/* Certifications & Badges Grid */}
            <div className="dark-card p-6 rounded-2xl">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#C3E41D] mb-4 flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>Certifications & Achievements</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CERTIFICATIONS.map((cert, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-3.5 rounded-xl bg-[#0E0E0E] border border-neutral-800 hover:border-[#C3E41D]/50 hover:bg-[#141414] transition-all flex items-start justify-between gap-2 group"
                  >
                    <div>
                      <div className="text-xs font-bold text-white leading-snug group-hover:text-[#C3E41D] transition-colors">{cert.title}</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">{cert.issuer}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full lime-tag text-[10px] font-mono shrink-0">
                      {cert.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Snapshot & Education (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0D0D0D] border border-neutral-800 shadow-xl">
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C3E41D]" />
                <span>Snapshot</span>
              </h4>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between items-center py-2 border-b border-neutral-800/80">
                  <span className="text-neutral-400">Current Standing</span>
                  <span className="font-mono font-bold text-[#C3E41D]">{profile.yearsOfExperience}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-800/80">
                  <span className="text-neutral-400">Primary Role</span>
                  <span className="font-semibold text-white text-right">{profile.role}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-800/80">
                  <span className="text-neutral-400">Availability</span>
                  <span className="text-[#C3E41D] font-mono font-medium">Internships & Roles</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-800/80">
                  <span className="text-neutral-400">College</span>
                  <span className="text-white text-right">NMIET, Pune</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-800/80">
                  <span className="text-neutral-400">Open Source</span>
                  <span className="text-[#C3E41D] font-mono">GSSoC '26 Contributor</span>
                </div>
              </div>
            </div>

            {/* Education Card */}
            {education && education.length > 0 && (
              <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-neutral-800">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#C3E41D] mb-4 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </h4>

                <div className="space-y-4">
                  {education.map((edu, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="text-xs font-mono text-[#C3E41D] font-bold">{edu.period}</div>
                      <div className="text-sm font-bold text-white leading-snug">{edu.degree}</div>
                      <div className="text-xs text-neutral-400 leading-normal">{edu.institution}</div>
                      {edu.score && (
                        <div className="inline-block mt-1 px-2.5 py-0.5 rounded-full lime-tag text-[11px] font-mono">
                          {edu.score}
                        </div>
                      )}
                      {edu.details && (
                        <ul className="space-y-1.5 mt-2 text-xs text-neutral-400">
                          {edu.details.map((detail, dIdx) => (
                            <li key={dIdx} className="safe-text-wrap leading-relaxed flex items-start gap-1.5">
                              <span className="text-[#C3E41D] font-mono mt-0.5">›</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
