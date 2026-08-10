import React from 'react';
import { MessageSquareQuote, Star, Quote } from 'lucide-react';
import type { TestimonialItem } from '../types/portfolio';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  if (!testimonials || testimonials.length === 0) return null;

  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#000000] border-t border-neutral-900 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-[#C3E41D]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lime-tag text-xs font-mono uppercase tracking-widest mb-3">
          <MessageSquareQuote className="w-3.5 h-3.5" />
          <span>06 // COLLABORATIONS & REPUTATION</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
          TEAMMATES & <span className="text-[#C3E41D]">ENDORSEMENTS</span>
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl">
          Real feedback from hackathon teammates, open-source mentors, and project collaborators.
        </p>
      </div>

      {/* CSS-only Infinite Horizontal Marquee Container */}
      <div className="relative w-full overflow-hidden py-4 group">
        {/* Marquee Track */}
        <div className="animate-marquee flex gap-6 px-4">
          {marqueeItems.map((item, idx) => {
            const initial = item.name ? item.name.charAt(0).toUpperCase() : 'K';

            return (
              <div
                key={`${item.id}-${idx}`}
                className="w-[320px] sm:w-[420px] shrink-0 dark-card-interactive p-6 sm:p-7 rounded-2xl flex flex-col justify-between select-none shadow-2xl hover:border-[#C3E41D]/60 transition-all duration-300"
              >
                <div>
                  {/* Decorative Stars / Quote Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#C3E41D]">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 fill-[#C3E41D] text-[#C3E41D]" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#C3E41D]/25" />
                  </div>

                  {/* Italic Quote */}
                  <p className="text-xs sm:text-sm text-neutral-300 italic leading-relaxed mb-6 safe-text-wrap font-light">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-neutral-800 flex items-center gap-3.5">
                  {/* Avatar Circle with Initial and Lime border */}
                  <div className="w-10 h-10 rounded-full bg-[#121212] border-2 border-[#C3E41D]/70 flex items-center justify-center font-mono font-bold text-[#C3E41D] text-sm shadow-[0_0_15px_rgba(195,228,29,0.25)] shrink-0">
                    {initial}
                  </div>

                  <div className="overflow-hidden">
                    {/* Uppercase Name */}
                    <div className="font-extrabold text-xs sm:text-sm text-white tracking-wider uppercase truncate font-mono">
                      {item.name}
                    </div>
                    {/* Muted Role */}
                    <div className="text-[11px] text-neutral-400 font-mono truncate">
                      {item.role}
                      {item.company ? ` • ${item.company}` : ''}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reduced-motion accessibility note */}
      <div className="text-center mt-6">
        <span className="text-[11px] text-neutral-500 font-mono">
          Hover to pause marquee • Continuous CSS-only loop
        </span>
      </div>
    </section>
  );
};

export default TestimonialsSection;
