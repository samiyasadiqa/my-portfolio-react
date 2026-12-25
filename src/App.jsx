import { useState } from "react";

import profile from "./data/profile";
import projects from "./data/projects";
import skills from "./data/skills";
import experience from "./data/experience";
import ResumeButton from "./components/ResumeButton";
import ScrollNavigation from "./components/ScrollNavigation";

import "./App.css";

function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const hasValidLink = (link) => {
  if (typeof link !== "string" || !link.trim()) {
    return false;
  }

  try {
    const url = new URL(link);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

  return (
    <div className="portfolio">

      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#home" className="logo">
          SF<span>.</span>
        </a>

       <nav>
        <a href="#about">About</a>
        <a href="#skills">Technical Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact" className="nav-contact">Contact</a>
        <ResumeButton />
       </nav>
      </header>


      {/* HERO SECTION */}

      <main>

        <section id="home" className="hero">
          <div className="hero-content">

            <p className="eyebrow">
              RECENT GRADUATE · OPEN TO OPPORTUNITIES
            </p>

            <h1>
              Hi, I'm <span>{profile.fullName}</span>
            </h1>

            <h2>{profile.title}</h2>

            <p className="hero-headline">
              {profile.headline}
            </p>

            <p className="hero-description">
              {profile.introduction}
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button button-primary">
                Explore My Work
              </a>

              <a href="#contact" className="button button-outline">
                Get In Touch
              </a>
            </div>

            <div className="hero-links">
              {hasValidLink(profile.linkedin) && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              )}

              {hasValidLink(profile.github) && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              )}
            </div>

          </div>

          <div className="hero-decoration">
            <div className="hero-circle">
              <span>SF.</span>
            </div>

            <div className="floating-card">
              <span className="status-dot"></span>
              Exploring new opportunities
            </div>
          </div>
        </section>


        {/* ABOUT SECTION */}

        <section id="about" className="section about-section">

          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About Me</h2>
          </div>

          <div className="about-content">

            <div className="about-text">
              <h3>
                Interested in technology that makes a difference.
              </h3>

              <p>
                I am a recent graduate of Centennial College's
                Health Informatics Technology program. My education
                and co-op experiences have helped me develop a
                foundation in software development, software
                quality assurance, application support, and
                healthcare technology.
              </p>

              <p>
                I enjoy learning new technologies, working through
                technical challenges, and collaborating with others
                to build and improve digital solutions.
              </p>

              <p>
                I am interested in opportunities across software
                development, application development, quality
                assurance, and Health IT.
              </p>
            </div>

            <div className="about-highlights">

              <div className="highlight-card">
                <span className="highlight-number">01</span>
                <h4>Development</h4>
                <p>
                  Building web, mobile, and application solutions.
                </p>
              </div>

              <div className="highlight-card">
                <span className="highlight-number">02</span>
                <h4>Quality Assurance</h4>
                <p>
                  Testing applications and investigating defects.
                </p>
              </div>

              <div className="highlight-card">
                <span className="highlight-number">03</span>
                <h4>Health IT</h4>
                <p>
                  Supporting technology in healthcare environments.
                </p>
              </div>

            </div>
          </div>
        </section>


        {/* SKILLS SECTION */}

        <section id="skills" className="section skills-section">

          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>Technical Skills</h2>

            <p className="section-description">
              Technologies, tools, and areas I have studied or
              worked with through projects and co-op experience.
            </p>
          </div>

          <div className="skills-grid">

            {skills.map((group) => (
              <div className="skill-card" key={group.category}>

                <h3>{group.category}</h3>

                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            ))}

          </div>
        </section>

{/* EXPERIENCE SECTION */}

        <section
          id="experience"
          className="section experience-section"
        >

          <div className="section-heading">
            <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
            <h2>Experience</h2>
          </div>


          <div className="timeline">

            {experience.map((job) => (
              <article className="timeline-item" key={job.id}>

                <div className="timeline-marker"></div>

                <div className="experience-card">

                  <div className="experience-top">
                    <span className="experience-type">
                      {job.type}
                    </span>

                    <span className="experience-period">
                      {job.period}
                    </span>
                  </div>

                  <h3>{job.role}</h3>

                  <h4>{job.company}</h4>

                  <ul>
                    {job.responsibilities.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                  
<div className="experience-technologies">

  <h5>KEY SKILLS & TOOLS</h5>

  <div className="experience-tags">
    {job.technologies.map((technology) => (
      <span key={technology}>
        {technology}
      </span>
    ))}
  </div>

</div>

                </div>

              </article>
            ))}

          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section id="projects" className="section projects-section">

          <div className="section-heading">
            <p className="eyebrow">MY SELECTED WORK</p>
            <h2>Projects</h2>

            <p className="section-description">
              A collection of academic and personal projects
              demonstrating my development and testing experience.
            </p>
          </div>


          <div className="project-filters">

            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "filter-button active"
                    : "filter-button"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}

          </div>


          <div className="projects-grid">

            {filteredProjects.map((project) => (
              <article className="project-card" key={project.id}>

                <div className="project-top">
                  <span className="project-number">
                    PROJECT {String(project.id).padStart(2, "0")}
                  </span>

                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {(hasValidLink(project.github) || hasValidLink(project.demo)) && (
  <div className="project-links">

    {hasValidLink(project.github) && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link code-link"
      >
        View Code ↗
      </a>
    )}

    {hasValidLink(project.demo) && (
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link demo-link"
      >
        Live Demo ↗
      </a>
    )}

  </div>
)}

              </article>
            ))}

          </div>
        </section>

        {/* EDUCATION SECTION */}

        <section id="education" className="section education-section">

          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
            <h2>Education</h2>
          </div>

          <div className="education-card">

            <div className="education-icon">
              EDU
            </div>

            <div>
              <p className="education-period">
                January 2023 – December 2025
              </p>

              <h3>
                Advanced Diploma in Health Informatics Technology
              </h3>

              <h4>Centennial College</h4>

              <p>
                Co-op Program
              </p>
            </div>

          </div>
        </section>


        {/* CONTACT SECTION */}

        <section id="contact" className="section contact-section">

          <div className="contact-content">

            <p className="eyebrow">LET'S CONNECT</p>

            <h2>
              Have an opportunity or project in mind?
            </h2>

            <p>
              I am open to connecting with recruiters,
              professionals, and teams working on interesting
              technology solutions.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="button button-primary"
            >
              Email Me
            </a>

            <div className="contact-links">

              {hasValidLink(profile.linkedin) && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              )}

              {hasValidLink(profile.github) && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              )}

            </div>

          </div>
        </section>

      </main>


      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo">
          SF<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} {profile.fullName}.
          All rights reserved.
        </p>

        

      </footer>
        
        <ScrollNavigation />

    </div>
  );
}

export default App;