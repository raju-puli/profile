import { useState, useRef } from "react";
import "./Experience.css";

type ExperienceItem = {
  id: string;
  role: string;
  company?: string;
  description: string[];
  technologies: string[];
  achievements?: string[];
  projects?: ProjectDetail[];
  category: "development" | "game-development" | "learning";
};

type ProjectDetail = {
  name: string;
  description: string;
  technologies: string[];
  features: string[];
};

const experiences: ExperienceItem[] = [
  {
    id: "frontend-dev",
    role: "Frontend & Website Development",
    company: "Soopertech Software Solutions",
    description: [
      "Specialized in building high-performance gaming and gambling platforms with seamless user experiences",
      "Architected scalable solutions for handling complex business requirements in regulated industries"
    ],
    technologies: ["Angular", "TypeScript", "RxJS", "SCSS", "REST APIs", "JWT Auth"],
    achievements: [
      "Delivered 10+ production-ready gaming websites",
      "Achieved 99.5% uptime across all platforms",
      "Reduced initial load time by 40% through code splitting"
    ],
    projects: [
      {
        name: "Trophy777 & 777Elite",
        description: "Premium gaming platforms with multi-language support and real-time features",
        technologies: ["Angular 14+", "NGXS", "i18n", "Payment Gateway"],
        features: ["Multi-language support", "Real-time balance updates", "Secure payment processing", "Responsive design"]
      },
      {
        name: "Betat777 & RrrCasino",
        description: "Full-stack casino platforms with integrated gaming modules",
        technologies: ["Angular", "WebSocket", "Node.js", "MongoDB"],
        features: ["Live dealer integration", "User wallet management", "Admin dashboard", "KYC verification"]
      }
    ],
    category: "development"
  },
  {
    id: "casino-games",
    role: "Casino Game Development",
    company: "Soopertech Software Solutions",
    description: [
      "Engineered immersive casino games with complex animations and real-time multiplayer functionality",
      "Optimized performance for cross-platform compatibility including mobile and desktop"
    ],
    technologies: ["React.js", "GSAP", "Canvas API", "WebSocket", "Konva", "PWA"],
    achievements: [
      "Developed 5+ casino games with 60 FPS animation smoothness",
      "Implemented real-time synchronization with <50ms latency",
      "Achieved 95%+ mobile performance score on Lighthouse"
    ],
    projects: [
      {
        name: "American & European Roulette",
        description: "Real-time multiplayer roulette games with advanced physics simulation",
        technologies: ["React 18", "Framer Motion", "Socket.io", "Canvas 2D"],
        features: ["Live multiplayer", "Physics-based ball movement", "Bet history", "Multi-table support"]
      },
      {
        name: "Blackjack & Baccarat Pro",
        description: "Card-based casino games with AI dealer and multiplayer modes",
        technologies: ["React", "Redux Toolkit", "WebRTC", "WebGL"],
        features: ["AI dealer intelligence", "Live multiplayer", "Card animation system", "Tournament mode"]
      }
    ],
    category: "game-development"
  },
  {
    id: "poker-games",
    role: "Poker Game Development",
    company: "Soopertech Software Solutions",
    description: [
      "Built sophisticated poker applications with real-time gameplay and cross-platform deployment",
      "Implemented complex game logic and state management for multiplayer poker variants"
    ],
    technologies: ["React.js", "GSAP", "Cordova", "WebSocket", "Canvas", "Electron"],
    achievements: [
      "Launched 8+ poker applications across web and mobile",
      "Reduced connection latency by 70% with optimized WebSocket handling",
      "Generated builds for 5+ platforms from single codebase"
    ],
    projects: [
      {
        name: "RiverPoker & Betat777 Poker",
        description: "Full-featured Texas Hold'em poker platforms with tournament systems",
        technologies: ["React", "Socket.io", "Cordova", "Capacitor"],
        features: ["Tournament system", "Real-time chat", "Player statistics", "Multi-table play"]
      },
      {
        name: "PokerKings Series",
        description: "Multi-variant poker platform supporting Omaha, Stud, and Hold'em",
        technologies: ["React Native", "WebSocket Cluster", "Native Modules"],
        features: ["Multiple poker variants", "Social features", "Leaderboards", "Cross-platform"]
      }
    ],
    category: "game-development"
  },
  {
    id: "professional-growth",
    role: "Continuous Learning & Skill Development",
    description: [
      "Continuously expanding technical expertise through courses, projects, and self-study",
      "Balancing full-time development work with skill enhancement activities"
    ],
    technologies: ["Python", "Machine Learning", "Advanced JavaScript", "System Design"],
    achievements: [
      "Maintained learning consistency while delivering production projects",
      "Applied learned concepts directly to improve work efficiency",
      "Built portfolio of personal projects alongside professional work"
    ],
    projects: [
      {
        name: "Python & ML Training",
        description: "Advanced Python programming and machine learning fundamentals",
        technologies: ["Python", "TensorFlow", "NumPy", "Pandas"],
        features: ["CNN models", "Data visualization", "Algorithm implementation", "Project deployment"]
      },
      {
        name: "Advanced Frontend Concepts",
        description: "Deep dive into performance optimization and advanced patterns",
        technologies: ["Webpack", "Performance APIs", "Design Patterns", "Testing"],
        features: ["Bundle optimization", "Performance monitoring", "Architecture patterns", "Testing strategies"]
      }
    ],
    category: "learning"
  }
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<string>("development");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredExperiences = experiences.filter(exp => exp.category === activeTab);

  const toggleProject = (projectName: string) => {
    setExpandedProject(expandedProject === projectName ? null : projectName);
  };

  return (
    <section className="experience-modern" id="experience" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="sub__title">
            Professional <span className="primary">Experience</span>
          </h2>

          <p className="section-subtitle">
            Building scalable solutions across web development, game engineering, and real-time systems
          </p>
        </div>

        <div className="experience-tabs">
          <button
            className={`tab ${activeTab === "development" ? "active" : ""}`}
            onClick={() => setActiveTab("development")}
          >
            <span className="tab-icon">🌐</span>
            Web Development
            {/* <div className="spotlight" /> */}
          </button>
          <button
            className={`tab ${activeTab === "game-development" ? "active" : ""}`}
            onClick={() => setActiveTab("game-development")}
          >
            <span className="tab-icon">🎮</span>
            Game Engineering
          </button>
          <button
            className={`tab ${activeTab === "learning" ? "active" : ""}`}
            onClick={() => setActiveTab("learning")}
          >
            <span className="tab-icon">📚</span>
            Continuous Learning
          </button>
        </div>

        <div className="experience-grid">
          {filteredExperiences.map((exp) => (
            <div key={exp.id} className="experience-card">
              <div className="spotlight_1 spotlight-pink" style={{ top: '-100px', left: '-100px' }} />
              <div className="spotlight_1" style={{ top: '-100px', right: '-100px' }} />
              <div className="card-header">
                <div className="role-info">
                  <h3 className="role-title">{exp.role}</h3>
                  {exp.company && (
                    <div className="company-badge">
                      <span className="company-name">{exp.company}</span>
                    </div>
                  )}
                </div>
                <div className="category-tag">
                  <span className={`tag ${exp.category}`}>
                    {exp.category === "development" && "Web Dev"}
                    {exp.category === "game-development" && "Game Dev"}
                    {exp.category === "learning" && "Learning"}
                  </span>
                </div>
              </div>

              <div className="card-body">
                <div className="description-section">
                  <h4>Overview</h4>
                  <ul className="description-list">
                    {exp.description.map((desc, idx) => (
                      <li key={idx}>{desc}</li>
                    ))}
                  </ul>
                </div>

                {exp.achievements && (
                  <div className="achievements-section">
                    <h4>Key Achievements</h4>
                    <div className="achievements-grid">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="achievement-item">
                          <span className="achievement-icon">✓</span>
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="technologies-section">
                  <h4>Technologies</h4>
                  <div className="tech-cloud">
                    {exp.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                {exp.projects && (
                  <div className="projects-section">
                    <h4>Project Highlights</h4>
                    <div className="projects-grid">
                      {exp.projects.map((project, idx) => (
                        <div
                          key={idx}
                          className="project-card"
                          onClick={() => toggleProject(project.name)}
                        >
                          <div className="project-header">
                            <h5>{project.name}</h5>
                            <button className="expand-btn">
                              {expandedProject === project.name ? "−" : "+"}
                            </button>
                          </div>
                          <p className="project-description">{project.description}</p>

                          {expandedProject === project.name && (
                            <div className="project-details">
                              <div className="project-tech">
                                <span className="detail-label">Technologies:</span>
                                <div className="detail-tags">
                                  {project.technologies.map((tech, i) => (
                                    <span key={i} className="detail-tag">{tech}</span>
                                  ))}
                                </div>
                              </div>
                              <div className="project-features">
                                <span className="detail-label">Key Features:</span>
                                <ul className="features-list">
                                  {project.features.map((feature, i) => (
                                    <li key={i}>{feature}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* <div className="expertise-overview">
          <h3 className="overview-title">Technical Expertise Matrix</h3>
          <div className="expertise-grid">
            <div className="expertise-category">
              <div className="category-header">
                <div className="category-icon">⚡</div>
                <h4>Frontend Mastery</h4>
              </div>
              <div className="expertise-items">
                <div className="expertise-item">
                  <span className="item-name">React.js Ecosystem</span>
                  <div className="skill-meter">
                    <div className="skill-level level-advanced"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">Angular Framework</span>
                  <div className="skill-meter">
                    <div className="skill-level level-pro"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">TypeScript</span>
                  <div className="skill-meter">
                    <div className="skill-level level-advanced"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="expertise-category">
              <div className="category-header">
                <div className="category-icon">🎨</div>
                <h4>Animation & Graphics</h4>
              </div>
              <div className="expertise-items">
                <div className="expertise-item">
                  <span className="item-name">GSAP Animation</span>
                  <div className="skill-meter">
                    <div className="skill-level level-expert"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">Canvas & Konva</span>
                  <div className="skill-meter">
                    <div className="skill-level level-advanced"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">WebGL Basics</span>
                  <div className="skill-meter">
                    <div className="skill-level level-intermediate"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="expertise-category">
              <div className="category-header">
                <div className="category-icon">🔗</div>
                <h4>Real-time Systems</h4>
              </div>
              <div className="expertise-items">
                <div className="expertise-item">
                  <span className="item-name">WebSocket/Socket.io</span>
                  <div className="skill-meter">
                    <div className="skill-level level-expert"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">Game State Sync</span>
                  <div className="skill-meter">
                    <div className="skill-level level-advanced"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">Multiplayer Logic</span>
                  <div className="skill-meter">
                    <div className="skill-level level-expert"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="expertise-category">
              <div className="category-header">
                <div className="category-icon">📱</div>
                <h4>Deployment & Mobile</h4>
              </div>
              <div className="expertise-items">
                <div className="expertise-item">
                  <span className="item-name">Cross-platform Builds</span>
                  <div className="skill-meter">
                    <div className="skill-level level-pro"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">Performance Opt</span>
                  <div className="skill-meter">
                    <div className="skill-level level-advanced"></div>
                  </div>
                </div>
                <div className="expertise-item">
                  <span className="item-name">Payment Systems</span>
                  <div className="skill-meter">
                    <div className="skill-level level-pro"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}