import React, { useState } from 'react';
import { 
  Mail, 
  Copy, 
  Check, 
  ArrowUp, 
  Sparkles, 
  MapPin, 
  Code2, 
} from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  profile: Profile;
}

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About Me', href: '#about' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Work Experience', href: '#experience' },
  { label: 'Services & Capabilities', href: '#services' },
  { label: 'Featured Projects', href: '#projects' },
  { label: 'Teammates & Endorsements', href: '#testimonials' },
];

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = () => {
    if (!profile.social?.email) return;
    navigator.clipboard.writeText(profile.social.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#050505] border-t border-neutral-900 pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[#C3E41D]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Contact Banner Header */}
        <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-[#090909] border border-neutral-800 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#C3E41D]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lime-tag text-xs font-mono uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LET'S BUILD SOMETHING EXTRAORDINARY</span>
            </span>

            <h3 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4 leading-tight">
              LOOKING FOR A DEDICATED <span className="text-[#C3E41D]">SOFTWARE DEVELOPER?</span>
            </h3>

            <p className="text-sm sm:text-base text-neutral-400 mb-8 leading-relaxed safe-text-wrap">
              Always open to discussing software development internships, Web3/Stellar smart contract projects, full-stack web applications, and collaborative open-source opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              {profile.social?.email && (
                <a
                  href={`mailto:${profile.social.email}`}
                  className="lime-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Email</span>
                </a>
              )}

              {profile.social?.email && (
                <button
                  onClick={handleCopyEmail}
                  className="cyber-btn inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all cursor-pointer active:scale-95"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#C3E41D]" />
                      <span className="text-[#C3E41D]">Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-neutral-400" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 3-Column Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-neutral-900">
          {/* Column 1: Brand & Profile Info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F0F0F] border border-neutral-800 flex items-center justify-center text-[#C3E41D]">
                <Code2 className="w-5 h-5" />
              </div>
              <h4 className="text-xl font-bold text-white uppercase tracking-wide font-mono">
                {profile.name}
              </h4>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm safe-text-wrap">
              {profile.specialization}
            </p>

            <div className="space-y-2 text-xs text-neutral-400 pt-2 font-mono">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C3E41D]" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2 text-[#C3E41D]">
                <span className="w-2 h-2 rounded-full bg-[#C3E41D] animate-pulse"></span>
                <span>{profile.availabilityStatus || 'Open to Opportunities'}</span>
              </div>
            </div>
          </div>

          {/* Column 2: NAVIGATE (3 cols) */}
          <div className="md:col-span-3">
            <h5 className="text-xs font-mono uppercase tracking-widest text-[#C3E41D] mb-4">
              // NAVIGATE
            </h5>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-neutral-400 hover:text-[#C3E41D] transition-colors flex items-center gap-1.5 group font-mono"
                  >
                    <span className="w-1 h-1 rounded-full bg-neutral-700 group-hover:bg-[#C3E41D] transition-colors" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: REACH OUT (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-xs font-mono uppercase tracking-widest text-[#C3E41D] mb-4">
              // CONNECT
            </h5>

            {/* Email with copy button */}
            {profile.social?.email && (
              <div className="p-3 rounded-xl bg-[#0D0D0D] border border-neutral-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="w-4 h-4 text-[#C3E41D] shrink-0" />
                  <a
                    href={`mailto:${profile.social.email}`}
                    className="text-xs font-mono text-neutral-300 hover:text-white truncate"
                  >
                    {profile.social.email}
                  </a>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-400 hover:text-[#C3E41D] transition-colors cursor-pointer shrink-0"
                  title="Copy email"
                  aria-label="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#C3E41D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}

            {/* Social Links */}
            <div className="pt-2">
              <span className="text-[11px] font-mono text-neutral-500 uppercase block mb-2">
                Social Profiles
              </span>
              <SocialLinks social={profile.social} variant="icons" />
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          {/* Copyright Left */}
          <div>
            © {currentYear} {profile.name}. All rights reserved.
          </div>

          {/* Build Credit Right */}
          <div className="flex items-center gap-2 text-center sm:text-right">
            <span>Built with React 18, TypeScript & Tailwind CSS</span>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-[#0D0D0D] border border-neutral-800 hover:border-[#C3E41D]/70 hover:text-[#C3E41D] text-neutral-400 transition-all cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(195,228,29,0.3)]"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
