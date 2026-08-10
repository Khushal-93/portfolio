import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Terminal, 
  Briefcase, 
  MapPin, 
  CheckCircle2, 
  ChevronDown, 
  Sparkles,
  Award
} from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { SocialLinks } from './SocialLinks';

interface HeroSectionProps {
  profile: Profile;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-[#0C0C0C] bg-grid-pattern overflow-hidden"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-purple-700/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[250px] bg-pink-700/10 blur-[110px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[280px] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center z-10">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161616] border border-white/10 text-xs text-gray-300 mb-6 shadow-sm hover:border-white/20 transition-all"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-emerald-400 text-[11px] uppercase tracking-wider">
            {profile.availabilityStatus || 'Open for Software Development & Web3 Internships'}
          </span>
        </motion.div>

        {/* Centered Avatar / Profile Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-6 group"
        >
          {/* Glowing ring */}
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 opacity-70 blur-md group-hover:opacity-100 group-hover:blur-lg transition-all duration-500" />
          
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#121212] border-2 border-white/20 overflow-hidden flex items-center justify-center shadow-2xl p-1">
            {profile.avatarImage ? (
              <img
                src={profile.avatarImage}
                alt={profile.name}
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : profile.avatarSvg ? (
              <div
                className="w-full h-full rounded-full overflow-hidden flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: profile.avatarSvg }}
              />
            ) : (
              <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1C1C1C] to-[#0A0A0A] flex items-center justify-center">
                <span className="text-3xl font-bold chrome-heading">
                  KC
                </span>
              </div>
            )}
          </div>

          <div className="absolute -bottom-2 -right-2 bg-[#181818] border border-white/15 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-lg text-[10px] font-mono text-gray-300">
            <CheckCircle2 className="w-3 h-3 text-purple-400" />
            <span>GSSoC '26</span>
          </div>
        </motion.div>

        {/* Display Headline with Chrome/Silver Gradient */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3 mb-5"
        >
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-mono text-gray-400">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span>{profile.role || 'Full-Stack & Web3 Developer'}</span>
          </div>

          <h1 className="hero-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95] drop-shadow-sm select-none">
            Hi, I'm {profile.shortName || 'Khushal'}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl font-light text-gray-300 max-w-2xl mx-auto tracking-wide">
            {profile.specialization || 'Full-Stack Web3, AI Systems & Embedded Engineering'}
          </p>
        </motion.div>

        {/* Tagline Paragraph from JSON */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed mb-7 safe-text-wrap"
        >
          {profile.tagline}
        </motion.p>

        {/* Action Buttons: Accent Button + Dark-on-Dark Secondary */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <a
            href="#projects"
            className="accent-btn-gradient inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-bold text-white uppercase tracking-wider shadow-lg hover:shadow-purple-500/30 active:scale-95 transition-all"
          >
            <span>View Projects & dApps</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-gray-200 bg-[#161616] border border-white/10 hover:border-white/25 hover:bg-[#202020] hover:text-white transition-all active:scale-95 shadow-sm"
          >
            <Briefcase className="w-4 h-4 text-purple-400" />
            <span>Connect / Reach Out</span>
          </a>
        </motion.div>

        {/* Social Pill Row (Hidden if empty) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full flex justify-center mb-10"
        >
          <SocialLinks social={profile.social} variant="pills" />
        </motion.div>

        {/* Quick Engineering Metrics Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-2xl pt-6 border-t border-white/10"
        >
          <div className="p-3 rounded-xl bg-[#121212] border border-white/5 flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-extrabold chrome-heading font-mono">
              2nd Year
            </span>
            <span className="text-[11px] text-gray-400 uppercase tracking-wider mt-0.5">
              B.Tech IT
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#121212] border border-white/5 flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-extrabold chrome-heading font-mono">
              Stellar & AI
            </span>
            <span className="text-[11px] text-gray-400 uppercase tracking-wider mt-0.5">
              Live Projects Built
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#121212] border border-white/5 col-span-2 sm:col-span-1 flex flex-col items-center">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-xs font-semibold text-gray-200 truncate max-w-[140px]">
                Pune, India
              </span>
            </div>
            <span className="text-[11px] text-gray-400 uppercase tracking-wider mt-0.5">
              Location
            </span>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="mt-8 text-gray-500 hover:text-gray-300 transition-colors animate-bounce p-2"
      >
        <ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
};

export default HeroSection;
