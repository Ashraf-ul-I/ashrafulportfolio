import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Layers3,
  GraduationCap,
  BookOpen,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Globe2,
  Database,
  Braces,
  Terminal,
} from "lucide-react";

const GITHUB = "https://github.com/Ashraf-ul-I";
const EMAIL = "ashrafultan10@gmail.com";

const projects = [
  {
    number: "01",
    name: "CRM for Freelancer",
    type: "FULL-STACK PRODUCT",
    description:
      "A CRM dashboard for freelancers to organize clients, projects, reminders and interaction history in one place.",
    stack: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL"],
    image: "/crm.png",
    tone: "mint",
    repo: "https://github.com/Ashraf-ul-I/CRM_forFreelancer",
    visual: "crm",
  },
  {
    number: "02",
    name: "Ashraful's Blog",
    type: "FULL-STACK PRODUCT",
    description:
      "Ashraful's Blog: Engaging and insightful content on web development and software engineering, leveraging MERN technology and hosted live on Render",
    stack: ["React", "Node.js", "Mongodb", "Cloudinary", "Render", "Firebase"],
    image: "/blog.png",
    tone: "mint",
    repo: "https://ashraful-blog-app.onrender.com/sign-in",
    visual: "Blog",
  },

  {
    number: "03",
    name: "The Dental Lounge",
    type: "CLIENT WEB APPLICATION",
    description:
      "A dental clinic website with appointment booking, doctor profiles and an admin area for managing site content.",
    stack: ["React", "TanStack Query", "Express", "MongoDB", "Firebase"],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
    tone: "blue",
    repo: "https://github.com/Ashraf-ul-I/TheDentalLounge",
    visual: "dental",
  },
  {
    number: "04",
    name: "Kebab Express",
    type: "RESTAURANT WEBSITE",
    description:
      "A responsive restaurant experience for a Poland-based client, with animated interactions and dynamic menu data.",
    stack: ["React", "GSAP", "TanStack Query", "REST API"],
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85",
    tone: "orange",
    repo: "https://github.com/Ashraf-ul-I",
    visual: "kebab",
  },
  {
    number: "05",
    name: "Outcome-Based Education",
    type: "ACADEMIC SYSTEM",
    description:
      "An academic management system with a CO–PO mapping algorithm and automated outcome calculations.",
    stack: ["Express.js", "MongoDB", "EJS", "Axios"],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    tone: "lavender",
    repo: "https://github.com/Ashraf-ul-I/OBE-Project",
    visual: "obe",
  },
];

