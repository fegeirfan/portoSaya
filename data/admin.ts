export type AdminNavItem = {
  key: string;
  label: string;
  icon: string;
  href?: string;
  badge?: number;
};

export type AdminSkill = {
  name: string;
  category: string;
  highlight?: boolean;
};

export type AdminProject = {
  title: string;
  description: string;
  stack: string[];
  status: 'live' | 'wip';
};

export type AdminSocial = {
  platform: string;
  url: string;
  enabled: boolean;
};

export const adminNav: AdminNavItem[] = [
  { key: 'overview', label: 'Overview', icon: '◈', href: '/admin' },
  { key: 'skills', label: 'Skills', icon: '⚡', badge: 22, href: '/admin/skills' },
  { key: 'portfolio', label: 'Projects', icon: '◧', badge: 6, href: '/admin/portfolio' },
  { key: 'contact', label: 'Kontak & Sosmed', icon: '✉', href: '/admin/contact' },
];

export const adminSkills: AdminSkill[] = [
  { name: 'React', category: 'Frontend', highlight: true },
  { name: 'Next.js', category: 'Frontend', highlight: true },
  { name: 'Svelte', category: 'Frontend', highlight: true },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend', highlight: true },
  { name: 'Express.js', category: 'Backend', highlight: true },
  { name: 'PHP', category: 'Backend', highlight: true },
  { name: 'PostgreSQL', category: 'Backend' },
  { name: 'AWS EC2', category: 'Cloud & Deploy', highlight: true },
  { name: 'AWS S3', category: 'Cloud & Deploy', highlight: true },
  { name: 'Vercel', category: 'Cloud & Deploy', highlight: true },
  { name: 'Docker', category: 'Cloud & Deploy' },
  { name: 'JavaScript', category: 'Bahasa & Tools', highlight: true },
  { name: 'Git', category: 'Bahasa & Tools' },
  { name: 'GitHub Actions', category: 'Bahasa & Tools' },
  { name: 'Figma', category: 'Bahasa & Tools' },
];

export const adminProjects: AdminProject[] = [
  {
    title: 'E-Commerce Platform',
    description: 'Platform toko online lengkap dengan dashboard admin realtime.',
    stack: ['Next.js', 'Express', 'MySQL', 'AWS S3'],
    status: 'live',
  },
  {
    title: 'SaaS Dashboard',
    description: 'Aplikasi analitik SaaS dengan subscription billing.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS EC2'],
    status: 'live',
  },
  {
    title: 'Realtime Chat App',
    description: 'Aplikasi chat realtime dengan grup percakapan.',
    stack: ['Svelte', 'Node.js', 'Socket.io', 'AWS'],
    status: 'wip',
  },
];

export const adminContact = {
  email: 'hello@devportfolio.id',
  emailAlt: '',
  whatsapp: '+62 812 0000 0000',
  location: 'Jakarta, Indonesia',
};

export const adminSocials: AdminSocial[] = [
  { platform: 'GitHub', url: 'https://github.com/username', enabled: true },
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/username', enabled: true },
  { platform: 'Twitter / X', url: 'https://twitter.com/username', enabled: true },
  { platform: 'Instagram', url: '', enabled: false },
];
