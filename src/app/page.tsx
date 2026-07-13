import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Experience } from '@/components/sections/experience';
import { Achievements } from '@/components/sections/achievements';
import { ProjectsPreview } from '@/components/sections/projects-preview';
import { WriteupsPreview } from '@/components/sections/writeups-preview';
import { Tools } from '@/components/sections/tools';
import { Certifications } from '@/components/sections/certifications';
import { Education } from '@/components/sections/education';
import { GithubActivity } from '@/components/sections/github-activity';
import { Testimonials } from '@/components/sections/testimonials';
import { Contact } from '@/components/sections/contact';
import {
  getAboutMarkdown,
  getCertifications,
  getEducation,
  getExperience,
  getProjects,
  getSiteConfig,
  getSkills,
  getTestimonials,
  getTools,
  getWriteups,
} from '@/lib/content';

export default function HomePage() {
  const site = getSiteConfig();
  const about = getAboutMarkdown();
  const skills = getSkills();
  const experience = getExperience();
  const projects = getProjects();
  const writeups = getWriteups();
  const tools = getTools();
  const certifications = getCertifications();
  const education = getEducation();
  const testimonials = getTestimonials();

  return (
    <>
      <Hero site={site} />
      <About eyebrow={about.eyebrow} contentHtml={about.contentHtml} />
      <Skills groups={skills} />
      <Experience entries={experience} />
      <Achievements site={site} />
      <ProjectsPreview projects={projects} />
      <WriteupsPreview writeups={writeups} />
      <Tools items={tools} />
      <Certifications items={certifications} />
      <Education items={education} />
      <GithubActivity githubUrl={site.github} />
      <Testimonials items={testimonials} />
      <Contact site={site} />
    </>
  );
}
