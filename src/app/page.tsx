'use strict';

import React from 'react';
import Image from 'next/image';
import TypingText from '@/components/TypingText';
import ContactForm from '@/components/ContactForm';
import CanvasParticles from '@/components/CanvasParticles';
import Icon from '@/components/Icon';
import styles from './page.module.css';

export default function Home() {
  const projects = [
    {
      title: "Drug Verification System Using Blockchain",
      tech: "HyperLedger Fabric, Azure, React, Node.js, MySQL, Laravel",
      desc: "Deployed middleware and blockchain nodes on Azure with crypto wallet integration, securing pharmaceutical supply chains against counterfeiting."
    },
    {
      title: "CI/CD Pipeline for Laravel Blog",
      tech: "AWS (CodePipeline, CodeBuild, CodeDeploy, RDS, EC2, IAM)",
      desc: "Built automated pipeline for zero-downtime deployments with environment configuration management and system monitoring integration."
    },
    {
      title: "AI Driven Document Management System",
      tech: "TypeScript, Node.js, Next.js, NLP APIs",
      desc: "Developed core AI-based document processing system integrating intelligent semantic search, automated metadata retrieval, and AI-assisted workflows."
    },
    {
      title: "Customer Relationship Management System (CRM)",
      tech: "Laravel MVC, MySQL, Bootstrap CSS, AWS EC2",
      desc: "Delivered core CRM modules for lead and client management, featuring secure user groups, IAM-style permissions, and scalable cloud configuration."
    },
    {
      title: "Tender Automation System",
      tech: "React, Node.js, MySQL",
      desc: "Full-stack system for connecting contractors and subcontractors with automated workflow management and document generation."
    },
    {
      title: "Nexus Logix - Company Portfolio",
      tech: "Next.js, Sanity CMS",
      desc: "Developed dynamic corporate web portfolio with API integration and automated content delivery pipelines."
    }
  ];

  const skillGroups = [
    {
      category: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js"]
    },
    {
      category: "Backend & DB",
      skills: ["PHP (Laravel)", "Node.js", "RESTful APIs", "Python (basic)", "MySQL", "SQL"]
    },
    {
      category: "Cloud & DevOps",
      skills: ["AWS (EC2, RDS, IAM)", "Azure", "Vercel", "CI/CD Pipelines", "Git / GitHub", "Unix / Linux", "Bash"]
    },
    {
      category: "AI & Emerging",
      skills: ["AI Chatbot Integration", "Conversational AI APIs", "Hyperledger Fabric", "Workflow Automation"]
    }
  ];

  const timeline = [
    {
      period: "Dec 2025 – Present",
      role: "Software Engineer",
      company: "SP Solutions",
      details: "Architected a Vue.js and Laravel Mailroom System deployed across two countries (99.9% uptime). Triaged system alerts, audited database queries, and cut SLA resolution turnaround times."
    },
    {
      period: "Mar 2025 – Dec 2025",
      role: "Associate Software Engineer",
      company: "Kodetech.co",
      details: "Shipped TypeScript web applications to Vercel. Led CRM stability tests and automated query handling for Indra Traders by deploying an AI-powered conversational chatbot backend."
    },
    {
      period: "Sep 2024 – Mar 2025",
      role: "Software Engineer Intern",
      company: "Kodetech.co",
      details: "Built full-stack React components using Next.js, integrated frontend forms with REST APIs, and configured staging environment deployments."
    },
    {
      period: "Mar 2024 – Sep 2024",
      role: "Software Engineer Intern",
      company: "Survey Department Head Office",
      details: "Implemented a custom Laravel Stores Management System, designed system architecture models, and provided IT operations/network maintenance support."
    }
  ];

  return (
    <div className={styles.homeWrapper}>
      {/* SECTION 1: HERO */}
      <section id="hero" className={styles.sectionHero}>
        <CanvasParticles className={styles.heroParticles} opacity={0.5} />
        <div className={`${styles.sectionContainer} max-width-container`}>
          <div className={styles.leftColumn}>
            <span className={styles.introKicker}>Hello, I&apos;m</span>
            <h1 className={styles.heroName}>
              <TypingText />
            </h1>
            <h2 className={styles.heroTitle}>Software Engineer & Cloud Builder</h2>
            <p className={styles.heroText}>
              Bachelor of ICT (Hons) graduate from the University of Colombo. Specialize in architecting high-uptime full-stack systems, automating AWS cloud deployments, and integrating conversational AI backends.
            </p>
            <div className={styles.ctaGroup}>
              <a href="#projects" className="btn btn-primary">
                View My Work
                <Icon name="arrow_downward" size={18} />
              </a>
              <a href="/images/profile.jpg" download className="btn btn-secondary">
                Download CV
                <Icon name="download" size={18} />
              </a>
            </div>
            
            {/* Social Icons row */}
            <div className={styles.socialRow}>
              <a href="https://github.com/nawodya5" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="GitHub">
                GitHub
              </a>
              <span className={styles.socialDivider}>|</span>
              <a href="https://linkedin.com/in/dulajnawodya-4304431a1" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                LinkedIn
              </a>
              <span className={styles.socialDivider}>|</span>
              <a href="mailto:dulajnawodya5@gmail.com" className={styles.socialIcon} aria-label="Email">
                Email
              </a>
            </div>
          </div>
          
          <div className={styles.rightColumn}>
            <div className={styles.heroImageWrapper}>
              <Image
                src="/images/profile.jpg" 
                alt="Dulaj Nawodya Avatar" 
                className={styles.heroImage}
                fill
                priority
                sizes="(max-width: 480px) 240px, 320px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROJECTS */}
      <section id="projects" className={styles.sectionProjects}>
        <div className={`${styles.sectionContainer} max-width-container`}>
          <div className={styles.leftColumn}>
            <span className={styles.sectionKicker}>Featured Work</span>
            <h2 className={styles.sectionHeading}>Completed Projects</h2>
            <p className={styles.sectionIntro}>
              A showcase of applications engineered to solve real-world problems. From securing pharmaceutical supply chains on the blockchain to configuring serverless CI/CD pipelines, my projects emphasize performance, zero-downtime deployment, and maintainability.
            </p>
            <div className={styles.projectMethodologies}>
              <h4>Methodology Spotlight</h4>
              <ul className={styles.methodsList}>
                <li><Icon name="check_circle" size={16} style={{ color: 'var(--accent-color)' }} /> Automated testing & UAT integration</li>
                <li><Icon name="check_circle" size={16} style={{ color: 'var(--accent-color)' }} /> Security & IAM-style least privilege</li>
                <li><Icon name="check_circle" size={16} style={{ color: 'var(--accent-color)' }} /> Database index & query tuning</li>
              </ul>
            </div>
            <a href="https://github.com/nawodya5" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Explore Git Repositories
              <Icon name="open_in_new" size={18} />
            </a>
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.projectsGrid}>
              {projects.map((proj, idx) => (
                <div key={idx} className={styles.projectCard}>
                  <h3 className={styles.projectTitle}>{proj.title}</h3>
                  <p className={styles.projectTech}><strong>Technologies:</strong> {proj.tech}</p>
                  <p className={styles.projectDesc}>{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SKILLS */}
      <section id="skills" className={styles.sectionSkills}>
        <div className={`${styles.sectionContainer} max-width-container`}>
          <div className={styles.leftColumn}>
            <span className={styles.sectionKicker}>Technical Arsenal</span>
            <h2 className={styles.sectionHeading}>Skills & Expertise</h2>
            <p className={styles.sectionIntro}>
              My engineering stack spans modern JavaScript client applications, enterprise database modeling, and DevOps automation. I build responsive frontends and link them securely with scalable backend microservices.
            </p>
            <div className={styles.skillListGroup}>
              {skillGroups.map((grp, idx) => (
                <div key={idx} className={styles.skillCategory}>
                  <h4>{grp.category}</h4>
                  <div className={styles.skillPills}>
                    {grp.skills.map((s, sIdx) => (
                      <span key={sIdx} className={styles.skillBadge}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.skillsVisualizer}>
              <div className={styles.visualCard}>
                <div className={styles.iconCircle}>
                  <Icon name="cloud" size={32} style={{ color: 'var(--accent-color)' }} />
                </div>
                <h3>DevOps & Automation</h3>
                <p>Configuring robust AWS & Vercel deployment pipelines for automated staging validation and production releases.</p>
              </div>

              <div className={styles.visualCard}>
                <div className={styles.iconCircle}>
                  <Icon name="integration_instructions" size={32} style={{ color: 'var(--accent-color)' }} />
                </div>
                <h3>Full Stack Integration</h3>
                <p>Developing type-safe REST and conversational APIs using Node.js, Laravel, and MySQL to connect interfaces smoothly.</p>
              </div>

              <div className={styles.visualCard}>
                <div className={styles.iconCircle}>
                  <Icon name="smart_toy" size={32} style={{ color: 'var(--accent-color)' }} />
                </div>
                <h3>AI & Natural Language</h3>
                <p>Building semantic search networks and conversational workflows using intelligent APIs and natural language pipelines.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ABOUT ME */}
      <section id="about" className={styles.sectionAbout}>
        <div className={`${styles.sectionContainer} max-width-container`}>
          <div className={styles.leftColumn}>
            <span className={styles.sectionKicker}>Background</span>
            <h2 className={styles.sectionHeading}>About Me</h2>
            <p className={styles.sectionIntro}>
              I am a graduate of the University of Colombo holding a Bachelor of ICT (Hons) with First Class performance in technical modules. My passion lies in building secure, distributed software systems and optimizing CI/CD workflows for seamless deployment processes.
            </p>
            <div className={styles.aboutAccolades}>
              <div className={styles.accolade}>
                <Icon name="school" style={{ color: 'var(--accent-color)' }} />
                <div>
                  <strong>Bachelor of ICT (Hons)</strong>
                  <p>University of Colombo (2021 – 2025)</p>
                </div>
              </div>
              <div className={styles.accolade}>
                <Icon name="verified" style={{ color: 'var(--accent-color)' }} />
                <div>
                  <strong>AWS Cloud Practitioner</strong>
                  <p>University of Moratuwa Cert (2025)</p>
                </div>
              </div>
            </div>
            <p className={styles.aboutDrive}>
              Beyond technical tasks, I have taken up significant roles such as Head of Department (IT) for Colombo Beacon, coordinating operational tech initiatives and leading sprint tasks under Agile methodologies.
            </p>
          </div>

          <div className={styles.rightColumn}>
            <h3 className={styles.timelineHeading}>Career Timeline</h3>
            <div className={styles.timeline}>
              {timeline.map((item, idx) => (
                <div key={idx} className={styles.timelineItem}>
                  <div className={styles.timelineDot}></div>
                  <div className={styles.timelineContent}>
                    <span className={styles.timelinePeriod}>{item.period}</span>
                    <h4 className={styles.timelineRole}>{item.role}</h4>
                    <span className={styles.timelineCompany}>{item.company}</span>
                    <p className={styles.timelineDetails}>{item.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONTACT */}
      <section id="contact" className={styles.sectionContact}>
        <div className={`${styles.sectionContainer} max-width-container`}>
          <div className={styles.leftColumn}>
            <span className={styles.sectionKicker}>Get In Touch</span>
            <h2 className={styles.sectionHeading}>Contact Information</h2>
            <p className={styles.sectionIntro}>
              Have an opening in your engineering team, or want to discuss a project? Reach out using the contact form, or connect directly through phone or email.
            </p>
            
            <div className={styles.contactDetails}>
              <div className={styles.contactItem}>
                <Icon name="mail" style={{ color: 'var(--accent-color)' }} />
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:dulajnawodya5@gmail.com">dulajnawodya5@gmail.com</a></p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <Icon name="call" style={{ color: 'var(--accent-color)' }} />
                <div>
                  <strong>Phone</strong>
                  <p><a href="tel:+94716261756">+94 716261756</a></p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <Icon name="location_on" style={{ color: 'var(--accent-color)' }} />
                <div>
                  <strong>Location</strong>
                  <p>66B/43, Sri Maha Vihara Rd, Kalubowila, Dehiwala, Sri Lanka</p>
                </div>
              </div>
            </div>

            {/* Custom Location Card Graphic */}
            <div className={styles.locationCard}>
              <Icon name="map" size={36} style={{ color: 'var(--accent-color)', marginBottom: '8px' }} />
              <h4>Colombo, Sri Lanka</h4>
              <p className={styles.locationNote}>Available for both local on-site and remote international positions.</p>
            </div>
          </div>

          <div className={styles.rightColumn}>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
