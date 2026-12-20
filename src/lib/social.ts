export interface SocialLink {
  id: 'linkedin' | 'twitter' | 'instagram';
  label: string;
  url: string;
}

/**
 * Social profiles shown in the footer and on the About page.
 * Leave `url` empty to hide a profile until its handle is available.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    // e.g. https://www.linkedin.com/in/your-handle
    url: 'https://www.linkedin.com/company/johnx-labs',
  },
  {
    id: 'twitter',
    label: 'Twitter / X',
    // e.g. https://x.com/your-handle
    url: 'https://x.com/johnxlabs',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    // e.g. https://www.instagram.com/your-handle
    url: 'https://www.instagram.com/johnxlabs',
  },
];

export const activeSocialLinks = socialLinks.filter((link) => link.url.trim().length > 0);
