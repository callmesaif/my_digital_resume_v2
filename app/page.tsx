"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { DATA } from "../data/content";

const sections = ["About", "Experience", "Projects", "Certifications", "Education", "Skills", "Contact"];
type GitHubRepo = { id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; updated_at: string };
const GithubIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>;
const LinkedinIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" /></svg>;
const MailIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>;
const DownloadIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>;
const ExternalIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7M21 3l-9 9" /><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></svg>;

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{children}</h2></div>;
}

export default function Home() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("about");
  const [repositories, setRepositories] = useState<GitHubRepo[]>([]);
  const [reposLoading, setReposLoading] = useState(true);
  const [reposError, setReposError] = useState(false);
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    let frame = 0;
    const move = (event: MouseEvent) => {
      if (frame) cancelAnimationFrame(frame);
      const { clientX, clientY } = event;
      frame = requestAnimationFrame(() => {
        spotlightRef.current?.style.setProperty("--pointer-x", `${clientX}px`);
        spotlightRef.current?.style.setProperty("--pointer-y", `${clientY}px`);
        frame = 0;
      });
    };
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.addEventListener("pointermove", move, { passive: true });
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("pointermove", move);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/github")
      .then((response) => {
        if (!response.ok) throw new Error("GitHub repositories could not be loaded");
        return response.json();
      })
      .then((items: GitHubRepo[]) => { if (!cancelled) setRepositories(items); })
      .catch(() => { if (!cancelled) setReposError(true); })
      .finally(() => { if (!cancelled) setReposLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const navLinks = sections.map((item) => (
    <a key={item} href={`#${item.toLowerCase()}`} aria-current={activeSection === item.toLowerCase() ? "location" : undefined}
      className={activeSection === item.toLowerCase() ? "nav-link active" : "nav-link"}>
      <span className="nav-line" />{item}
    </a>
  ));

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    if (!name || !email || !message) {
      setContactStatus("Please complete all fields before continuing.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nReply email: ${email}\n\n${message}`);
    setContactStatus("Opening your email app with the message ready to send.");
    window.location.href = `mailto:${DATA.contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="portfolio-shell">
      <div ref={spotlightRef} className="spotlight print:hidden" aria-hidden="true" />
      <div className="portfolio-layout">
        <header className="profile-panel">
          <div className="profile-main">
            <motion.div className="avatar-wrap" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6 }}>
              <Image src="/profile.jpg" alt={DATA.name} fill priority sizes="(max-width: 700px) 84px, 124px" className="avatar-image" />
            </motion.div>
            <p className="profile-kicker">PERSONAL PORTFOLIO</p>
            <h1>{DATA.name}</h1>
            <p className="profile-role">{DATA.role}</p>
            <p className="profile-location">Building useful digital experiences, one project at a time.</p>
            <button onClick={() => window.print()} className="cv-button" title="Choose Save as PDF in the print dialog"><DownloadIcon />Export CV / PDF</button>
            <nav className="desktop-nav" aria-label="Portfolio sections">{navLinks}</nav>
          </div>
          <div className="profile-bottom">
            <div className="social-links">
              <a href={DATA.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
              <a href={DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
              <a href={`mailto:${DATA.contact.email}`} aria-label="Email"><MailIcon /></a>
            </div>
            <span className="copyright-note">© 2026 {DATA.name}</span>
          </div>
          <div className="print-contact">
            <span>{DATA.contact.email}</span><span>GitHub: github.com/callmesaif</span><span>LinkedIn: linkedin.com/in/swordofallah</span>
          </div>
        </header>

        <main className="content-panel">
          <nav className="mobile-nav" aria-label="Portfolio sections">{navLinks}</nav>
          <motion.section id="about" className="about-section content-section" initial={{ opacity: 1, y: 0 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}>
            <span className="eyebrow">HELLO, I'M SAIF</span>
            <h2 className="intro-heading">Turning ideas into <span>digital experiences.</span></h2>
            <p className="intro-copy">{DATA.about}</p>
            <div className="intro-meta"><span><i /> Open to meaningful collaborations</span><span>Pakistan · Working worldwide</span></div>
          </motion.section>

          <section id="experience" className="content-section">
            <SectionTitle eyebrow="01 / THE JOURNEY">Professional experience</SectionTitle>
            <div className="timeline">
              {DATA.experience.map((exp, index) => (
                <motion.article key={exp.title} className="timeline-item" initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .04 }}>
                  <span className="timeline-date">{exp.date}</span>
                  <div className="timeline-content"><span className="timeline-dot" /><h3>{exp.title}</h3><p className="item-company">{exp.company}</p><p className="item-description">{exp.desc}</p></div>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="projects" className="content-section">
            <SectionTitle eyebrow="02 / SELECTED WORK">Featured builds</SectionTitle>
            <div className="project-grid">
              {DATA.projects.map((project, index) => (
                <motion.article key={project.title} className="project-card" initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .04 }}>
                  <div className="project-number">0{index + 1}</div><h3>{project.title}</h3><p>{project.desc}</p>
                  <div className="tag-list">{project.tech.split(",").map((tech) => <span key={tech}>{tech.trim()}</span>)}</div>
                  {(project.liveUrl || project.repoUrl) && <div className="project-actions">
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live preview <ExternalIcon /></a>}
                    {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Source code <GithubIcon /></a>}
                  </div>}
                </motion.article>
              ))}
            </div>

            <div className="github-showcase">
              <div className="github-showcase-heading"><div><span className="eyebrow">OPEN SOURCE / GITHUB</span><h3>Recent repositories</h3></div><a href={DATA.contact.github} target="_blank" rel="noopener noreferrer">View GitHub <ExternalIcon /></a></div>
              {reposLoading ? <p className="github-state">Loading public repositories…</p> : reposError ? <p className="github-state">GitHub projects are temporarily unavailable. Visit the GitHub profile to explore repositories.</p> : repositories.length === 0 ? <p className="github-state">No public repositories found.</p> : <div className="repo-grid">
                {repositories.map((repo) => <a className="repo-card" href={repo.html_url} target="_blank" rel="noopener noreferrer" key={repo.id}>
                  <div className="repo-card-top"><GithubIcon /><span>↗</span></div><h4>{repo.name.replaceAll("-", " ")}</h4><p>{repo.description || "Public project and source repository."}</p>
                  <div className="repo-meta">{repo.language && <span>{repo.language}</span>}<span>★ {repo.stargazers_count}</span><span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span></div>
                </a>)}
              </div>}
            </div>
          </section>

          <section id="certifications" className="content-section">
            <SectionTitle eyebrow="03 / CONTINUOUS LEARNING">Certifications</SectionTitle>
            <div className="cert-grid">
              {DATA.certifications.map((cert) => <article className="cert-card" key={cert.title}><span className="cert-mark">✳</span><div><h3>{cert.title}</h3><p>{cert.issuer}</p><span>{cert.date}</span></div></article>)}
            </div>
          </section>

          <section id="education" className="content-section">
            <SectionTitle eyebrow="04 / FOUNDATIONS">Academic background</SectionTitle>
            <div className="education-list">
              {DATA.education.map((edu) => <article className="education-item" key={edu.degree}><span className="education-date">{edu.date}</span><div><h3>{edu.degree}</h3><p className="item-company">{edu.institution}</p><p className="item-description">{edu.details}</p></div></article>)}
            </div>
          </section>

          <section id="skills" className="content-section">
            <SectionTitle eyebrow="05 / TOOLKIT">Core expertise</SectionTitle>
            <div className="skills-list">{DATA.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </section>

          <section id="contact" className="content-section contact-section">
            <SectionTitle eyebrow="06 / SAY HELLO">Let's connect</SectionTitle>
            <div className="contact-card contact-card-form">
              <div className="contact-intro"><h3>Have a project in mind?</h3><p>Send a short introduction and your email app will open with the message addressed to me.</p><a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a></div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label>Your name<input name="name" type="text" autoComplete="name" placeholder="How should I address you?" required /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                <label>Your message<textarea name="message" rows={4} placeholder="Tell me a little about your project…" required /></label>
                <button className="contact-button" type="submit">Prepare email <span>↗</span></button>
                <p className="contact-status" role="status" aria-live="polite">{contactStatus}</p>
              </form>
            </div>
          </section>
          <footer className="site-footer"><span>Designed & built with care.</span><span>Next.js · Tailwind CSS · Motion</span></footer>
        </main>
      </div>
    </div>
  );
}
