import { profile, work, projects, education, skills } from './content.js';
import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import Work from './sections/Work.jsx';
import Projects from './sections/Projects.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  const hasWork = work.length > 0 || education.length > 0 || skills.length > 0;
  const hasProjects = projects.length > 0;

  const nav = [
    hasWork && { label: 'Work', href: '#work' },
    hasProjects && { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ].filter(Boolean);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header name={profile.shortName} nav={nav} />
      <main id="main">
        <Hero profile={profile} />
        {hasWork && <Work work={work} education={education} skills={skills} />}
        {hasProjects && <Projects projects={projects} />}
        <Contact profile={profile} />
      </main>
      <footer className="site-footer wrap">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </>
  );
}
