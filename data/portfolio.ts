export type NavLink = { href: string; label: string };

export type HeroData = {
  badge: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
};

export type StatItem = {
  value: number;
  suffix?: string;
  label: string;
};

export type SkillCategory = {
  icon: string;
  title: string;
  skills: { name: string; highlight?: boolean }[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  stack: { name: string; highlight?: boolean }[];
  href: string;
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
};

export type ContactLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export const heroData: HeroData = {
  badge: 'Available for freelance & fulltime',
  headingLine1: 'FULLSTACK',
  headingLine2: 'DEVELOPER',
  description:
    'Membangun produk digital dari ujung ke ujung - dari antarmuka yang halus hingga arsitektur backend yang solid. Spesialisasi di JavaScript, PHP, dan ekosistem cloud modern.',
  primaryCta: { href: '#projects', label: 'Lihat Project' },
  secondaryCta: { href: '#contact', label: 'Hubungi Saya' },
};

export const stats: StatItem[] = [
  { value: 3, suffix: '+', label: 'Tahun Pengalaman' },
  { value: 20, suffix: '+', label: 'Project Selesai' },
  { value: 8, suffix: '+', label: 'Klien Puas' },
  { value: 2, label: 'Cloud Platform' },
];

export const marqueeItems = [
  'JavaScript',
  'PHP',
  'React',
  'Next.js',
  'Svelte',
  'Express',
  'AWS',
  'Vercel',
  'REST API',
  'MySQL',
];

export const skillCategories: SkillCategory[] = [
  {
    icon: '⚡',
    title: 'Frontend',
    skills: [
      { name: 'React', highlight: true },
      { name: 'Next.js', highlight: true },
      { name: 'Svelte', highlight: true },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Tailwind CSS' },
      { name: 'TypeScript' },
      { name: 'Vite' },
      { name: 'SvelteKit' },
    ],
  },
  {
    icon: '🛠',
    title: 'Backend',
    skills: [
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: true },
      { name: 'PHP', highlight: true },
      { name: 'REST API' },
      { name: 'GraphQL' },
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Redis' },
    ],
  },
  {
    icon: '☁️',
    title: 'Cloud & Deploy',
    skills: [
      { name: 'AWS EC2', highlight: true },
      { name: 'AWS S3', highlight: true },
      { name: 'Vercel', highlight: true },
      { name: 'AWS Lambda' },
      { name: 'CloudFront' },
      { name: 'RDS' },
      { name: 'Docker' },
      { name: 'Nginx' },
    ],
  },
  {
    icon: '🔧',
    title: 'Bahasa & Tools',
    skills: [
      { name: 'JavaScript', highlight: true },
      { name: 'PHP', highlight: true },
      { name: 'Git' },
      { name: 'GitHub Actions' },
      { name: 'VS Code' },
      { name: 'Postman' },
      { name: 'Figma' },
      { name: 'Linux' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: '01',
    title: 'E-Commerce Platform',
    description:
      'Platform toko online lengkap dengan manajemen produk, checkout, payment gateway, dan dashboard admin realtime. Dioptimasi untuk performa dan konversi tinggi.',
    stack: [
      { name: 'Next.js', highlight: true },
      { name: 'Express', highlight: true },
      { name: 'MySQL' },
      { name: 'AWS S3', highlight: true },
      { name: 'Vercel', highlight: true },
    ],
    href: '#',
  },
  {
    id: '02',
    title: 'SaaS Dashboard',
    description:
      'Aplikasi analitik berbasis SaaS dengan visualisasi data realtime, multi-tenant authentication, subscription billing, dan laporan yang bisa di-export.',
    stack: [
      { name: 'React', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'PostgreSQL' },
      { name: 'AWS EC2', highlight: true },
      { name: 'Redis' },
    ],
    href: '#',
  },
  {
    id: '03',
    title: 'Company Profile CMS',
    description:
      'Website company profile dengan CMS custom berbasis PHP, mudah dikelola klien non-teknis, dilengkapi SEO optimization dan integrasi media sosial.',
    stack: [
      { name: 'PHP', highlight: true },
      { name: 'Svelte', highlight: true },
      { name: 'MySQL' },
      { name: 'Vercel', highlight: true },
      { name: 'REST API' },
    ],
    href: '#',
  },
  {
    id: '04',
    title: 'Booking & Scheduling App',
    description:
      'Aplikasi booking jadwal untuk layanan profesional dengan notifikasi email otomatis, manajemen kalender, dan integrasi payment midtrans.',
    stack: [
      { name: 'Next.js', highlight: true },
      { name: 'Express', highlight: true },
      { name: 'MongoDB' },
      { name: 'AWS Lambda', highlight: true },
      { name: 'Vercel', highlight: true },
    ],
    href: '#',
  },
  {
    id: '05',
    title: 'Internal HRIS System',
    description:
      'Sistem manajemen SDM internal untuk perusahaan menengah - absensi, penggajian otomatis, cuti, performa karyawan, dan laporan HR terintegrasi.',
    stack: [
      { name: 'React', highlight: true },
      { name: 'PHP', highlight: true },
      { name: 'MySQL' },
      { name: 'AWS EC2', highlight: true },
      { name: 'Docker' },
    ],
    href: '#',
  },
  {
    id: '06',
    title: 'Realtime Chat App',
    description:
      'Aplikasi chat realtime dengan WebSocket, grup percakapan, berbagi file, notifikasi push, dan enkripsi end-to-end untuk keamanan komunikasi.',
    stack: [
      { name: 'Svelte', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'Socket.io' },
      { name: 'AWS', highlight: true },
      { name: 'Redis' },
    ],
    href: '#',
  },
];

export const experiences: Experience[] = [
  {
    period: '2023 - Sekarang',
    role: 'Senior Fullstack Developer',
    company: 'Freelance / Remote',
    description:
      'Menangani berbagai project dari klien lokal dan internasional. Membangun aplikasi web end-to-end menggunakan Next.js, Express, dan AWS. Mengelola deployment, monitoring, dan optimasi performa production environment.',
  },
  {
    period: '2022 - 2023',
    role: 'Fullstack Developer',
    company: 'Startup Teknologi, Jakarta',
    description:
      'Mengembangkan fitur-fitur inti produk SaaS B2B. Bertanggung jawab atas arsitektur frontend React dan backend Express. Berkolaborasi dengan tim desainer dan product manager dalam sprint Agile.',
  },
  {
    period: '2021 - 2022',
    role: 'Web Developer',
    company: 'Digital Agency, Bandung',
    description:
      'Membangun website dan aplikasi web untuk klien dari berbagai industri. Menggunakan PHP dan JavaScript untuk project-project klien. Belajar best practice CI/CD dan deployment ke cloud.',
  },
];

export const contact = {
  titleLine1: 'Mari',
  titleLine2: 'Berkolaborasi',
  email: 'hello@devportfolio.id',
  links: [
    { label: 'GitHub', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Twitter/X', href: '#' },
    { label: 'CV/Resume', href: '#' },
  ] as ContactLink[],
};