const skills = [
  {
    label: "Frontend",
    items: [
      "JavaScript",
      "React",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
    icon: Braces,
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
    icon: Terminal,
  },
  {
    label: "Data",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Prisma ORM"],
    icon: Database,
  },
  {
    label: "Tools",
    items: ["Git", "Docker", "Firebase", "Postman", "Vercel"],
    icon: Layers3,
  },
];

function MagneticLink({ href, children, className = "", external = false }) {
  return (
    <a
      className={className}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function TiltCard({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 18 });
  const sy = useSpring(y, { stiffness: 180, damping: 18 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ index, children }) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <i />
      {children}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Work", "#work"],
    ["About", "#about"],
    ["Research", "#research"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="header">
      <a className="brand" href="#top" aria-label="Ashraful Islam home">
        <span className="brand-mark">A.</span>
        <span>ASHRAFUL ISLAM</span>
      </a>
      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="/Ashraful_Islam_CV.pdf" target="_blank">
          View CV <ArrowUpRight size={14} />
        </a>
      </nav>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-copy">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="status-dot" /> SOFTWARE DEVELOPER{" "}
          <span className="eyebrow-divider">/</span> BANGLADESH
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          Building digital
          <br />
          products with <em>purpose.</em>
        </motion.h1>
        <motion.p
          className="hero-intro"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
        >
          I'm Md. Ashraful Islam, a computer science graduate who enjoys turning
          ideas and real-world problems into useful web applications.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <a className="button button-dark" href="#work">
            Explore my work <ArrowDownRight size={17} />
          </a>
          <a className="text-link" href="#contact">
            Let's connect <ArrowUpRight size={16} />
          </a>
        </motion.div>
        <div className="hero-footnote">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} />
        </div>
      </div>
      <div className="hero-art">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-glow" />
        <TiltCard className="hero-image-card">
          <div className="hero-image-wrap">
            <img
              src="/Ashrafulimg.jpg"
              alt="Md. Ashraful Islam"
              loading="lazy"
            />
            <div className="image-grain" />
            <div className="floating-code">
              <span>const</span> ideas = <b>"build"</b>;
            </div>
          </div>
        </TiltCard>
        <motion.div
          className="floating-note note-top"
          animate={{ y: [0, -8, 0], rotate: [-4, -2, -4] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Sparkles size={15} />
          <span>Curious by nature</span>
        </motion.div>
        <motion.div
          className="floating-note note-bottom"
          animate={{ y: [0, 8, 0], rotate: [3, 1, 3] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <span className="note-dot" /> Full-stack development
        </motion.div>
        <div className="hero-stamp">
          EST.
          <br />
          <b>2024</b>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className={`project-card ${project.tone}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
    >
      <div className="project-visual">
        <TiltCard className="project-image-tilt">
          <div className="project-image">
            <img
              src={project.image}
              alt={`${project.name} project visual`}
              loading="lazy"
            />
            <div className={`project-overlay overlay-${project.visual}`}>
              {project.visual === "dental" && (
                <div className="mock-browser">
                  <div className="browser-bar">
                    the dental lounge <span>MENU&nbsp;&nbsp; BOOK NOW</span>
                  </div>
                  <div className="browser-copy">
                    <small>YOUR SMILE, OUR PRIORITY</small>
                    <b>
                      Care that
                      <br />
                      makes you smile.
                    </b>
                    <i>BOOK AN APPOINTMENT ↗</i>
                  </div>
                </div>
              )}
              {project.visual === "kebab" && (
                <div className="kebab-word">
                  GOOD
                  <br />
                  <i>FOOD.</i>
                  <br />
                  GOOD MOOD.
                </div>
              )}
              {project.visual === "obe" && (
                <div className="obe-card">
                  <span>ACADEMIC ANALYTICS</span>
                  <b>
                    Outcome
                    <br />
                    mapping
                  </b>
                  <div className="obe-bars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              )}
            </div>
          </div>
        </TiltCard>
        <span className="project-number">{project.number}</span>
        <a
          className="project-open"
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.name} on GitHub`}
        >
          <ArrowUpRight size={20} />
        </a>
      </div>
      <div className="project-info">
        <div className="project-type">{project.type}</div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function Work() {
  return (
    <section className="work-section section-wrap" id="work">
      <div className="section-heading">
        <div>
          <SectionLabel index="01">SELECTED WORK</SectionLabel>
          <h2>
            Ideas turned into
            <br />
            <em>working products.</em>
          </h2>
        </div>
        <p>
          A selection of web applications and systems I've worked on, from
          client projects to academic software.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.number} project={p} index={i} />
        ))}
      </div>
      <div className="all-projects">
        <span>MORE CODE, EXPERIMENTS & LEARNING</span>
        <a href={GITHUB} target="_blank" rel="noreferrer">
          Explore GitHub <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-wrap about-grid">
        <div className="about-left">
          <SectionLabel index="02">A LITTLE ABOUT ME</SectionLabel>
          <h2>
            Good software starts with <em>good thinking.</em>
          </h2>
          <div className="about-photo-wrap">
            <TiltCard className="about-photo">
              <img
                src="/Ashrafulimg.jpg"
                alt="Md. Ashraful Islam"
                loading="lazy"
              />
              <div className="photo-caption">LEARN · BUILD · IMPROVE</div>
            </TiltCard>
            <span className="photo-index">FIG. 01 — PROCESS</span>
          </div>
        </div>
        <div className="about-right">
          <p className="about-lead">
            I graduated in Computer Science and Engineering from East West
            University, where I built a foundation in software development,
            databases, algorithms and artificial intelligence.
          </p>
          <p className="about-body">
            I enjoy working across the stack — understanding how a product
            should work, building its interface, connecting APIs and shaping the
            data behind it. I value clear structure, practical problem-solving
            and learning through building.
          </p>
          <div className="facts-row">
            <div>
              <b>
                3.62<span>/4.00</span>
              </b>
              <small>UNDERGRADUATE CGPA</small>
            </div>
            <div>
              <b>2024</b>
              <small>GRADUATED</small>
            </div>
            <div>
              <b>Q1</b>
              <small>JOURNAL PUBLICATION</small>
            </div>
          </div>
          <a
            className="underlined-link"
            href="/Ashraful_Islam_CV.pdf"
            target="_blank"
          >
            More about my background <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section section-wrap">
      <div className="section-heading skills-heading">
        <div>
          <SectionLabel index="03">TOOLS & TECHNOLOGIES</SectionLabel>
          <h2>
            My everyday
            <br />
            <em>toolkit.</em>
          </h2>
        </div>
        <p>
          Technologies I've used across personal, academic and client projects.
        </p>
      </div>
      <div className="skills-grid">
        {skills.map(({ label, items, icon: Icon }, i) => (
          <motion.div
            className="skill-card"
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
          >
            <div className="skill-card-top">
              <Icon size={20} />
              <span>0{i + 1}</span>
            </div>
            <h3>{label}</h3>
            <div className="skill-tags">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Research() {
  return (
    <section className="research-section" id="research">
      <div className="section-wrap research-grid">
        <div>
          <SectionLabel index="04">RESEARCH & PUBLICATION</SectionLabel>
          <h2>
            Curiosity beyond
            <br />
            <em>the code.</em>
          </h2>
          <p className="research-intro">
            My undergraduate research explored how technology could help address
            real challenges in land management.
          </p>
        </div>
        <div className="paper-card">
          <div className="paper-top">
            <span>
              <BookOpen size={16} /> JOURNAL ARTICLE
            </span>
            <span className="paper-q">Q1</span>
          </div>
          <div className="paper-year">2024 · LAND USE POLICY</div>
          <h3>
            Enhancing Land Management Policy in Bangladesh: A Blockchain-Based
            Framework for Transparent and Efficient Land Management
          </h3>
          <p>
            Co-authored research proposing a blockchain-based framework to
            support more transparent and efficient land management in
            Bangladesh.
          </p>
          <div className="paper-bottom">
            <span>RESEARCH · BLOCKCHAIN · LAND MANAGEMENT</span>
            <a
              href="https://www.sciencedirect.com/science/article/abs/pii/S0264837724003892"
              target="_blank"
              rel="noreferrer"
              aria-label="Open Land Use Policy journal"
            >
              <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-wrap">
      <div className="education-title">
        <SectionLabel index="05">EDUCATION & EXPERIENCE</SectionLabel>
        <h2>
          The foundation
          <br />
          <em>behind the work.</em>
        </h2>
      </div>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-date">2020 — 2024</div>
          <div className="timeline-content">
            <span>
              <GraduationCap size={17} /> EDUCATION
            </span>
            <h3>B.Sc. in Computer Science & Engineering</h3>
            <p>East West University · Dhaka, Bangladesh</p>
            <small>
              CGPA 3.62/4.00 · Dean's List Award · Medha Lalon Scholarship
            </small>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-date">JUN 2024 — FEB 2025</div>
          <div className="timeline-content">
            <span>
              <Code2 size={17} /> TEACHING EXPERIENCE
            </span>
            <h3>Teaching Assistant</h3>
            <p>East West University · Dhaka, Bangladesh</p>
            <small>
              Supported laboratory sessions, guided students through
              problem-solving, and assisted with grading and coursework.
            </small>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-date">SEPT 2025 — SEPT 2026</div>
          <div className="timeline-content">
            <span>
              <Code2 size={17} /> Software Engineer
            </span>
            <h3>Software Engineer</h3>
            <p>InnovexIT · Dhaka, Bangladesh</p>
            <small></small>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="section-wrap">
        <SectionLabel index="06">HAVE A PROJECT OR OPPORTUNITY?</SectionLabel>
        <div className="contact-main">
          <h2>
            Let's make
            <br />
            <em>something useful.</em>
          </h2>
          <a className="contact-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
            <ArrowUpRight size={23} />
          </a>
        </div>
        <div className="footer-bottom">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">A.</span>
            <span>ASHRAFUL ISLAM</span>
          </a>
          <span className="footer-note">DESIGNED & BUILT WITH CARE · 2025</span>
          <div className="socials">
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a href={`mailto:${EMAIL}`} aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>
                THOUGHTFUL DEVELOPMENT <i>✳</i> CLEAN INTERFACES <i>✳</i>{" "}
                PRACTICAL SOLUTIONS <i>✳</i>
              </span>
            ))}
          </div>
        </div>
        <Work />
        <About />
        <Skills />
        <Research />
        <Education />
        <Contact />
      </main>
    </>
  );
}
