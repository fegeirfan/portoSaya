import { ContactSection } from '@/components/sections/ContactSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeSection } from '@/components/sections/MarqueeSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { StatsBar } from '@/components/sections/StatsBar';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import {
  contact,
  experiences,
  heroData,
  marqueeItems,
  navLinks,
  projects,
  skillCategories,
  stats,
} from '@/data/portfolio';

import { supabase } from '@/lib/supabase';

export default async function Home() {
  // Fetch all data from Supabase in parallel
  const [
    { data: supabaseProjects },
    { data: supabaseSkills },
    { data: supabaseProfile },
  ] = await Promise.all([
    supabase.from('projects').select('*').order('created_at', { ascending: false }),
    supabase.from('skills').select('*').order('category', { ascending: true }).order('display_order', { ascending: true }),
    supabase.from('profile').select('*').single(),
  ]);

  // Map Projects
  const displayProjects = supabaseProjects && supabaseProjects.length > 0
    ? supabaseProjects
    : projects;

  // Map Skills into categories
  const categoryIcons: Record<string, string> = {
    'Frontend': '⚡',
    'Backend': '🛠',
    'Cloud & Deploy': '☁️',
    'Bahasa & Tools': '🔧',
  };

  const displaySkills = supabaseSkills && supabaseSkills.length > 0
    ? Object.entries(
      supabaseSkills.reduce((acc: Record<string, any[]>, skill) => {
        if (!acc[skill.category]) acc[skill.category] = [];
        acc[skill.category].push({ name: skill.name, highlight: skill.highlight });
        return acc;
      }, {})
    ).map(([category, skills]) => ({
      title: category,
      icon: categoryIcons[category] || '⚡',
      skills,
    }))
    : skillCategories;

  // Map Profile data
  const displayHero = supabaseProfile
    ? {
      ...heroData,
      badge: supabaseProfile.hero_badge || heroData.badge,
      headingLine1: supabaseProfile.hero_heading_line1 || heroData.headingLine1,
      headingLine2: supabaseProfile.hero_heading_line2 || heroData.headingLine2,
      description: supabaseProfile.description || heroData.description,
    }
    : heroData;

  const displayContact = supabaseProfile
    ? {
      ...contact,
      email: supabaseProfile.email || contact.email,
      links: supabaseProfile.social_links && supabaseProfile.social_links.length > 0
        ? supabaseProfile.social_links
          .filter((l: any) => l.enabled)
          .map((l: any) => ({ label: l.platform, href: l.url }))
        : contact.links,
    }
    : contact;

  return (
    <>
      <CustomCursor />
      <RevealOnScroll />

      <Navbar links={navLinks} />
      <main>
        <HeroSection data={displayHero} />
        <StatsBar stats={stats} />
        <MarqueeSection items={marqueeItems} />
        <SkillsSection categories={displaySkills} />
        <ProjectsSection projects={displayProjects} />
        <ExperienceSection items={experiences} />
        <ContactSection
          titleLine1={displayContact.titleLine1 || 'Mari'}
          titleLine2={displayContact.titleLine2 || 'Berkolaborasi'}
          email={displayContact.email}
          links={displayContact.links}
        />
      </main>

      <Footer />
    </>
  );
}
