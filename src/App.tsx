import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronRight,
  Download,
  Menu,
  X
} from 'lucide-react';

// Types
interface Project {
  title: string;
  description: string;
  image: string;
  images?: string[]; // Multiple images for hover effect
  tags: string[];
  link: string;
  github: string;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Use effect to cycle through images when hovered
  React.useEffect(() => {
    let interval: any;
    if (isHovered && project.images && project.images.length > 0) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % project.images!.length);
      }, 1500); // Change image every 1.5s
    } else {
      setCurrentImageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, project.images]);

  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="project-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="project-image">
        <motion.img
          key={currentImageIndex}
          src={project.images ? project.images[currentImageIndex] : project.image}
          alt={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="project-overlay">
          <div className="project-links">
            <a href={project.link} className="icon-btn"><ExternalLink size={20} /></a>
            <a href={project.github} className="icon-btn"><Github size={20} /></a>
          </div>
        </div>
      </div>
      <div className="project-info">
        <div className="project-tags">
          {project.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const projects: Project[] = [
    {
      title: "Baked By BCD",
      description: "Our local bakery business in Bacolod City, featuring real-time stock tracking and a seamless ordering system for our signature cookies.",
      image: "/baked_by_bcd_home.png",
      images: ["/baked_by_bcd_home.png", "/baked_by_bcd_order.png", "/baked_by_bcd_faq.png"],
      tags: ["React", "TypeScript", "Supabase", "Framer Motion"],
      link: "https://baked-by-bcd.vercel.app/",
      github: "#"
    },
    {
      title: "NegroSeed Co.",
      description: "An agricultural e-commerce platform promoting sustainable farming and fresh produce in Negros. (Updated Version)",
      image: "/negroseed_home.png",
      images: ["/negroseed_home.png", "/negroseed_shop.png", "/negroseed_about.png"],
      tags: ["HTML", "Vanilla CSS", "JavaScript", "E-commerce"],
      link: "#",
      github: "#"
    },
    {
      title: "Nebula Dashboard",
      description: "A futuristic data visualization platform for cosmic analytics.",
      image: "/featured_project_nebula_1771778132171.png",
      tags: ["React", "Three.js", "D3.js"],
      link: "#",
      github: "#"
    },

    {
      title: "Onyx E-commerce",
      description: "Minimalist fashion store with seamless transitions and high performance.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop",
      tags: ["Next.js", "Stripe", "Framer Motion"],
      link: "#",
      github: "#"
    },
    {
      title: "Zenith OS",
      description: "A web-based operating system interface built with productivity in mind.",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
      tags: ["TypeScript", "Rust", "WebAssembly"],
      link: "#",
      github: "#"
    },
    {
      title: "Pulse Social",
      description: "Real-time communication platform with end-to-end encryption.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
      tags: ["React Native", "Firebase", "WebRTC"],
      link: "#",
      github: "#"
    }
  ];

  const experiences: Experience[] = [
    {
      role: "Full Stack Web Developer",
      company: "University of St. Lasalle",
      period: "Focus: Web Dev & IT Support",
      description: [
        "Developed responsive web applications using HTML, CSS, Java, and Laravel.",
        "Resolved 120+ user-reported system, software, and database issues, maintaining 95%+ uptime.",
        "Implemented front-end and back-end integration for dynamic functionality.",
        "Troubleshot Windows OS and application-related issues to ensure minimal downtime."
      ]
    },
    {
      role: "Data Annotator | Supervisor | QA",
      company: "GlimmerTech",
      period: "Quality Assurance",
      description: [
        "Performed spatial data analysis to identify patterns using geospatial datasets.",
        "Created maps, 3D models, and data visualizations for analytical insights.",
        "Applied spatial statistics and cluster analysis for advanced modeling."
      ]
    },
    {
      role: "Web Developer | QA",
      company: "Doronila Pandan Realty",
      period: "Development & Quality",
      description: [
        "Developed and maintained web pages and online property platforms.",
        "Implemented responsive design and UI improvements to enhance UX.",
        "Applied SEO best practices and performance optimization for site visibility.",
        "Conducted QA testing to ensure functional consistency across devices."
      ]
    }
  ];


  return (
    <div className="app">
      {/* Progress Bar */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      {/* Navbar */}
      <nav className="navbar">
        <div className="container nav-content">
          <a href="#" className="logo">L.P.</a>

          <div className="nav-links-desktop">
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>

          <button className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="nav-links-mobile"
          >
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="hero-sub">Specialist</h4>
            <h1 className="hero-title">Leigh Matthew <span>Padernal</span></h1>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 400 }}>Web Developer Specialist / IT Support</h2>
            <p className="hero-desc">Bridging the gap between robust IT support and creative web development with precision and purpose.</p>
            <div className="hero-btns">
              <a href="#projects" className="btn-primary">View Projects <ChevronRight size={18} /></a>
              <button
                onClick={() => alert("Resume download started...")}
                className="btn-secondary"
              >
                Download CV <Download size={18} />
              </button>
            </div>
          </motion.div>

        </div>
      </section>


      {/* About Section */}
      <section id="about" className="section bg-dim">
        <div className="container">
          <div className="about-grid">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -50 }}
              viewport={{ once: true }}
              className="about-content"
            >
              <h2 className="section-title">About Me</h2>
              <p>I am a Bachelor of Science in Information and Technology graduate from the University of St. La Salle, specializing in both web development and IT infrastructure support.</p>
              <p>My dual expertise allows me to not only build responsive, high-performance web applications using modern frameworks but also to maintain, troubleshoot, and optimize the systems they run on.</p>
              <div className="stats-grid">
                <div className="stat-item">
                  <h3>BS IT</h3>
                  <p>Education</p>
                </div>
                <div className="stat-item">
                  <h3>120+</h3>
                  <p>Issues Resolved</p>
                </div>
                <div className="stat-item">
                  <h3>QA</h3>
                  <p>Specialist</p>
                </div>
              </div>

            </motion.div>
            <motion.div
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.8 }}
              viewport={{ once: true }}
              className="about-image"
            >
              <img src="/leigh_profile_side_view_1771778908624.png" alt="Leigh Padernal" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>



          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title text-center">Experience</h2>
          <div className="experience-list">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="experience-item"
              >
                <div className="exp-left">
                  <span className="exp-period">{exp.period}</span>
                  <h3>{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <div className="exp-right">
                  <ul>
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section bg-dim">
        <div className="container">
          <h2 className="section-title">Selected Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2 className="section-title">Let's Connect</h2>
              <p>Have a project in mind or just want to say hi? Feel free to reach out.</p>
              <div className="contact-methods">
                <a href="mailto:leighpadernal@gmail.com" className="contact-link">
                  <Mail size={20} />
                  <span>leighpadernal@gmail.com</span>
                </a>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '1.1rem' }}>+63922538266</span>
                </div>
                <div className="social-links">
                  <a href="#" className="social-icon"><Github size={24} /></a>
                  <a href="#" className="social-icon"><Linkedin size={24} /></a>
                </div>
              </div>

            </div>
            <motion.form
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 20 }}
              viewport={{ once: true }}
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                setFormStatus('sending');
                setTimeout(() => setFormStatus('sent'), 1500);
              }}
            >
              <div className="form-group">
                <input type="text" placeholder="Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Message" rows={5} required></textarea>
              </div>
              <button type="submit" className="btn-primary w-full" disabled={formStatus !== 'idle'}>
                {formStatus === 'idle' && "Send Message"}
                {formStatus === 'sending' && "Sending..."}
                {formStatus === 'sent' && "Message Sent!"}
              </button>
            </motion.form>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p>&copy; 2026 Leigh. Built with React & TypeScript.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
