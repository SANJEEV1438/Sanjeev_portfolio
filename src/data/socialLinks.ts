export interface SocialLink {
  id: string;
  label: string;
  url: string;
  handle?: string;
  placeholder?: boolean;
}

export const SITE_IDENTITY = {
  brandName: 'SANJEEV S.',
  tagline: 'ONE PERSONAL BRAND. TWO DISTINCT IDENTITIES.',
  landingHeadline: 'ENGINEER BY THINKING.\nCREATOR BY PASSION.',
  landingBio:
    "I'm passionate about building digital experiences, exploring emerging technologies and transforming ideas into visual stories.",
  portraitUrl: '/images/sanjeev-portrait.jpg',
  portraitAlt: 'Portrait of Sanjeev S. — Software Developer and Creative Director',
  /**
   * Configure your actual resume URL here (e.g., Google Drive share link, hosted PDF, or '/assets/resume.pdf').
   * Leave empty ('') until your real resume link is supplied.
   */
  resumeUrl: '/assets/Sanjeev-Sivalingam-Resume.pdf',
  email: 'mailto:sanjeevsivalingam1438@gmail.com',
  emailDisplay: 'sanjeevsivalingam1438@gmail.com',
  contactRecipientEmail: 'sanjeev.s3359@gmail.com',
  location: 'Thanjavur, Tamil Nadu, India',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/SANJEEV1438',
    handle: 'github.com/SANJEEV1438',
    placeholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sanjeev-sivalingam',
    handle: 'linkedin.com/in/sanjeev-sivalingam',
    placeholder: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/',
    handle: 'Instagram Studio (Update URL)',
    placeholder: true,
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:sanjeevsivalingam1438@gmail.com',
    handle: 'sanjeevsivalingam1438@gmail.com',
    placeholder: false,
  },
];
