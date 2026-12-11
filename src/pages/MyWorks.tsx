import { useState } from "react";
import { Link } from "react-router-dom";
import { config } from "../config";
import { FaGithub } from "react-icons/fa6";
import { MdClose } from "react-icons/md";
import "./MyWorks.css";

// Interface to match config projects structure
interface Project {
  id: number;
  title: string;
  subtitle?: string;
  positioning?: string;
  category: string;
  technologies: string;
  image: string;
  github: string;
  description: string;
}

const MyWorks = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filterTabs = [
    { id: "All", label: "All" },
    { id: "AI", label: "AI & ML" },
    { id: "Web", label: "Web & Full-Stack" },
    { id: "Other", label: "IoT & Other" }
  ];

  const featuredTitles = [
    "BOIP",
    "KULT SALON",
    "Habit & Hydration Tracker",
    "SleepShield",
    "Portfolio Website",
  ];

  // Category mapping function matching logic
  const matchesFilter = (projectCategory: string, filter: string): boolean => {
    if (filter === "All") return true;
    const cat = projectCategory.toLowerCase();
    
    if (filter === "AI") {
      return (
        cat.includes("ai") || 
        cat.includes("ml") || 
        cat.includes("assistant") || 
        cat.includes("engine") || 
        cat.includes("learning") ||
        cat.includes("saas")
      );
    }
    if (filter === "Web") {
      return (
        cat.includes("stack") || 
        cat.includes("blockchain") || 
        cat.includes("web") ||
        cat.includes("saas")
      );
    }
    if (filter === "Security") {
      return cat.includes("security");
    }
    if (filter === "Other") {
      return (
        cat.includes("iot") || 
        cat.includes("hardware")
      );
    }
    return false;
  };

  const filteredProjects = config.projects.filter((project: Project) =>
    matchesFilter(project.category, activeFilter)
  );

  const featuredProjects = filteredProjects.filter((project: Project) =>
    featuredTitles.includes(project.title)
  );

  const moreProjects = filteredProjects.filter((project: Project) =>
    !featuredTitles.includes(project.title)
  );

  const renderTechPills = (technologies: string) => {
    return technologies.split(",").map((tech, idx) => (
      <span className="tech-pill" key={idx}>
        {tech.trim()}
      </span>
    ));
  };

  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          Things I've <span>Built</span>
        </h1>
        <p className="myworks-subtitle">Selected projects, experiments, and products I've brought to life.</p>
        
        {/* Filtering Tabs */}
        <div className="filter-tabs-container">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`filter-tab-btn ${activeFilter === tab.id ? "active" : ""}`}
              onClick={() => setActiveFilter(tab.id)}
              data-cursor="disable"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="myworks-container">
        {/* Hierarchical View (Only for 'All' filter) */}
        {activeFilter === "All" ? (
          <>
            {/* Featured Projects Section */}
            {featuredProjects.length > 0 && (
              <div className="projects-section">
                <h2 className="section-type-title">Featured Projects</h2>
                <div className="featured-list">
                  {featuredProjects.map((project: Project) => {
                    const absIndex = config.projects.findIndex((p: Project) => p.id === project.id) + 1;
                    const displayIndex = absIndex < 10 ? `0${absIndex}` : absIndex;
                    const isFlagship = project.title === "BOIP";
                    
                    return (
                      <div
                        className={`featured-item ${isFlagship ? "flagship-item" : ""}`}
                        key={project.id}
                      >
                        <div className="featured-image-wrapper">
                          <img src={project.image} alt={project.title} loading="lazy" />
                          <div className="featured-overlay"></div>
                          {isFlagship && <span className="flagship-label-badge">FLAGSHIP PROJECT</span>}
                        </div>
                        <div className="featured-info-wrapper">
                          <div className="project-index">{displayIndex}</div>
                          <span className="project-category">{project.category}</span>
                          <h3>
                            {project.title}
                            {project.subtitle && <span className="project-subtitle-inline"> — {project.subtitle}</span>}
                          </h3>
                          {project.positioning && <p className="project-positioning">{project.positioning}</p>}
                          <p className="project-desc">{project.description}</p>
                          <div className="project-tech-tags">
                            {renderTechPills(project.technologies)}
                          </div>
                          <div className="project-actions">
                            <button
                              className="project-link-btn primary"
                              onClick={() => setSelectedProject(project)}
                              data-cursor="disable"
                            >
                              View Project
                            </button>
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-link-btn secondary"
                                data-cursor="disable"
                              >
                                <FaGithub /> GitHub
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* More Projects Section */}
            {moreProjects.length > 0 && (
              <div className="projects-section more-section">
                <h2 className="section-type-title">More Projects & Experiments</h2>
                <div className="myworks-grid">
                  {moreProjects.map((project: Project) => {
                    const absIndex = config.projects.findIndex((p: Project) => p.id === project.id) + 1;
                    const displayIndex = absIndex < 10 ? `0${absIndex}` : absIndex;
                    
                    return (
                      <div className="myworks-card" key={project.id}>
                        <div className="myworks-card-image">
                          <img src={project.image} alt={project.title} loading="lazy" />
                          <div className="card-number-badge">{displayIndex}</div>
                        </div>
                        <div className="myworks-card-info">
                          <span className="card-category-label">{project.category}</span>
                          <h3>{project.title}</h3>
                          <p className="myworks-card-description">{project.description}</p>
                          <div className="card-tech-tags">
                            {renderTechPills(project.technologies)}
                          </div>
                          <div className="card-actions">
                            <button
                              className="card-action-btn"
                              onClick={() => setSelectedProject(project)}
                              data-cursor="disable"
                            >
                              View Project
                            </button>
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="card-action-link"
                                data-cursor="disable"
                              >
                                Code <FaGithub />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ) : (
          /* Uniform Filtered View (For other filters) */
          <div className="projects-section">
            <h2 className="section-type-title">
              {filterTabs.find((t) => t.id === activeFilter)?.label} Projects ({filteredProjects.length})
            </h2>
            {filteredProjects.length > 0 ? (
              <div className="myworks-grid filtered-grid">
                {filteredProjects.map((project: Project) => {
                  const absIndex = config.projects.findIndex((p: Project) => p.id === project.id) + 1;
                  const displayIndex = absIndex < 10 ? `0${absIndex}` : absIndex;
                  const isFeatured = featuredTitles.includes(project.title);
                  const isFlagship = project.title === "BOIP";
                  
                  return (
                    <div className={`myworks-card ${isFeatured ? "featured-card-style" : ""} ${isFlagship ? "flagship-card-style" : ""}`} key={project.id}>
                      <div className="myworks-card-image">
                        <img src={project.image} alt={project.title} loading="lazy" />
                        <div className="card-number-badge">{displayIndex}</div>
                        {isFlagship ? (
                          <span className="flagship-badge">Flagship</span>
                        ) : isFeatured ? (
                          <span className="featured-badge">Featured</span>
                        ) : null}
                      </div>
                      <div className="myworks-card-info">
                        <span className="card-category-label">{project.category}</span>
                        <h3>{project.title}</h3>
                        <p className="myworks-card-description">{project.description}</p>
                        <div className="card-tech-tags">
                          {renderTechPills(project.technologies)}
                        </div>
                        <div className="card-actions">
                          <button
                            className="card-action-btn"
                            onClick={() => setSelectedProject(project)}
                            data-cursor="disable"
                          >
                            View Project
                          </button>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="card-action-link"
                              data-cursor="disable"
                            >
                              Code <FaGithub />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="no-projects-message">
                <p>No projects found in this category.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="project-modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)}>
              <MdClose />
            </button>
            <div className="modal-header">
              <span className="modal-category">{selectedProject.category}</span>
              <h2>
                {selectedProject.title}
                {selectedProject.subtitle && <span className="modal-subtitle"> — {selectedProject.subtitle}</span>}
              </h2>
              {selectedProject.positioning && (
                <p className="modal-positioning">{selectedProject.positioning}</p>
              )}
            </div>

            <div className="modal-image-wrapper">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>

            <div className="modal-body">
              {selectedProject.title === "BOIP" ? (
                <>
                  <div className="modal-section">
                    <h4>Overview</h4>
                    <p>
                      BOIP is an ambitious AI-ready business operating platform designed to bring scattered business information and operations into a unified workspace.
                    </p>
                    <p>
                      Small and medium businesses often rely on disconnected tools such as spreadsheets, email, messaging platforms, accounting software, PDFs, and separate business systems. BOIP explores how these fragmented sources can be organized into a single operational layer.
                    </p>
                  </div>

                  <div className="modal-section">
                    <h4>Problem Statement</h4>
                    <p>
                      Businesses often have plenty of data but very little connected intelligence. Information is scattered across spreadsheets, documents, emails, accounting systems, messaging platforms, and other tools, making it difficult to understand the complete state of the business.
                    </p>
                    <p>
                      BOIP explores a unified approach to organizing this information into one operational platform.
                    </p>
                  </div>

                  <div className="modal-section">
                    <h4>Vision</h4>
                    <p className="highlight-box">
                      "Build a live digital operating layer for businesses — connecting their data, documents, operations, and workflows into one intelligent system."
                    </p>
                  </div>

                  <div className="modal-grid-two">
                    <div className="modal-section">
                      <h4>Currently Built Foundation</h4>
                      <ul className="modal-list">
                        <li>Application Architecture & Auth (RBAC)</li>
                        <li>Business Workspace & Dashboard</li>
                        <li>Data Source Management & File Uploads</li>
                        <li>Document Management & Import Foundation</li>
                        <li>PostgreSQL & Redis Infrastructure</li>
                        <li>Neo4j Graph Infrastructure</li>
                        <li>MinIO Object Storage & pgvector capability</li>
                      </ul>
                    </div>
                    <div className="modal-section">
                      <h4>Future Direction</h4>
                      <ul className="modal-list future-list">
                        <li>Advanced AI Agents & Semantic Search</li>
                        <li>Business Intelligence & RAG Integration</li>
                        <li>Automated Workflows & Recommendations</li>
                        <li>Predictive Intelligence & Integrations</li>
                      </ul>
                    </div>
                  </div>

                  <div className="modal-section">
                    <h4>Technology Stack</h4>
                    <div className="tech-stack-details">
                      <div><strong>Frontend:</strong> Next.js, React, TypeScript, Tailwind CSS</div>
                      <div><strong>Backend:</strong> FastAPI, Python</div>
                      <div><strong>Database:</strong> PostgreSQL, pgvector, Neo4j</div>
                      <div><strong>Infrastructure:</strong> Redis, MinIO, Docker</div>
                    </div>
                  </div>
                </>
              ) : selectedProject.title === "CHRONA" ? (
                <>
                  <div className="modal-section">
                    <h4>Overview</h4>
                    <p>
                      CHRONA explores a new category of software: Personal Intelligence. Instead of keeping information isolated across different applications, CHRONA aims to create a unified personal context layer that connects the information a person chooses to provide.
                    </p>
                    <p>
                      The long-term vision is to build a continuously evolving Life Graph and Personal Brain that can help users remember, understand, plan, decide, and eventually take authorized actions.
                    </p>
                  </div>

                  <div className="modal-section">
                    <h4>Problem Statement</h4>
                    <p>
                      Human digital life is fragmented across disconnected systems (email, cloud drives, photos, calendars, notes, banking apps, receipts) that store information but do not understand the relationships between it. Each system contains only part of the user's context.
                    </p>
                    <p>
                      CHRONA explores how these disconnected pieces can become one connected personal intelligence layer.
                    </p>
                  </div>

                  <div className="modal-section">
                    <h4>Vision</h4>
                    <p className="highlight-box">
                      "Build the world's most trusted Personal Intelligence Platform — an intelligent layer that helps every person understand, manage, and act on their digital life."
                    </p>
                  </div>

                  <div className="modal-grid-two">
                    <div className="modal-section">
                      <h4>Product Model</h4>
                      <ul className="modal-list">
                        <li><strong>Data:</strong> User's digital information</li>
                        <li><strong>Memory:</strong> Unified personal context</li>
                        <li><strong>Life Graph:</strong> Relationships between entities</li>
                        <li><strong>Personal Brain:</strong> Contextual reasoning</li>
                        <li><strong>Assistant:</strong> Chat, voice & actions</li>
                      </ul>
                    </div>
                    <div className="modal-section">
                      <h4>Product Evolution</h4>
                      <ul className="modal-list future-list">
                        <li><strong>Remember:</strong> Unified Context Layer</li>
                        <li><strong>Understand:</strong> Relationship Mapping</li>
                        <li><strong>Help & Notice:</strong> Proactive Insights</li>
                        <li><strong>Act & Platform:</strong> Autonomous Execution</li>
                      </ul>
                    </div>
                  </div>

                  <div className="modal-section">
                    <h4>Technology Stack</h4>
                    <div className="tech-stack-details">
                      <div><strong>Frontend:</strong> Next.js, React, Tailwind CSS</div>
                      <div><strong>Backend:</strong> Python, FastAPI</div>
                      <div><strong>Database & Vector:</strong> PostgreSQL, pgvector</div>
                    </div>
                  </div>
                </>
              ) : selectedProject.title === "KULT SALON" ? (
                <>
                  <div className="modal-section">
                    <h4>Overview</h4>
                    <p>
                      KULT Salon is a luxury-focused salon website concept designed around <strong>brand identity, customer experience, and conversion</strong>. The goal was not simply to create a beautiful website, but to build a digital presence that makes the business feel premium from the very first interaction.
                    </p>
                  </div>

                  <div className="modal-section">
                    <h4>The Idea</h4>
                    <p>
                      The website combines <strong>bold visual direction, minimal luxury aesthetics, intuitive navigation, and strategic calls-to-action</strong> to create an experience that feels closer to a premium beauty brand than a standard salon website.
                    </p>
                    <p>
                      Every section was designed to guide visitors naturally: <em>Discovering the Brand → Exploring Services → Building Trust → Booking an Appointment.</em>
                    </p>
                  </div>

                  <div className="modal-grid-two">
                    <div className="modal-section">
                      <h4>What I Built</h4>
                      <ul className="modal-list">
                        <li><strong>Brand-focused UI/UX:</strong> Black, red, white, & soft-gray visual system</li>
                        <li><strong>Responsive Experience:</strong> Adapts across desktop, tablet, and mobile</li>
                        <li><strong>Conversion Structure:</strong> Clear service discovery & easy booking journey</li>
                        <li><strong>Interactive Refinement:</strong> Polished hover states & micro-interactions</li>
                        <li><strong>Complete Salon Modules:</strong> Services, About, Team, Gallery, FAQ, Booking</li>
                      </ul>
                    </div>
                    <div className="modal-section">
                      <h4>Core Features</h4>
                      <ul className="modal-list">
                        <li>Luxury-focused visual design & branding</li>
                        <li>Responsive across all screen sizes</li>
                        <li>Service discovery & categorization</li>
                        <li>Team & stylist presentation</li>
                        <li>Work gallery & customer testimonials</li>
                        <li>Appointment / booking flow & location info</li>
                        <li>SEO-friendly & performance focused</li>
                      </ul>
                    </div>
                  </div>

                  <div className="modal-section">
                    <h4>The Result</h4>
                    <p className="highlight-box">
                      "Designed to look premium. Built to perform. Created to convert."
                    </p>
                  </div>

                  <div className="modal-section">
                    <h4>Technologies Used</h4>
                    <div className="tech-stack-details">
                      <div><strong>Tech Stack:</strong> HTML5 · CSS3 · JavaScript · Bootstrap 5</div>
                      <div><strong>Focus:</strong> Brand Identity, Responsive UI/UX, Conversion Pathways</div>
                    </div>
                  </div>
                </>
              ) : selectedProject.title === "Portfolio Website" ? (
                <>
                  <div className="modal-section">
                    <h4>Overview</h4>
                    <p>
                      A modern, interactive <strong>3D Developer Portfolio Website</strong> built with <strong>React, TypeScript, Three.js / React Three Fiber</strong>, and <strong>GSAP</strong> to present projects, technical skills, and journey in an engaging WebGL experience.
                    </p>
                  </div>

                  <div className="modal-grid-two">
                    <div className="modal-section">
                      <h4>What I Built</h4>
                      <ul className="modal-list">
                        <li><strong>3D WebGL Scene:</strong> Interactive character &amp; lighting via Three.js &amp; R3F</li>
                        <li><strong>Scroll Animations:</strong> Smooth Lenis scrolling &amp; GSAP ScrollTrigger timelines</li>
                        <li><strong>Project Showcase:</strong> Filterable works page &amp; detailed project modals</li>
                        <li><strong>SEO &amp; Performance:</strong> Canonical redirects, JSON-LD structured data &amp; Vite build</li>
                      </ul>
                    </div>
                    <div className="modal-section">
                      <h4>Tech Stack</h4>
                      <div className="tech-stack-details">
                        <div><strong>Frontend:</strong> React 18, TypeScript, React Router</div>
                        <div><strong>3D &amp; Motion:</strong> Three.js, React Three Fiber, Drei, GSAP, Lenis</div>
                        <div><strong>Build &amp; Hosting:</strong> Vite, Vercel Analytics</div>
                      </div>
                    </div>
                  </div>
                </>
              ) : selectedProject.title === "Habit & Hydration Tracker" ? (
                <>
                  <div className="modal-section">
                    <h4>Overview</h4>
                    <p>
                      A <strong>mobile-first web application</strong> designed to help users build consistent daily habits, log water intake, and stay motivated alongside accountability partners — delivering a sleek, native-app feel right in the browser.
                    </p>
                  </div>

                  <div className="modal-grid-two">
                    <div className="modal-section">
                      <h4>Key Features</h4>
                      <ul className="modal-list">
                        <li><strong>Interactive Onboarding:</strong> Custom profile, avatar colors, habit categories &amp; daily hydration goals</li>
                        <li><strong>Hydration &amp; Habit Dashboard:</strong> Daily toggle, incremental water cup tracker &amp; completion confetti</li>
                        <li><strong>Accountability Partner:</strong> Track partner streaks, send cheers/nudges &amp; view alerts</li>
                        <li><strong>Insights &amp; Analytics:</strong> Habit adherence charts via <strong>Recharts</strong> &amp; current/longest streak tracking</li>
                        <li><strong>Local Persistence:</strong> Global React Context synced to LocalStorage with historical log seeding</li>
                      </ul>
                    </div>
                    <div className="modal-section">
                      <h4>Architecture &amp; Stack</h4>
                      <div className="tech-stack-details">
                        <div><strong>Framework:</strong> React 18, TypeScript, Vite, React Router v7</div>
                        <div><strong>Styling &amp; UI:</strong> Tailwind CSS v4, Radix UI, Lucide React, Sonner</div>
                        <div><strong>Motion &amp; Charts:</strong> Framer Motion (Motion), Recharts</div>
                        <div><strong>Layout:</strong> Fixed mobile-first shell (max-w-430px) with bottom navigation</div>
                      </div>
                    </div>
                  </div>
                </>
              ) : selectedProject.title === "SleepShield" ? (
                <>
                  <div className="modal-section">
                    <h4>Overview</h4>
                    <p>
                      <strong>SleepShield</strong> is an AI-powered web application that predicts sleep disorder risk (<strong>None, Insomnia, or Sleep Apnea</strong>) from lifestyle and health metrics using a trained machine learning model served via Flask.
                    </p>
                  </div>

                  <div className="modal-section">
                    <h4>Model Performance &amp; Workflow</h4>
                    <p className="highlight-box">
                      Random Forest Classifier (200 trees, balanced class weights) trained on 374 sleep &amp; lifestyle records — achieving <strong>93.3% accuracy</strong> and <strong>0.89 Macro F1</strong> on the held-out test set.
                    </p>
                  </div>

                  <div className="modal-grid-two">
                    <div className="modal-section">
                      <h4>ML Pipeline &amp; Features</h4>
                      <ul className="modal-list">
                        <li><strong>Data Preprocessing:</strong> Split blood pressure into systolic/diastolic, grouped rare occupations, scaled numeric &amp; one-hot encoded categorical features</li>
                        <li><strong>Real-Time Inference:</strong> Flask <code>/predict</code> endpoint returns predicted class, per-class probabilities, and rule-based lifestyle insights</li>
                        <li><strong>Retrainable Pipeline:</strong> Modular <code>train_model.py</code> regenerates serialized model artifacts and metrics</li>
                      </ul>
                    </div>
                    <div className="modal-section">
                      <h4>Tech Stack &amp; Scope</h4>
                      <div className="tech-stack-details">
                        <div><strong>ML &amp; Data:</strong> Python, scikit-learn (RandomForestClassifier), Pandas</div>
                        <div><strong>Backend &amp; UI:</strong> Flask, HTML5, CSS3, Vanilla JavaScript</div>
                        <div><strong>Note:</strong> Built as an educational screening tool (not a clinical diagnostic device)</div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="modal-section">
                  <h4>About the Project</h4>
                  <p>{selectedProject.description}</p>
                  
                  <h4 style={{ marginTop: "24px" }}>Technologies Used</h4>
                  <div className="project-tech-tags">
                    {renderTechPills(selectedProject.technologies)}
                  </div>
                </div>
              )}

              <div className="modal-actions">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn primary"
                  >
                    <FaGithub /> View GitHub Repository
                  </a>
                )}
                <button className="project-link-btn secondary" onClick={() => setSelectedProject(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyWorks;
