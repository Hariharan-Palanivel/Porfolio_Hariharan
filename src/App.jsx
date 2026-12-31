import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github, Linkedin,
  Mail, Menu, MousePointer2, Send, Sparkles, X, Terminal, Layers3, Cpu,
  Database, Globe2, Workflow, ExternalLink, CheckCircle2
} from "lucide-react";

const profile = {
  name: "Hariharan Palanivel",
  email: "harishps1219@gmail.com",
  phone: "8489911622",
  location: "Chennai, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/hariharan-palani/",
  github: "https://github.com/Hariharan1908"
};

const aiProjects = [
  {
    number: "01", type: "AI / MACHINE LEARNING", title: "CareQuery",
    subtitle: "A source-grounded healthcare knowledge assistant",
    description: "A retrieval-augmented assistant that searches trusted healthcare information and responds with traceable source references. Designed to explain general information—not diagnose, prescribe, or replace a clinician.",
    outcome: "Grounded answers · Citation-first retrieval · Local-first architecture",
    stack: ["Python", "RAG", "FAISS / Chroma", "Sentence Transformers", "Streamlit"],
    icon: BrainCircuit, accent: "coral", status: "RAG CASE STUDY",
    details: ["Ingests and chunks curated public healthcare FAQs and patient-education documents.", "Retrieves relevant passages with semantic embeddings and a vector index.", "Generates concise answers with source snippets and a clear uncertainty fallback.", "Runs with local models to reduce API cost and keep the prototype accessible."]
  },
  {
    number: "02", type: "AI / MACHINE LEARNING", title: "SignalForge",
    subtitle: "An explainable anomaly intelligence workbench",
    description: "A machine-learning pipeline that learns normal patterns in operational time-series data, flags unusual behaviour, and explains which signals contributed most to an alert.",
    outcome: "Anomaly detection · Explainability · Monitoring dashboard",
    stack: ["Python", "Scikit-learn", "Pandas", "SHAP", "Streamlit"],
    icon: Cpu, accent: "blue", status: "ML ENGINEERING",
    details: ["Builds a reproducible data-cleaning and feature-engineering pipeline.", "Compares Isolation Forest and baseline statistical anomaly detection.", "Ranks contributing features so alerts are easier to investigate.", "Presents event timelines, confidence context, and downloadable findings."]
  },
  {
    number: "03", type: "AI / MACHINE LEARNING", title: "AgentOps Desk",
    subtitle: "A human-approved AI workflow coordinator",
    description: "A practical agentic-AI prototype that turns a request into a sequence of bounded tasks, calls approved tools, and pauses for human approval before sensitive actions.",
    outcome: "Tool orchestration · Human-in-the-loop · Audit trail",
    stack: ["Python", "LLMs", "FastAPI", "Pydantic", "SQLite"],
    icon: Workflow, accent: "coral", status: "AGENTIC AI",
    details: ["Converts a user request into a structured, validated task plan.", "Uses allow-listed tools for safe actions such as drafting and data lookup.", "Requires explicit approval before external or irreversible actions.", "Stores task state, tool results, and decision history for traceability."]
  }
];

const fullStackProjects = [
  {
    number: "04", type: "FULL-STACK DEVELOPMENT", title: "PeoplePilot",
    subtitle: "An employee operations management platform",
    description: "A role-aware employee management system that brings employee records, attendance, departments, and payroll workflows into one responsive workspace.",
    outcome: "Role-based access · CRUD workflows · Admin dashboard",
    stack: ["React", "FastAPI", "MySQL", "JWT", "REST API"],
    icon: Layers3, accent: "blue", status: "FULL-STACK PROJECT",
    details: ["Provides secure sign-in and role-based access for administrators and staff.", "Manages employee profiles, departments, attendance, and payroll records.", "Uses validated REST endpoints and relational data models.", "Includes search, filtering, form validation, and responsive dashboard views."]
  },
  {
    number: "05", type: "FULL-STACK DEVELOPMENT", title: "Cartwise Commerce",
    subtitle: "A streamlined e-commerce experience",
    description: "A full-stack shopping application focused on a clean product-discovery journey, reliable cart behaviour, and a simple order-management flow.",
    outcome: "Product catalogue · Cart and checkout flow · Order management",
    stack: ["React", "Node.js", "Express", "MySQL", "CSS"],
    icon: Globe2, accent: "coral", status: "FULL-STACK PROJECT",
    details: ["Organises products into searchable and filterable catalogue views.", "Supports cart updates, quantity controls, and order summaries.", "Separates frontend views from backend API and database responsibilities.", "Designed with reusable components and mobile-first layouts."]
  }
];

