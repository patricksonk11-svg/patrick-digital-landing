import React from 'react';
import { AGENCY_CONFIG } from '../data/agencyContent';

export function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a10.01 10.01 0 0 0 4.95 1.3h.01c5.52 0 10.01-4.49 10.01-10.02A10.02 10.02 0 0 0 12.04 2Zm5.82 14.23c-.25.7-1.45 1.34-2 1.42-.51.08-1.16.11-1.88-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.93 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.62.18.3.78 1.29 1.68 2.09 1.16 1.03 2.14 1.35 2.44 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.6c0-.87.24-1.46 1.49-1.46H16.6V4.46c-.28-.04-1.25-.12-2.37-.12-2.35 0-3.96 1.43-3.96 4.07v2.09H7.7v3h2.57V21h3.23Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.8 3c.35 1.98 1.54 3.44 3.45 3.92v2.92a6.68 6.68 0 0 1-3.45-1.08v5.57c0 3.35-2.72 6.07-6.07 6.07A6.07 6.07 0 0 1 4.66 14.33c0-3.35 2.72-6.07 6.07-6.07.31 0 .62.03.92.08v3.04a3.13 3.13 0 0 0-.92-.14 3.09 3.09 0 0 0-3.09 3.09 3.09 3.09 0 0 0 3.09 3.09c1.71 0 3.12-1.36 3.15-3.06V3h2.92Z" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.42-1.57.42-4.81.42-4.81s0-3.24-.42-4.81ZM10 15.15V8.85L15.45 12 10 15.15Z" />
    </svg>
  );
}

const SOCIAL_ICON_MAP = {
  facebook: FacebookIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
};

export function SocialIconLinks({ darkSurface = true }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {AGENCY_CONFIG.socials.map((social) => {
        const Icon = SOCIAL_ICON_MAP[social.id] || FacebookIcon;
        return (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            className={`nav-link-lift w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
              darkSurface
                ? 'bg-white/5 border-white/15 text-white/85 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white'
                : 'bg-white border-black/15 text-[#0A0B0F] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
          </a>
        );
      })}
    </div>
  );
}

