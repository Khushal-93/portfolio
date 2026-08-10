import React from 'react';
import { 
  Mail, 
  Phone, 
  Globe, 
  ExternalLink 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from './icons/BrandIcons';
import type { SocialLinks as SocialLinksType } from '../types/portfolio';

interface SocialLinksProps {
  social: SocialLinksType;
  variant?: 'pills' | 'icons' | 'footer';
  className?: string;
}

interface SocialItemConfig {
  key: keyof SocialLinksType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  getHref: (val: string) => string;
}

const SOCIAL_CONFIG: SocialItemConfig[] = [
  {
    key: 'github',
    label: 'GitHub',
    icon: GithubIcon,
    getHref: (val) => val.startsWith('http') ? val : `https://${val}`,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: LinkedinIcon,
    getHref: (val) => val.startsWith('http') ? val : `https://${val}`,
  },
  {
    key: 'twitter',
    label: 'Twitter / X',
    icon: TwitterIcon,
    getHref: (val) => val.startsWith('http') ? val : `https://${val}`,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    icon: InstagramIcon,
    getHref: (val) => val.startsWith('http') ? val : `https://${val}`,
  },
  {
    key: 'email',
    label: 'Email',
    icon: Mail,
    getHref: (val) => val.startsWith('mailto:') ? val : `mailto:${val}`,
  },
  {
    key: 'phone',
    label: 'Phone',
    icon: Phone,
    getHref: (val) => val.startsWith('tel:') ? val : `tel:${val}`,
  },
  {
    key: 'website',
    label: 'Website',
    icon: Globe,
    getHref: (val) => val.startsWith('http') ? val : `https://${val}`,
  },
];

export const SocialLinks: React.FC<SocialLinksProps> = ({
  social,
  variant = 'pills',
  className = '',
}) => {
  if (!social) return null;

  const activeSocials = SOCIAL_CONFIG.filter((item) => {
    const value = social[item.key];
    return typeof value === 'string' && value.trim().length > 0;
  });

  if (activeSocials.length === 0) return null;

  if (variant === 'pills') {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        {activeSocials.map((item) => {
          const rawVal = social[item.key] as string;
          const href = item.getHref(rawVal);
          const Icon = item.icon;

          return (
            <a
              key={item.key}
              href={href}
              target={item.key === 'email' || item.key === 'phone' ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D0D0D] border border-neutral-800 hover:border-[#C3E41D]/70 hover:bg-[#151515] text-xs font-mono text-neutral-300 hover:text-[#C3E41D] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(195,228,29,0.25)] active:scale-95"
              aria-label={item.label}
            >
              <Icon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#C3E41D] transition-colors" />
              <span className="font-semibold">{item.label}</span>
              {item.key !== 'email' && item.key !== 'phone' && (
                <ExternalLink className="w-2.5 h-2.5 text-neutral-500 group-hover:text-[#C3E41D] opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </a>
          );
        })}
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`flex flex-col space-y-2.5 ${className}`}>
        {activeSocials.map((item) => {
          const rawVal = social[item.key] as string;
          const href = item.getHref(rawVal);
          const Icon = item.icon;

          return (
            <a
              key={item.key}
              href={href}
              target={item.key === 'email' || item.key === 'phone' ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className="group flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-neutral-800 hover:border-[#C3E41D]/50 hover:bg-[#141414] text-xs text-neutral-300 hover:text-white transition-all hover:shadow-[0_0_15px_rgba(195,228,29,0.15)]"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 text-neutral-400 group-hover:text-[#C3E41D] transition-colors" />
                <span className="font-semibold">{item.label}</span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500 group-hover:text-[#C3E41D] truncate max-w-[140px]">
                {item.key === 'email' || item.key === 'phone' ? rawVal : `@${item.key}`}
              </span>
            </a>
          );
        })}
      </div>
    );
  }

  // Default 'icons' variant
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {activeSocials.map((item) => {
        const rawVal = social[item.key] as string;
        const href = item.getHref(rawVal);
        const Icon = item.icon;

        return (
          <a
            key={item.key}
            href={href}
            target={item.key === 'email' || item.key === 'phone' ? '_self' : '_blank'}
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="w-10 h-10 rounded-full bg-[#0D0D0D] border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-[#C3E41D] hover:border-[#C3E41D]/70 hover:bg-[#141414] hover:shadow-[0_0_20px_rgba(195,228,29,0.35)] transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Icon className="w-4 h-4" />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