const skills = [
  ["LANGUAGES", "Python", "JavaScript", "SQL", "HTML", "CSS"],
  ["AI / ML", "Machine Learning", "RAG Concepts", "LLMs", "Embeddings", "Prompt Engineering"],
  ["FRONTEND", "React.js", "Vite", "Responsive UI", "Framer Motion"],
  ["BACKEND & DATA", "FastAPI", "Node.js", "REST APIs", "MySQL"],
  ["TOOLS & CLOUD", "Git", "GitHub", "Docker", "AWS Fundamentals", "Linux"]
];

const reveal = {
  hidden: { opacity: 0, y: 44, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.14 }} transition={{ delay }}>{children}</motion.div>;
}

function CursorFX() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (dot.current) dot.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${e.clientX - 18}px, ${e.clientY - 18}px, 0)`;
    };
    const down = () => ring.current?.classList.add("cursor-down");
    const up = () => ring.current?.classList.remove("cursor-down");
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mousedown", down); window.removeEventListener("mouseup", up); };
  }, []);
  return <><div className="cursor-dot" ref={dot}/><div className="cursor-ring" ref={ring}/></>;
}

function Magnetic({ children, strength = 0.22, className = "" }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = "translate(0,0)"; };
  return <span ref={ref} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={reset}>{children}</span>;
}

function ProjectCard({ project, onOpen, index }) {
  const Icon = project.icon;
  return (
    <motion.article className={`project-card ${project.accent}`} variants={reveal} custom={index}
    role="button" tabIndex={0} aria-label={"Explore " + project.title + " case study"} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onOpen(project); } }}
      whileHover={{ y: -9, transition: { duration: 0.28 } }} onClick={() => onOpen(project)}>
      <div className="project-top"><span className="mono project-number">{project.number} / 05</span><span className="project-status">{project.status}</span></div>
      <div className="project-icon"><Icon size={25}/></div>
      <p className="eyebrow">{project.type}</p>
      <h3>{project.title}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-description">{project.description}</p>
      <div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      <div className="project-bottom"><span>Explore case study</span><ArrowUpRight size={19}/></div>
    </motion.article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const projectTrigger = useRef(null);
  const openProject = (project) => { projectTrigger.current = document.activeElement; setActiveProject(project); };
  const closeProject = () => { setActiveProject(() => null); requestAnimationFrame(() => projectTrigger.current?.focus()); };
  const [form, setForm] = useState({ from_name: "", from_email: "", subject: "", message: "" });
  const [formState, setFormState] = useState("idle");
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const closeMenu = () => setMenuOpen(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitContact = async (e) => {
    e.preventDefault();
    setFormState("sending");
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const payload = { ...form, to_email: profile.email };
    if (service && template && key) {
      try {
        await emailjs.send(service, template, payload, { publicKey: key });
        setFormState("success");
        setForm({ from_name: "", from_email: "", subject: "", message: "" });
      } catch (err) {
        console.error("EmailJS error:", err);
        setFormState("error");
      }
    } else {
      const body = `Name: ${form.from_name}\nEmail: ${form.from_email}\n\n${form.message}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject || "Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
      setFormState("fallback");
    }
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1600); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };

  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Journey", "#journey"], ["Contact", "#contact"]];
  const allProjects = [...aiProjects, ...fullStackProjects];

  return (
    <div className="site-shell">
      <CursorFX />
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">H<span>.</span></span><span>HARIHARAN<span className="brand-sub"> / DEVELOPER</span></span></a>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <Reveal><div className="availability"><span className="availability-dot"/> OPEN TO OPPORTUNITIES <span className="mono">· CHENNAI, IN</span></div></Reveal>
              <Reveal delay={0.08}><p className="hero-kicker">HELLO, WORLD. I'M</p></Reveal>
              <Reveal delay={0.14}><h1>Hariharan<br/><span>Palanivel<span className="coral-dot">.</span></span></h1></Reveal>
              <Reveal delay={0.22}><p className="hero-role">AI / ML ENGINEER ASPIRANT <span>×</span> PYTHON DEVELOPER <span>×</span> FULL-STACK DEVELOPER</p></Reveal>
              <Reveal delay={0.3}><p className="hero-intro">I build full-stack applications with Python and web technologies, and explore AI-powered tools that solve practical problems.</p></Reveal>
              <Reveal delay={0.38}><div className="hero-actions"><Magnetic><a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17}/></a></Magnetic><Magnetic><a href="#contact" className="button button-ghost">Let's connect <ArrowRight size={17}/></a></Magnetic></div></Reveal>
              <Reveal delay={0.46}><div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><button onClick={copyEmail}><Mail size={17}/> {copied ? "Copied!" : "Email"}</button></div></Reveal>
            </div>
            <motion.div className="hero-art" style={{ y }}>
              <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
              <motion.div className="core-card" animate={{ rotateY: [0, 7, 0], rotateX: [0, -4, 0], y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                <div className="core-top"><span className="mono">BUILD / LEARN / REPEAT</span><Sparkles size={17}/></div>
                <div className="core-symbol"><span>H</span><i/></div>
                <div className="core-bottom"><span>Curious by design.</span><span className="mono">CHN · IN</span></div>
              </motion.div>
              <motion.div className="float-chip chip-ai" animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }} transition={{ duration: 5, repeat: Infinity }}><BrainCircuit size={18}/> AI / ML</motion.div>
              <motion.div className="float-chip chip-code" animate={{ y: [0, 10, 0], rotate: [0, -3, 0] }} transition={{ duration: 4.2, repeat: Infinity }}><Code2 size={18}/> FULL STACK</motion.div>
              <motion.div className="float-chip chip-python" animate={{ x: [0, 7, 0] }} transition={{ duration: 5.5, repeat: Infinity }}><Terminal size={17}/> PYTHON</motion.div>
              <div className="art-caption mono">FIG. 01 — THE BUILDER MINDSET</div>
            </motion.div>
          </div>
          <div className="hero-bottom"><span className="mono">SCROLL TO EXPLORE</span><motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.4, repeat: Infinity }}><ArrowDown size={17}/></motion.div><span className="mono">01 — 05</span></div>
        </section>

        <section className="intro-strip"><div className="marquee-track"><span>BUILD WITH PURPOSE ✳ THINK IN SYSTEMS ✳ STAY CURIOUS ✳ SHIP WITH CARE ✳ </span><span>BUILD WITH PURPOSE ✳ THINK IN SYSTEMS ✳ STAY CURIOUS ✳ SHIP WITH CARE ✳ </span></div></section>

        <section className="section-pad about-section" id="about">
          <div className="section-heading"><Reveal><p className="eyebrow">01 / A LITTLE ABOUT ME</p><h2>Curiosity is my<br/><em>starting point.</em></h2></Reveal><Reveal delay={0.12}><p className="section-aside">A developer with a practical mindset and a growing focus on applied AI.</p></Reveal></div>
          <div className="about-grid">
            <Reveal className="about-main"><p className="large-copy">I'm an engineering graduate from Chennai, building my path across <span>Python, full-stack development, and AI / ML.</span></p><p>My experience spans software development and healthcare-related operations. That mix has shaped how I approach problems: understand the workflow first, then build something clear, reliable, and useful.</p><p>I'm currently deepening my skills in machine learning, LLM applications, retrieval-augmented generation, and agentic workflows—while keeping strong foundations in web development and software engineering.</p><a href="#journey" className="text-link">A look at my journey <ArrowUpRight size={16}/></a></Reveal>
            <Reveal delay={0.14} className="about-side"><div className="stat-card"><span className="stat-number">01<span>+</span></span><span className="stat-label">YEAR OF SOFTWARE DEVELOPMENT EXPERIENCE</span></div><div className="stat-card"><span className="stat-number">05</span><span className="stat-label">FEATURED PROJECT CASE STUDIES</span></div><div className="note-card"><Sparkles size={20}/><p>Always learning. Always building. Focused on making technology feel a little more human.</p></div></Reveal>
          </div>
        </section>

        <section className="section-pad skills-section" id="skills">
          <div className="section-heading"><Reveal><p className="eyebrow">02 / MY TOOLKIT</p><h2>Tools I use.<br/><em>Ideas I explore.</em></h2></Reveal><Reveal delay={0.12}><p className="section-aside">A growing toolkit across engineering, product development, and applied intelligence.</p></Reveal></div>
          <div className="skills-grid">{skills.map(([group, ...items], i) => <Reveal key={group} delay={i * 0.07} className="skill-group"><div className="skill-index mono">0{i + 1}</div><h3>{group}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></Reveal>)}</div>
        </section>

        <section className="section-pad projects-section" id="projects">
          <div className="section-heading"><Reveal><p className="eyebrow">03 / SELECTED WORK</p><h2>Ideas made<br/><em>tangible.</em></h2></Reveal><Reveal delay={0.12}><p className="section-aside">Five case studies across intelligent systems and full-stack product engineering. Select a project to explore the approach.</p></Reveal></div>
          <Reveal><div className="project-category"><span>01 — 03</span><h3>AI / Machine Learning</h3><span className="category-line"/></div></Reveal>
          <motion.div className="projects-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
            {aiProjects.map((p, i) => <ProjectCard key={p.number} project={p} index={i} onOpen={openProject}/>)}
          </motion.div>
          <Reveal><div className="project-category fullstack-category"><span>04 — 05</span><h3>Full-Stack Development</h3><span className="category-line"/></div></Reveal>
          <motion.div className="projects-grid two-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={{ visible: { transition: { staggerChildren: 0.14 } } }}>
            {fullStackProjects.map((p, i) => <ProjectCard key={p.number} project={p} index={i} onOpen={openProject}/>)}
          </motion.div>
          <p className="project-footnote">Project descriptions are case-study outlines. Explore the linked repositories for implementation details.</p>
        </section>

        <section className="statement-section">
          <div className="statement-bg mono">THINK / MAKE / IMPROVE</div>
          <Reveal><p className="eyebrow">THE WAY I WORK</p><h2>Good technology<br/>starts with <em>good questions.</em></h2><p>I care about the why behind the build as much as the code that brings it to life.</p></Reveal>
        </section>

        <section className="section-pad journey-section" id="journey">
          <div className="section-heading"><Reveal><p className="eyebrow">04 / THE JOURNEY</p><h2>Learning by<br/><em>doing.</em></h2></Reveal><Reveal delay={0.12}><p className="section-aside">A snapshot of the experience and direction shaping my next chapter.</p></Reveal></div>
          <div className="timeline">
            <Reveal className="timeline-item"><div className="timeline-marker"/><div className="timeline-date mono">PROFESSIONAL EXPERIENCE</div><div><h3>Full-Stack Developer</h3><p className="timeline-company">ThinkGrowth</p><p>Worked across frontend and backend development, building web experiences and strengthening practical software engineering skills.</p></div><span className="timeline-tag">SOFTWARE</span></Reveal>
            <Reveal className="timeline-item" delay={0.1}><div className="timeline-marker"/><div className="timeline-date mono">HEALTHCARE OPERATIONS</div><div><h3>Healthcare Technology & Medical Billing Workflows</h3><p className="timeline-company">NYX Medical Solutions</p><p>Built familiarity with healthcare-related workflows, operational processes, and the importance of accurate information handling.</p></div><span className="timeline-tag">HEALTHCARE</span></Reveal>
            <Reveal className="timeline-item" delay={0.2}><div className="timeline-marker"/><div className="timeline-date mono">CURRENT FOCUS</div><div><h3>AI / ML Engineering</h3><p className="timeline-company">Continuous learning & portfolio development</p><p>Exploring Python-based machine learning, LLM applications, RAG systems, and agentic AI while developing practical projects.</p></div><span className="timeline-tag active-tag">IN PROGRESS</span></Reveal>
          </div>
          <p className="timeline-note">Please verify employment dates, titles, and durations against your resume before publishing this section.</p>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-orb"/>
          <div className="section-heading"><Reveal><p className="eyebrow">05 / HAVE A PROJECT IN MIND?</p><h2>Let's make<br/><em>something matter.</em></h2></Reveal><Reveal delay={0.12}><p className="section-aside">Open to junior AI / ML, Python, and full-stack opportunities, collaborations, and interesting ideas.</p></Reveal></div>
          <div className="contact-grid">
            <Reveal className="contact-copy"><p className="large-copy">Have a challenge worth solving? <span>I'd love to hear about it.</span></p><button className="email-copy" onClick={copyEmail}><Mail size={18}/>{profile.email}<span>{copied ? "COPIED" : "COPY"}</span></button><div className="contact-meta"><span>{profile.location}</span><span>AVAILABLE FOR OPPORTUNITIES</span></div><div className="contact-social"><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={15}/></a><a href={profile.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={15}/></a></div></Reveal>
            <Reveal delay={0.14} className="contact-form-wrap">
              <form className="contact-form" onSubmit={submitContact}>
                <div className="form-row"><label>YOUR NAME<input name="from_name" value={form.from_name} onChange={update} placeholder="What should I call you?" required/></label><label>EMAIL ADDRESS<input name="from_email" type="email" value={form.from_email} onChange={update} placeholder="you@example.com" required/></label></div>
                <label>SUBJECT<input name="subject" value={form.subject} onChange={update} placeholder="A project, opportunity, or just hello"/></label>
                <label>MESSAGE<textarea name="message" value={form.message} onChange={update} placeholder="Tell me a little about what you have in mind..." rows="5" required/></label>
                <button className="button button-primary send-button" type="submit" disabled={formState === "sending"}>{formState === "sending" ? "Sending..." : "Send message"} <Send size={16}/></button>
                <AnimatePresence mode="wait">
                  {formState === "success" && <motion.p className="form-feedback success" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}><CheckCircle2 size={16}/> Message sent. Thanks for reaching out!</motion.p>}
                  {formState === "error" && <motion.p className="form-feedback error" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}>Email could not be sent. Please try again or email me directly.</motion.p>}
                  {formState === "fallback" && <motion.p className="form-feedback" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}>Your email app should open with a prepared message. Configure EmailJS to send directly from this form.</motion.p>}
                </AnimatePresence>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer"><a href="#home" className="brand"><span className="brand-mark">H<span>.</span></span><span>HARIHARAN<span className="brand-sub"> / DEVELOPER</span></span></a><span className="footer-note">DESIGNED TO KEEP EVOLVING · © {new Date().getFullYear()}</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>

      <AnimatePresence>
        {activeProject && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => closeProject()}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={activeProject.title} onKeyDown={(event) => { if (event.key === "Escape") { event.stopPropagation(); closeProject(); } if (event.key === "Tab") { const items = event.currentTarget.querySelectorAll("button:not([disabled]), a[href]"); const first = items[0]; const last = items[items.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } } }} initial={{opacity:0,y:35,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.98}} onClick={e => e.stopPropagation()}>
            <button className="modal-close" autoFocus onClick={() => closeProject()} aria-label="Close project"><X/></button>
            <p className="eyebrow">{activeProject.number} / {activeProject.type}</p><span className="project-status">{activeProject.status}</span><h2>{activeProject.title}</h2><h3>{activeProject.subtitle}</h3><p className="modal-description">{activeProject.description}</p>
            <div className="modal-outcome">{activeProject.outcome}</div><h4>WHAT THE BUILD COVERS</h4><ul>{activeProject.details.map(d => <li key={d}>{d}</li>)}</ul><h4>TECHNOLOGY</h4><div className="project-stack">{activeProject.stack.map(s => <span key={s}>{s}</span>)}</div>
            <p className="modal-note">Case study outline. {activeProject.title === "PeoplePilot" ? <a href="https://github.com/Hariharan-Palanivel/PeoplePilot" target="_blank" rel="noopener noreferrer">View GitHub repository</a> : activeProject.title === "Cartwise Commerce" ? <a href="https://github.com/Hariharan-Palanivel/CartwiseCommerce" target="_blank" rel="noopener noreferrer">View GitHub repository</a> : "Source and results are not yet verified."}</p>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}

export default App;