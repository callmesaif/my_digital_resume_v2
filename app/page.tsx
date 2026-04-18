"use client";
import { useState, useEffect } from 'react';
import { DATA } from '../data/content';
import { motion } from 'framer-motion';
import Image from 'next/image';

// --- Custom Icons ---
const GithubIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:text-blue-400 transition-colors"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>;
const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const LinkedinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:text-blue-400 transition-colors"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);

    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -65% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    document.querySelectorAll("section[id]").forEach(section => observer.observe(section));

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-400 selection:bg-blue-500/30 font-sans scroll-smooth print:bg-white print:text-black">
      
      {/* Interactive Spotlight - Print mein hide hoga */}
      <div className="pointer-events-none fixed inset-0 z-30 transition duration-300 print:hidden"
        style={{ background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(29, 78, 216, 0.15), transparent 80%)` }}
      />

      <div className="max-w-6xl mx-auto px-6 py-12 md:flex md:gap-20 print:block print:py-0">
        
        {/* LEFT SIDE: Fixed Identity */}
        <header className="md:w-1/3 md:sticky md:top-0 md:h-screen md:py-12 flex flex-col justify-between z-40 print:static print:h-auto print:py-8 print:border-b-2 print:border-slate-200">
          <div>
            <div className="relative w-32 h-32 mb-8 group print:mb-4">
              <div className="absolute inset-0 rounded-full bg-blue-600 blur-md opacity-20 group-hover:opacity-50 transition-all duration-500 print:hidden"></div>
              <div className="relative w-full h-full rounded-full border-2 border-slate-700 overflow-hidden shadow-2xl ring-4 ring-slate-900 print:ring-0 print:border-slate-300">
                <Image src="/profile.jpg" alt={DATA.name} fill priority sizes="128px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
            </div>

            <h1 className="text-5xl font-extrabold text-slate-100 tracking-tight leading-tight print:text-black print:text-4xl">{DATA.name}</h1>
            <h2 className="text-xl mt-3 text-blue-400 font-semibold print:text-slate-700">{DATA.role}</h2>

            <div className="mt-8 print:hidden">
              <button 
                onClick={() => window.print()} 
                className="inline-flex items-center px-6 py-3 rounded-full bg-blue-600/10 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-all duration-300 font-bold text-xs shadow-lg shadow-blue-600/20"
              >
                <DownloadIcon />
                Generate & Download CV
              </button>
            </div>
            
            <nav className="hidden md:block space-y-4 pt-10 print:hidden">
              {['About', 'Experience', 'Projects', 'Certifications', 'Education', 'Skills', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} 
                   className={`group flex items-center gap-3 transition-all ${activeSection === item.toLowerCase() ? 'text-slate-100' : 'text-slate-500 hover:text-slate-300'}`}>
                  <span className={`h-[1px] transition-all duration-300 ${activeSection === item.toLowerCase() ? 'w-16 bg-blue-400' : 'w-8 bg-slate-700 group-hover:bg-slate-500'}`}></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">{item}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex gap-6 pt-10 items-center print:pt-4">
            <a href="https://github.com/callmesaif" target="_blank" className="hover:text-blue-400 transition-colors print:text-black"><GithubIcon /></a>
            <a href="https://linkedin.com/in/swordofallah" target="_blank" className="hover:text-blue-400 transition-colors print:text-black"><LinkedinIcon /></a>
            <a href={`mailto:saifurrehman9908@gmail.com`} className="hover:text-blue-400 transition-colors print:text-black"><MailIcon /></a>
            <span className="hidden print:inline text-xs ml-auto text-slate-600 tracking-wide">saifurrehman9908@gmail.com</span>
          </div>
        </header>

        {/* RIGHT SIDE: Content Sections */}
        <main className="md:w-2/3 space-y-32 md:py-12 relative z-40 print:w-full print:space-y-12 print:py-8">
          
          <section id="about" className="scroll-mt-24">
            <h3 className="hidden print:block text-xs font-bold uppercase tracking-widest mb-4 border-b border-slate-200 pb-1">About</h3>
            <p className="text-lg leading-relaxed text-slate-300 font-medium print:text-black print:text-sm">{DATA.about}</p>
          </section>

          <section id="experience" className="scroll-mt-24 space-y-8 print:space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-100 print:text-black print:border-b print:pb-1">Professional Experience</h3>
            {DATA.experience.map((exp, index) => (
              <div key={index} className="group p-6 rounded-xl hover:bg-slate-800/20 transition-all border border-transparent hover:border-slate-800 print:p-0 print:hover:bg-transparent">
                <div className="grid md:grid-cols-4 gap-4 print:flex print:justify-between print:mb-1">
                  <span className="text-[10px] font-bold text-slate-600 uppercase mt-1 print:text-black">{exp.date}</span>
                  <div className="md:col-span-3">
                    <h4 className="text-slate-100 font-bold print:text-black">{exp.title} <span className="text-blue-500 ml-1 print:text-slate-700">@ {exp.company}</span></h4>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed print:text-black print:text-xs">{exp.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <section id="projects" className="scroll-mt-24 space-y-8 print:space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-100 print:text-black print:border-b print:pb-1">Featured Builds</h3>
            <div className="grid gap-6 print:gap-4">
              {DATA.projects.map((proj, index) => (
                <div key={index} className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/30 transition-all print:p-0 print:bg-white print:border-none">
                  <h4 className="text-lg font-bold text-slate-100 mb-2 print:text-black print:text-base">{proj.title}</h4>
                  <p className="text-sm text-slate-400 mb-4 leading-relaxed print:text-black print:text-xs print:mb-1">{proj.desc}</p>
                  <div className="flex flex-wrap gap-2 print:mt-1">
                    {proj.tech.split(',').map(t => (
                      <span key={t} className="px-2 py-1 text-[9px] font-mono text-blue-300 bg-blue-900/30 rounded print:bg-slate-100 print:text-slate-600 print:border print:border-slate-200">{t.trim()}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="certifications" className="scroll-mt-24 space-y-8 print:space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-100 print:text-black print:border-b print:pb-1">Certifications</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {DATA.certifications.map((cert, index) => (
                <div key={index} className="p-4 rounded-lg bg-slate-900/40 border border-slate-800 print:p-0 print:border-none">
                  <h4 className="text-slate-100 font-bold text-sm print:text-black">{cert.title}</h4>
                  <p className="text-blue-400 text-[11px] font-medium mt-1 print:text-slate-600">{cert.issuer} • <span className="text-slate-500 print:text-black">{cert.date}</span></p>
                </div>
              ))}
            </div>
          </section>

          <section id="education" className="scroll-mt-24 space-y-12 print:space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-100 print:text-black print:border-b print:pb-1">Academic Background</h3>
            <div className="space-y-10 print:space-y-4">
              {DATA.education.map((edu, index) => (
                <div key={index} className="relative pl-8 border-l border-slate-800 print:border-slate-300 print:pl-4">
                  <div className="absolute left-[-5px] top-1.5 h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] print:hidden"></div>
                  <h4 className="text-slate-100 font-bold text-lg print:text-black print:text-base">{edu.degree}</h4>
                  <div className="text-blue-400 text-sm font-medium mt-1 print:text-slate-700">{edu.institution} • <span className="text-slate-500 print:text-black">{edu.date}</span></div>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed print:text-black print:text-xs">{edu.details}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="skills" className="scroll-mt-24 space-y-8 print:space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-100 print:text-black print:border-b print:pb-1">Core Expertise</h3>
            <div className="flex flex-wrap gap-3">
              {DATA.skills.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 rounded-full bg-blue-500/5 text-blue-400 text-[11px] font-bold border border-blue-500/20 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all cursor-default shadow-sm print:border-slate-300 print:text-black print:bg-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* CONTACT SECTION - Print mein poora hide hoga */}
          <section id="contact" className="scroll-mt-24 space-y-8 pb-20 print:hidden">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-100">Get In Touch</h3>
            <div className="p-8 rounded-2xl bg-slate-900/30 border border-slate-800 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-full bg-blue-500/10 text-blue-400"><MailIcon /></div>
                <div>
                  <h4 className="text-slate-100 font-bold">Email Me</h4>
                  <p className="text-sm text-slate-400 tracking-wide">saifurrehman9908@gmail.com</p>
                </div>
              </div>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600" />
                  <input type="email" placeholder="Email Address" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600" />
                </div>
                <textarea rows={4} placeholder="Your Message" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all resize-none placeholder:text-slate-600"></textarea>
                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                  Send Message
                </button>
              </form>
            </div>
          </section>

          <footer className="text-[10px] text-slate-600 border-t border-slate-800 pt-8 pb-20 print:hidden">
            <p>Built with Next.js, Tailwind CSS & Framer Motion. Deployed on Vercel. © 2026 {DATA.name}</p>
          </footer>
        </main>
      </div>
    </div>
  );
}